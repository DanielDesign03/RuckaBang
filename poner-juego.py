# Uso: python3 poner-juego.py juego.html   -> deja el juego listo en web/index.html
import sys
s=open(sys.argv[1],encoding='utf-8').read()
extra='<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icono-192.png"><link rel="apple-touch-icon" href="icono-192.png"><meta name="theme-color" content="#07080e"><script>if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})</script>\n'
assert s.count('<title>')==1
open('web/index.html','w',encoding='utf-8').write(s.replace('<title>',extra+'<title>',1))
