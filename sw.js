/* offline study cache: images/PDFs cache-first, pages/css/js network-first */
const V='ld-v1',CORE=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const isStatic=u=>/\.(webp|jpe?g|png|gif|avif|svg|woff2?|pdf)$/i.test(u.pathname);
const keep=(r,res)=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;
 const u=new URL(r.url);if(u.origin!==location.origin)return;
 if(isStatic(u)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>keep(r,res))));return}
 e.respondWith(fetch(r).then(res=>keep(r,res)).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
