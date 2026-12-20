// Cloud sync (opt-in in Settings). The browser encrypts its data before sending it, with a key that never leaves the
// user's devices; this only keeps the encrypted text under an id made from that key, with a revision number so two
// devices can't overwrite each other unknowingly. GET reads, PUT writes (409 when the revision moved on), DELETE
// empties the row (a tombstone, so whoever still holds the key can't make it again and pull the other devices back in).
// Same D1 database as the user counter (USERS); the table and its index are made on first use.
const ID = /^[0-9a-f]{32}$/;
// a real encrypted tracker is ~1 KB, ~30 KB with long notes on every course; the data is base64url, so 50000 is 50 KB.
// shortcut: no per-client limit yet; a rate-limit rule on /api/* or a per-IP cap would add one
const MAX = 50000, B64U = /^[A-Za-z0-9_-]+$/;
// a row (or tombstone) no device changed for 180 days goes: its devices see 404 and turn sync off, their data stays
const KEEP = 180 * 864e5;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

async function query(db, run) {
  try { return await run(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    // made = when the row was created (the live table got it by ALTER on 2026-12-20). The indexes let the hourly cap and
    // the clean-up read only the rows they need instead of the whole table
    await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS sync (id TEXT PRIMARY KEY, rev INTEGER NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL, made INTEGER)"),
      db.prepare("CREATE INDEX IF NOT EXISTS sync_at ON sync (at)"), db.prepare("CREATE INDEX IF NOT EXISTS sync_made ON sync (made)")]);
    return run();
  }
}

export async function onRequest({ request, env }) {
  const db = env.USERS;
  if (!db) return json({ error: "no database" }, 503);
  const id = new URL(request.url).searchParams.get("id") || "";
  if (!ID.test(id)) return json({ error: "bad id" }, 400);
  const row = () => query(db, () => db.prepare("SELECT rev, data FROM sync WHERE id = ?").bind(id).first());

  if (request.method === "GET") {
    const r = await row();
    return r && r.data ? json({ rev: r.rev, data: r.data }) : json({ error: "none" }, 404);
  }
  if (request.method === "DELETE") {
    await query(db, () => db.prepare("UPDATE sync SET data = '', at = ? WHERE id = ?").bind(Date.now(), id).run());
    return json({ ok: true });
  }
  if (request.method !== "PUT") return json({ error: "method" }, 405);

  let body = null;
  try { body = await request.json(); } catch (e) {}
  const { rev, data } = body || {};
  if (!Number.isInteger(rev) || rev < 0 || typeof data !== "string" || !B64U.test(data) || data.length > MAX) return json({ error: "bad body" }, 400);
  // rev is the revision this device last saw: 0 makes a new row, anything else must still be the newest.
  // New rows are the only way the table grows, so old ones are cleared first (the sync_at index finds them)
  if (rev === 0) await query(db, () => db.prepare("DELETE FROM sync WHERE at < ?").bind(Date.now() - KEEP).run());
  const res = await query(db, () => rev === 0
    // shortcut: no new row while 100 were made in the last hour, site-wide (same reason as the cap in users.js); existing
    // rows still save. Only creation counts (made never changes, a deleted row keeps it), so updates can't block new users
    ? db.prepare("INSERT OR IGNORE INTO sync (id, rev, data, at, made) SELECT ?1, 1, ?2, ?3, ?3 WHERE (SELECT COUNT(*) FROM sync WHERE made > ?3 - 3600000) < 100").bind(id, data, Date.now()).run()
    : db.prepare("UPDATE sync SET rev = rev + 1, data = ?, at = ? WHERE id = ? AND rev = ? AND data <> ''").bind(data, Date.now(), id, rev).run());
  if (!res.meta.changes) {
    const r = await row();
    if (!r && rev === 0) return json({ error: "busy" }, 429);
    // rev 0: the row is gone or emptied, so the device turns sync off
    return json({ error: "conflict", rev: r && r.data ? r.rev : 0 }, 409);
  }
  return json({ rev: rev + 1 });
}
