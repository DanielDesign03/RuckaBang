# Uso: python3 poner-juego.py juego.html   -> deja el juego listo en web/index.html y anota su número en web/version.json
import sys,re,json
s=open(sys.argv[1],encoding='utf-8').read()
extra='<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="rucka-192.png"><link rel="apple-touch-icon" href="rucka-192.png"><meta name="theme-color" content="#07080e"><script>if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});if("caches"in window)caches.open("ruckabang").then(c=>{const m=new URL("es-app",location.href.split(/[?#]/)[0]).href;return window.RuckaApp?c.put(m,new Response("1")):c.delete(m)}).catch(()=>{})</script>\n'
assert s.count('<title>')==1
s=s.replace('<title>',extra+'<title>',1)
v=re.findall(r"const VERSION='(\d+\.\d+\.\d+)'",s); assert len(v)==1
open('web/index.html','w',encoding='utf-8').write(s)
json.dump({'v':v[0],'b':len(s.encode('utf-8'))},open('web/version.json','w'))
