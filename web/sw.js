// Trae la última versión; si internet tarda más de 2,5 s (o no hay), abre la última guardada y la nueva queda lista para la próxima vez.
const C='ruckabang';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
const clave=u.origin+u.pathname,red=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const k=r.clone();await caches.open(C).then(c=>c.put(clave,k)).catch(()=>{})}return r});
e.waitUntil(red.catch(()=>{}));
e.respondWith((async()=>{const vieja=await caches.match(clave).catch(()=>null);if(!vieja)return red;
return Promise.race([red.catch(()=>vieja),new Promise(r=>setTimeout(()=>r(vieja),2500))])})())});
