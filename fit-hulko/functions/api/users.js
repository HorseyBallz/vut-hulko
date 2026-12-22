// Counts the browsers that use the public tracker. Each one sends only a random id that it made itself (no name,
// no address, no cookie); POST adds it once, GET only reads. Both answer {count}. USERS is a D1 database bound to
// the Pages project; its tables and indexes are made on first use.
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// the app sends its id on every visit, so seen (the live table got it by ALTER in release-5.1.11.sh) is moved on at most once a
// day; a browser not seen for 180 days is forgotten (its row goes, and it counts again if it ever comes back)
const KEEP = 180 * 864e5, DAY = 864e5;
// new ids a day from one network, and the database size past which no id is added (same cap as sync.js)
const PER_IP = 20, CAP = 300e6;
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { "content-type": "application/json", "cache-control": "no-store" }
});

async function query(db, run) {
  try { return await run(); }
  catch (e) {
    if (!/no such table/i.test(String(e && e.message))) throw e;
    // the indexes let the cap and the clean-ups below read only the rows they need instead of the whole table
    await db.batch([db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, first INTEGER NOT NULL, seen INTEGER)"),
      db.prepare("CREATE INDEX IF NOT EXISTS users_first ON users (first)"), db.prepare("CREATE INDEX IF NOT EXISTS users_seen ON users (seen)"),
      db.prepare("CREATE TABLE IF NOT EXISTS hits (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)"), db.prepare("CREATE INDEX IF NOT EXISTS hits_exp ON hits (exp)")]);
    return run();
  }
}

// an IPv6 address's /64 (one user usually has a whole one), with "::" expanded first: 2001:db8::1 is in 2001:db8:0:0
const v6net = a => { const [h, t] = a.split("::"), H = h ? h.split(":") : [], T = t ? t.split(":") : [], g = t === undefined ? H : [...H, ...Array(Math.max(0, 8 - H.length - T.length)).fill("0"), ...T]; return g.slice(0, 4).map(x => parseInt(x, 16).toString(16)).join(":"); };
// counts this new id for the client's network and says whether it is over PER_IP today. The address is kept only as a
// hash salted with a secret (the Pages secret IP_SALT), for its day: expired rows go here, before counting, and on a
// returning browser's daily visit below (sync.js counts its new rows in the same table, under "s")
async function tooMany(db, request, env, now) {
  if (!env.IP_SALT) throw new Error("IP_SALT is not set");
  const ip = request.headers.get("cf-connecting-ip") || "", h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(env.IP_SALT + "|" + (ip.includes(":") ? v6net(ip) : ip)));
  const [, r] = await db.batch([db.prepare("DELETE FROM hits WHERE exp <= ?").bind(now),
    db.prepare("INSERT INTO hits (k, n, exp) VALUES (?, 1, ?) ON CONFLICT (k) DO UPDATE SET n = n + 1 RETURNING n").bind("u" + [...new Uint8Array(h, 0, 16)].map(b => b.toString(16).padStart(2, "0")).join(""), now + DAY)]);
  return r.results[0].n > PER_IP;
}

export async function onRequest({ request, env }) {
  const db = env.USERS;
  if (!db) return json({ error: "no database" }, 503);
  if (request.method === "POST") {
    let id = null;
    try { ({ id } = await request.json()); } catch (e) {}
    if (typeof id !== "string" || !ID.test(id)) return json({ error: "bad id" }, 400);
    id = id.toLowerCase();
    const now = Date.now(), known = await query(db, () => db.prepare("SELECT seen FROM users WHERE id = ?").bind(id).first());
    if (known) {
      // the same once-a-day write clears the per-network rows whose day is over (sync.js's too), so a hash goes soon after its
      // day ends even when no new id or sync row comes in for days; the hits_exp index reads only the expired rows
      if (!(known.seen > now - DAY)) await query(db, () => db.batch([db.prepare("UPDATE users SET seen = ? WHERE id = ?").bind(now, id),
        db.prepare("DELETE FROM hits WHERE exp <= ?").bind(now)]));
    // a new id: the network's daily limit first, then forgotten browsers go (never the newest row: its rowid is the
    // count), and below the size cap it is added
    } else if (!(await query(db, () => tooMany(db, request, env, now)))) {
      const old = await query(db, () => db.prepare("DELETE FROM users WHERE seen < ? AND rowid < (SELECT MAX(rowid) FROM users)").bind(now - KEEP).run());
      // and at most 25 new ids in 5 minutes site-wide (300 an hour), however many networks they came from: past that the id
      // is just not added, and the app sends it again on its next visit. The short window keeps each check to 25 index rows
      if (old.meta.size_after <= CAP) await query(db, () => db.prepare("INSERT OR IGNORE INTO users (id, first, seen) SELECT ?1, ?2, ?2 WHERE (SELECT COUNT(*) FROM users WHERE first > ?2 - 300000) < 25").bind(id, now).run());
    }
  } else if (request.method !== "GET") {
    return json({ error: "method" }, 405);
  }
  // the last rowid is the count (1 row read, COUNT(*) would read them all): the newest row never goes, so rowids are never
  // reused and every browser ever counted still counts, forgotten or not
  const row = await query(db, () => db.prepare("SELECT IFNULL(MAX(rowid), 0) AS n FROM users").first());
  return json({ count: row ? row.n : 0 });
}
