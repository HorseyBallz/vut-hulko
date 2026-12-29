// Hulko offline support: the page and its files are fetched fresh when online and kept in a cache,
// so the tracker still opens without a connection (your data is in the browser's own storage, not here)
const CACHE="hulko-usi-1.1.8";
const CORE=["./","index.html","css/tokens.css","css/app.css","css/look.css","fonts/source-serif-4-latin.woff2","fonts/source-serif-4-latin-ext.woff2","css/usi.css","js/programmes.js","js/core.js","js/strings.js","js/strings.cs.js","js/faculty.js","js/changelog.js","js/changelog.cs.js","js/app.js","js/gate.js","js/settings.js","js/features.js","js/version.js","js/fun.js","js/xmas.js","js/newyear.js","js/events.js","js/pin.js","js/sw-reg.js","css/fun.css","css/newyear.css",
  "img/logo-en.svg","img/logo-cz.svg","manifest.webmanifest","img/icon-192.png","img/icon-512.png","img/icon-180.png","img/favicon-64.png","img/favicon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.registration.navigationPreload?.enable()).then(()=>self.clients.claim()))});
// network first, cache as the fallback; fonts and the QR library (other hosts) are cached the same way once used
self.addEventListener("fetch",e=>{
  // the user count and version check (/api/…) are always asked fresh and never kept; audio streams in ranges, which a cache can't hold
  const r=e.request,p=new URL(r.url).pathname;if(r.method!=="GET"||p.startsWith("/api/")||/\.(mp3|m4a|ogg)$/.test(p))return;
  // a joined file (/b/, tools/bundle.mjs) never changes under its name: the kept copy is right, and quicker
  if(p.startsWith("/b/")){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})));return}
  // navigation preload starts the page's request while the worker starts up; /__beta/ pages (the beta's tester admin) are never kept
  e.respondWith(Promise.resolve(e.preloadResponse).then(pr=>pr||fetch(r)).then(res=>{if(!p.startsWith("/__beta/")&&(res.ok||res.type==="opaque")){const copy=res.clone();caches.open(CACHE).then(c=>c.put(/^\/(js|css)\//.test(p)?p:r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("./"):undefined))));
});
