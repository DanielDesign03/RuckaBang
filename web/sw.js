// El juego guardado en el teléfono es el que se abre. Una versión nueva solo entra cuando el jugador toca «Actualizar»:
// la página la descarga con ?nuevo= y la deja en esta misma caja.
const C='ruckabang';
const CASA=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{try{const c=await caches.open(C);if(!await c.match(CASA)){const r=await fetch(CASA,{cache:'no-store'});if(r.ok)await c.put(CASA,r)}}catch(x){}self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('version.json')||u.searchParams.has('nuevo'))return;
const clave=u.origin+u.pathname.replace(/index\.html$/,'');
e.respondWith((async()=>{const vieja=await caches.match(clave).catch(()=>null);if(vieja)return vieja;
const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(clave,k)).catch(()=>{}))}return r})())});
