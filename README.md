# RuckaBang

- `web/` es el juego. Al cambiarlo, GitHub actualiza la página y la app de todos tus amigos.
- `android/` es la app. Abre la página a pantalla completa.
- `web/RuckaBang.apk` lo crea GitHub solo, no hay que subirlo.

## Puesta en marcha (una sola vez)

1. Crea un repositorio público en GitHub llamado `ruckabang`.
2. Sube todo el contenido de esta carpeta, incluida `.github`.
3. En el repositorio: Settings > Pages > Source: **GitHub Actions**.
4. En la pestaña Actions, abre «Publicar RuckaBang» y pulsa Run workflow.

Al terminar (unos minutos):

- Juego: `https://danieldesign03.github.io/RuckaBang/`
- App para Android: `https://danieldesign03.github.io/RuckaBang/RuckaBang.apk`

## Actualizar

Cambia `web/index.html`. Con un HTML nuevo del juego: `python3 poner-juego.py juego.html`.
Nadie tiene que volver a instalar la app.

## Derechos

© 2026-2027 RuckaBang. Todos los derechos reservados. Ver `LICENSE`.
