const CACHE = "misterwhite-v7";
const ASSETS = ["./", "./index.html", "./icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(cached => cached || fetch(e.request).then(resp => {
    if (resp && resp.status===200 && resp.type==="basic") { const cl=resp.clone(); caches.open(CACHE).then(c=>c.put(e.request,cl)); }
    return resp;
  }).catch(()=> e.request.mode==="navigate" ? caches.match("./index.html") : undefined)));
});
