// Cloud sync (opt-in in Settings). The browser encrypts its data before sending it, with a key that never leaves the
// user's devices; this only keeps the encrypted text under an id made from that key, with a revision number so two
// devices can't overwrite each other unknowingly. GET reads, PUT writes (409 when the revision moved on), DELETE
// empties the row (a tombstone, so whoever still holds the key can't make it again and pull the other devices back in).
// Same D1 database as the user counter (USERS); the tables and their indexes are made on first use.
const ID = /^[0-9a-f]{32}$/;
// a real encrypted tracker is ~1 KB, ~30 KB with long notes on every course; the data is base64url, so 50000 is 50 KB.
const MAX = 50000, B64U = /^[A-Za-z0-9_-]+$/;
// a row (or tombstone) no device changed for 180 days goes: its devices see 404 and turn sync off, their data stays
const KEEP = 180 * 864e5, DAY = 864e5;
// what one network can add in a day, in characters: even kept for all 180 days, its rows stay under CAP (180 × 1 MB = 180 MB). A row
// counts as at least SMALL, so a campus or dormitory behind one address gets 80 new rows a day; growing past SMALL later counts too
const PER_IP = 1e6, SMALL = 12500;
// no new row once the database (500 MB on the free plan, shared with the user counter) is this big; rows already there still save
const CAP = 300e6;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

async function query(db, run) {
  try { return await run(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    // made = when the row was created (the live table got it by ALTER on 2026-12-20). The indexes let the hourly cap and
    // the clean-ups read only the rows they need instead of the whole table
    await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS sync (id TEXT PRIMARY KEY, rev INTEGER NOT NULL, data TEXT NOT NULL, at INTEGER NOT NULL, made INTEGER)"),
      db.prepare("CREATE INDEX IF NOT EXISTS sync_at ON sync (at)"), db.prepare("CREATE INDEX IF NOT EXISTS sync_made ON sync (made)"),
      db.prepare("CREATE TABLE IF NOT EXISTS hits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)"), db.prepare("CREATE INDEX IF NOT EXISTS hits_exp ON hits (exp)")]);
    return run();
  }
}

// an IPv6 address's /64 (one user usually has a whole one), with "::" expanded first: 2001:db8::1 is in 2001:db8:0:0
const v6net = a => { const [h, t] = a.split("::"), H = h ? h.split(":") : [], T = t ? t.split(":") : [], g = t === undefined ? H : [...H, ...Array(Math.max(0, 8 - H.length - T.length)).fill("0"), ...T]; return g.slice(0, 4).map(x => parseInt(x, 16).toString(16)).join(":"); };
// counts `add` characters for the client's network, or says true (and counts nothing) when that would pass PER_IP today. The address is kept only as a hash
// salted with a secret (the Pages secret IP_SALT), for its day: expired rows go here, before counting, and on a returning
// browser's daily counter visit (users.js, which counts new ids in the same table, under "u")
async function tooMany(db, request, env, now, add) {
  if (!env.IP_SALT) throw new Error("IP_SALT is not set");
  const ip = request.headers.get("cf-connecting-ip") || "", h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.IP_SALT + "|" + (ip.includes(":") ? v6net(ip) : ip)));
  const [, r] = await db.batch([db.prepare("DELETE FROM hits WHERE exp <= ?").bind(now),
    db.prepare("INSERT INTO hits (k, n, exp) VALUES (?1, ?2, ?3) ON CONFLICT (k) DO UPDATE SET n = n + ?2 WHERE n + ?2 <= ?4 RETURNING n").bind("s" + [...new Uint8Array(h, 0, 16)].map(b => b.toString(16).padStart(2, "0")).join(""), add, now + DAY, PER_IP)]);
  return !r.results.length;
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
  const { rev, data } = body || {}, now = Date.now();
  if (!Number.isInteger(rev) || rev < 0 || typeof data !== "string" || !B64U.test(data) || data.length > MAX) return json({ error: "bad body" }, 400);
  // rev is the revision this device last saw: 0 makes a new row, anything else must still be the newest.
  // New rows are the only way the table grows: the network's daily limit comes first (a refused try reads nothing more),
  // then old rows are cleared (the sync_at index finds them) and the database size is read from that query's answer
  if (rev === 0) {
    if (await query(db, () => tooMany(db, request, env, now, Math.max(data.length, SMALL)))) return json({ error: "busy" }, 429);
    const old = await query(db, () => db.prepare("DELETE FROM sync WHERE at < ?").bind(now - KEEP).run());
    // written so that an answer without size_after counts as full
    if (!(old.meta.size_after <= CAP)) return json({ error: "full" }, 507);
  } else if (data.length > SMALL) {
    const old = await query(db, () => db.prepare("SELECT LENGTH(data) AS n FROM sync WHERE id = ? AND rev = ? AND data <> ''").bind(id, rev).first());
    const add = old ? data.length - Math.max(old.n, SMALL) : 0;
    if (add > 0 && await query(db, () => tooMany(db, request, env, now, add))) return json({ error: "busy" }, 429);
  }
  const res = await query(db, () => rev === 0
    // and no new row while 100 were made in the last hour site-wide, however many networks they came from; existing rows
    // still save. Only creation counts (made never changes, a deleted row keeps it), so updates can't block new users
    ? db.prepare("INSERT OR IGNORE INTO sync (id, rev, data, at, made) SELECT ?1, 1, ?2, ?3, ?3 WHERE (SELECT COUNT(*) FROM sync WHERE made > ?3 - 3600000) < 100").bind(id, data, now).run()
    : db.prepare("UPDATE sync SET rev = rev + 1, data = ?, at = ? WHERE id = ? AND rev = ? AND data <> ''").bind(data, now, id, rev).run());
  if (!res.meta.changes) {
    const r = await row();
    if (!r && rev === 0) return json({ error: "busy" }, 429);
    // rev 0: the row is gone or emptied, so the device turns sync off
    return json({ error: "conflict", rev: r && r.data ? r.rev : 0 }, 409);
  }
  return json({ rev: rev + 1 });
}
