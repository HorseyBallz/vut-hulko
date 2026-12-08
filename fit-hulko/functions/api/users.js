// Counts the browsers that use the public tracker. Each one sends only a random id that it made itself (no name,
// no address, no cookie); POST adds it once, GET only reads. Both answer {count}. USERS is a D1 database bound to
// the Pages project; its one table and index are made on first use.
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

async function query(db, run) {
  try { return await run(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    // the index lets the cap below read only the newest rows instead of the whole table
    await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, first INTEGER NOT NULL)"),
      db.prepare("CREATE INDEX IF NOT EXISTS users_first ON users (first)")]);
    return run();
  }
}

export async function onRequest({ request, env }) {
  const db = env.USERS;
  if (!db) return json({ error: "no database" }, 503);
  if (request.method === "POST") {
    let id = null;
    try { ({ id } = await request.json()); } catch (e) {}
    if (typeof id !== "string" || !ID.test(id)) return json({ error: "bad id" }, 400);
    // shortcut: at most 25 new ids in 5 minutes site-wide (300 an hour); past that the id is just not added, and the app
    // sends it again on its next visit. The short window keeps each check to 25 index rows, so a flood uses up the
    // 100k Functions requests a day before D1's 5M rows read. Limiting per visitor needs a Cloudflare rate-limit rule
    await query(db, () => db.prepare("INSERT OR IGNORE INTO users (id, first) SELECT ?1, ?2 WHERE (SELECT COUNT(*) FROM users WHERE first > ?2 - 300000) < 25").bind(id.toLowerCase(), Date.now()).run());
  } else if (request.method !== "GET") {
    return json({ error: "method" }, 405);
  }
  // shortcut: the last rowid is the count (1 row read, COUNT(*) read them all) only while no row is ever deleted;
  // count with COUNT(*) again if rows get deleted
  const row = await query(db, () => db.prepare("SELECT IFNULL(MAX(rowid), 0) AS n FROM users").first());
  return json({ count: row ? row.n : 0 });
}
