// El juego guardado en el teléfono es el que se abre. Una versión nueva solo entra cuando el jugador toca «Actualizar»:
// la página la descarga con ?nuevo= y la deja en esta misma caja.
// Las versiones de antes de la 0.19.4 no saben avisar: a esas se les cambia el juego guardado aquí, antes de tomar el mando.
const C='ruckabang',CASA=new URL('./',self.location).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),v=await c.match(CASA);if(!v||!(await v.text()).includes('window.ACT=ACT')){const r=await fetch(CASA,{cache:'no-store'});if(!r.ok)throw new Error('sin red');await c.put(CASA,r)}self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('version.json')||u.searchParams.has('nuevo'))return;
const clave=u.origin+u.pathname.replace(/index\.html$/,'');
e.respondWith((async()=>{const vieja=await caches.match(clave).catch(()=>null);if(vieja)return vieja;
const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(clave,k)).catch(()=>{}))}return r})())});
