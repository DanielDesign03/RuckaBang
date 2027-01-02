// En el navegador se abre siempre la última versión; la copia guardada solo se usa si no hay internet o tarda demasiado.
// En la app (la página deja la marca «es-app» al abrirse ahí) se abre la guardada, y la nueva entra cuando el jugador toca «Actualizar»:
// la página la descarga con ?nuevo= y la deja en esta misma caja.
const C='ruckabang',CASA=new URL('./',self.location).href,MARCA=CASA+'es-app';
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C),v=await c.match(CASA);if(!v||!(await v.text()).includes('window.ACT=ACT')){const r=await fetch(CASA,{cache:'no-store'});if(!r.ok)throw new Error('sin red');await c.put(CASA,r)}self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk')||u.pathname.endsWith('version.json')||u.searchParams.has('nuevo'))return;
const clave=u.origin+u.pathname.replace(/index\.html$/,'');
e.respondWith((async()=>{const c=await caches.open(C).catch(()=>null),vieja=c&&await c.match(clave).catch(()=>null),app=c&&await c.match(MARCA).catch(()=>null);if(vieja&&(app||clave!==CASA||navigator.onLine===false))return vieja;
const red=fetch(clave,{cache:'no-cache'}).then(r=>{if(r.ok&&c){const k=r.clone();e.waitUntil(c.put(clave,k).catch(()=>{}))}return r});
if(!vieja)return red;red.catch(()=>{});
const r=await Promise.race([red.catch(()=>null),new Promise(ok=>setTimeout(ok,8000,null))]);return r&&r.ok?r:vieja})())});
