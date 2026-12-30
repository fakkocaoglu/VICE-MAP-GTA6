// Site dosyaları: önce ağ, olmazsa kayıtlı kopya. Harita karoları ve yazı tipleri: önce kayıtlı kopya.
const S='vm-site-1',H='vm-harita',F='vm-yazi';
const ILK=['./','kartlar.json','konteynerler.json','toplanabilir.json','mekanlar.json','rehber.json','manifest.webmanifest','simge-192.png','harita/2-0-0.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(S).then(c=>c.addAll(ILK)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('vm-')&&![S,H,F].includes(n)).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const once=(ad,r)=>caches.open(ad).then(async c=>{const v=await c.match(r);if(v)return v;const y=await fetch(r);if(y.ok||y.type==='opaque')c.put(r,y.clone());return y});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(once(F,r));
 if(u.origin!==location.origin)return;
 if(u.pathname.includes('/harita/'))return e.respondWith(once(H,r));
 e.respondWith(fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(S).then(c=>c.put(r,k))}return y}).catch(async()=>await caches.match(r,{ignoreSearch:true})||(r.mode==='navigate'?caches.match('./'):Response.error())));
});
