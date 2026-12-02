const CACHE="quote-book-v5";
const FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET") return;
  const isPage=r.mode==="navigate"||/\.html?$|\/$/.test(new URL(r.url).pathname);
  if(isPage){ e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{ if(res.ok){const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp));} return res; })
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match("index.html")))); return; }
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)));
});
