const C="v1",F=["./","index.html","program.js","manifest.json","i192.png","i512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// Önce ağ, yoksa önbellek
self.addEventListener("fetch",e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
