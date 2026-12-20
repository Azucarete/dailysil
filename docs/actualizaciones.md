# Cómo se actualiza la app en el iPhone

Se copia el sistema de Buschedule (`D:\Proyectos CLAUDE\Buschedule`), que ya funciona bien. Archivos de referencia: `docs/sw.js` y la función `registerWorker()` de `docs/app.js` de ese proyecto.

## Cómo funciona
1. El **service worker** (`sw.js`) guarda una copia de la app para que abra sin conexión.
2. Para cada archivo pide **primero a internet** (saltándose la caché del navegador) y espera 4 segundos como máximo. Si no hay respuesta, usa la copia guardada. Así, con conexión, siempre se abre la versión más nueva.
3. Al registrarlo se usa `updateViaCache: 'none'`, para que el propio `sw.js` nunca se quede viejo en el iPhone.
4. Al abrir la app y cada vez que vuelve a primer plano se llama a `reg.update()`, que busca versión nueva.
5. Cuando se activa un service worker nuevo (`controllerchange`), la app se **recarga sola**. En la primera instalación no se recarga.

## Lo que hay que hacer en cada versión
- Subir `CACHE` en `sw.js` (por ejemplo `dailysil-v2`). Si no cambia, el iPhone puede no detectar la versión nueva.
- Subir `APP_VERSION` en `app.js` (se muestra en el pie, así se comprueba de un vistazo qué versión tiene el móvil).
- Si cambia la lista `SHELL` de archivos, añadir los nuevos.
- Anotar el cambio en `NOTAS.md` (o en un CHANGELOG cuando haya publicaciones).

## Cuidado propio de DailySil
Esta app guarda datos del usuario en el móvil (historial). Las actualizaciones reemplazan el código, **no** los datos (`localStorage` no se toca). Pero:
- La recarga automática puede llegar con la app abierta: cada acción debe guardarse al momento, nunca al cerrar.
- Si una versión cambia la forma de los datos, hay que migrarlos (ver `docs/datos.md`).
- Instalada en la pantalla de inicio, iOS no borra los datos por falta de uso. En Safari normal sí podría, así que la app siempre se usa instalada.

## Alojamiento
GitHub Pages, como Buschedule. Buschedule publica la carpeta `docs/`, pero aquí `docs/` es documentación, así que un workflow de GitHub Actions (`.github/workflows/pages.yml`) publica la carpeta `app/` cada vez que cambia en `main`. El repositorio es público (Pages gratis lo exige) y no contiene datos personales, porque el historial vive solo en el móvil. Dirección: <https://azucarete.github.io/dailysil/>.
