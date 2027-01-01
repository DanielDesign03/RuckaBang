// Siempre intenta traer la última versión; sin internet abre la última guardada (para jugar solo).
const C='ruckabang';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
const clave=u.origin+u.pathname;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(clave,k)))}return r}).catch(()=>caches.match(clave).then(r=>r||Response.error())))});
