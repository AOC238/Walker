// Keeps the app working offline. Code is fetched fresh when there is a connection; pictures come from the saved copy.
// Change V whenever a picture, map or trail file changes.
const V='walker-8';
const CORE=['./','index.html','app.js','manifest.webmanifest','walk_f.js','walk_w.js','walk_l.js','walk_o.js','walk_b.js','relief_f.jpg','relief_w.jpg','relief_l.jpg','relief_o.jpg','relief_b.jpg','relief_b0.jpg','photos/pins_f.webp','photos/pins_w.webp','photos/pins_l.webp','photos/pins_o.webp','photos/pins_b.webp','photos/us.webp','photos/24.webp','photos/buach3.webp','photos/fred0.webp','photos/oe_hagia.webp','photos/bb_gougane.webp','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('walker-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
  const keep=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(V).then(s=>s.put(e.request,c)))}return r};
  const picture=/\.(webp|jpg|png|ico)$/.test(u.pathname)||font;
  const saved=()=>caches.match(e.request,{ignoreSearch:own}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
  e.respondWith(picture?saved().then(r=>r||fetch(e.request).then(keep)):fetch(own&&!u.pathname.endsWith('version.json')?u.href:e.request,own?{cache:'no-cache'}:{}).then(keep).catch(()=>saved().then(r=>r||Response.error())));
});
