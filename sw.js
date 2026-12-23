const CACHE="atelie-v1",IMG="atelie-ref",SHELL=["./","index.html","dados.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("atelie-")&&x!==CACHE&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
 if(u.origin===location.origin)return e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
 if(/(commons|upload)\.wikimedia\.org|fonts\.(googleapis|gstatic)\.com/.test(u.host)&&["image","style","font"].includes(e.request.destination))
  e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"&&e.request.destination==="image"){const c=r.clone();e.waitUntil(caches.open(IMG).then(x=>x.put(e.request,c)))}return r})))});
