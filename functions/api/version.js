// the newest Hulko on this site, so an open app can tell it's out of date (js/version.js); the deploy writes the number in
export const onRequest = () => new Response(JSON.stringify({ latest: "5.1.11" }), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
