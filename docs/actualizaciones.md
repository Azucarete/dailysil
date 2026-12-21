# Cómo se actualiza la app en el iPhone

Se copia el sistema de Buschedule (`D:\Proyectos CLAUDE\Buschedule`), que ya funciona bien. Archivos de referencia: `docs/sw.js` y la función `registerWorker()` de `docs/app.js` de ese proyecto.

## Cómo funciona
1. El **service worker** (`sw.js`) guarda una copia de la app para que abra sin conexión.
2. **Copia primero (desde la 0.12.4).** Cada archivo se sirve de la copia guardada, al instante y sin depender de la señal; solo se pide a internet lo que no esté guardado. Antes (hasta la 0.12.3) se pedía primero a internet con un límite de 4 s, y eso hacía que la apertura y la animación de inicio fueran irregulares según la cobertura (a veces fluido, a veces con parpadeo o con un hueco vacío). **Las versiones nuevas llegan por el propio service worker, no por los archivos:** al cambiar `CACHE`, el navegador instala el nuevo, que descarga **todos** los archivos de `BASE` de golpe (así nunca se mezclan archivos de dos versiones) y borra la caché vieja. **Si una versión no sube `CACHE`, el móvil no la recibe.** En el ordenador (localhost, 127.0.0.1) el service worker sigue pidiendo primero a la red (`EN_DESARROLLO` en `sw.js`) para poder probar cambios sin subir `CACHE`; para probar el modo del móvil en local hay que poner `EN_DESARROLLO` a `false` un rato (y devolverlo).
3. Al registrarlo se usa `updateViaCache: 'none'`, para que el propio `sw.js` nunca se quede viejo en el iPhone.
4. Al abrir la app y cada vez que vuelve a primer plano se llama a `reg.update()`, que busca versión nueva.
5. Cuando se activa un service worker nuevo (`controllerchange`), la app se **recarga sola**. En la primera instalación no se recarga. Consecuencia de la copia primero: **tras una actualización, la primera apertura enseña un momento la versión anterior** y luego se recarga sola con la nueva (y si hay una ventana abierta, como la de novedades, espera a que se cierre). Probado en local el 2026-12-21: con `CACHE` sin cambiar, un cambio en `app.js` no llega; al subir `CACHE`, se instala, borra la caché vieja y recarga.

## Aviso de novedades
Al actualizarse, `mostrarNovedades()` (en `app.js`) enseña una ventana con los cambios. Guarda en `localStorage` (`dailysil.version.vista`) la última versión que el usuario ya vio, y muestra las novedades de todas las versiones posteriores a esa. El texto sale del objeto `NOVEDADES` de `app.js`: **en cada versión con cambios visibles hay que añadir su entrada**, en español y con frases sencillas. Una versión sin entrada no muestra ventana.

La pantalla **Novedades** (`pantallaNovedades()`, ruta `#/novedades`), que desde la 0.9.0 cuelga de la pestaña **Más** (antes tenía pestaña propia), es una pantalla con todo el historial de `NOVEDADES`, una tarjeta por versión, de la más nueva a la más antigua. No afecta a la versión "vista". La ventana de aviso tras actualizar sigue existiendo y solo recoge las versiones que el usuario aún no ha visto.

**Regla:** toda versión debe tener su entrada en `NOVEDADES`, aunque sea pequeña; sin entrada no hay aviso (así se perdió el de la 0.2.6).

Limitación: no se distingue una primera instalación de una actualización, así que en una instalación nueva también saldrá la ventana una vez.

## Actualizar a mano (arrastrar hacia abajo)
Con la pantalla arriba del todo, arrastrar hacia abajo lanza `registro.update()` (busca una versión nueva), vuelve a leer los datos del móvil y repinta. Si hay versión nueva, el sistema normal la instala y recarga la app; si no, avisa «Todo al día». Sin conexión avisa de que se usan los datos del móvil. No actúa con formulario u hoja abiertos. El arrastre se mide desde el momento en que el dedo está sobre la pantalla ya arriba del todo (no desde que se toca), actúa con unos 96 px de arrastre (el movimiento visible es la mitad) y se cancela con `touchcancel`. Código: `iniciarArrastrarParaActualizar()` en `app.js` (iOS instalado no trae esta función de serie, por eso es propia).

## Recarga aplazada
Si llega una versión nueva mientras hay algo a medias, la app no se recarga en ese momento (se perdería lo escrito): marca `recargaPendiente` y espera. «Algo a medias» (`hayFormularioAbierto`, desde la 0.10.2) es cualquiera de estas tres cosas, mirada en el momento y no solo por la pantalla: una pantalla de formulario (`#/rutina/...`, `#/libres`, `#/copia`), una ventana abierta (por ejemplo la de la nota de un día) o un campo de texto con el cursor dentro.

La recarga pendiente se reintenta (`recargarSiPendiente`) al cambiar de pantalla, al salir de un campo (`focusout`), al cambiar algo (`change`), al volver a la app (`visibilitychange`, con 300 ms de margen) y al cerrar una ventana. Antes solo se reintentaba al cambiar de pantalla, y una nota a medias en la ventana de un día podía perderse. Idea traída de Buschedule 1.3.0, que ya lo hacía.

## Lo que hay que hacer en cada versión
- Añadir la entrada en `NOVEDADES` (`app.js`) si hay cambios que el usuario deba conocer.
- Subir `CACHE` en `sw.js` (por ejemplo `dailysil-v2`). **Obligatorio**: si no cambia, el iPhone no recibe la versión nueva (desde la 0.12.4 abre siempre de la copia guardada).
- Subir `APP_VERSION` en `app.js` (se muestra en el pie, así se comprueba de un vistazo qué versión tiene el móvil).
- Si hay archivos nuevos en `app/` que la app necesita para abrir, añadirlos a `BASE` en `sw.js` (si no, solo se descargarían al usarlos por primera vez).
- Anotar el cambio en `NOTAS.md` (o en un CHANGELOG cuando haya publicaciones).

## Cuidado propio de DailySil
Esta app guarda datos del usuario en el móvil (historial). Las actualizaciones reemplazan el código, **no** los datos (`localStorage` no se toca). Pero:
- La recarga automática puede llegar con la app abierta: cada acción debe guardarse al momento, nunca al cerrar.
- Si una versión cambia la forma de los datos, hay que migrarlos (ver `docs/datos.md`).
- Instalada en la pantalla de inicio, iOS no borra los datos por falta de uso. En Safari normal sí podría, así que la app siempre se usa instalada.

## Alojamiento
GitHub Pages, como Buschedule. Buschedule publica la carpeta `docs/`, pero aquí `docs/` es documentación, así que un workflow de GitHub Actions (`.github/workflows/pages.yml`) publica la carpeta `app/` cada vez que cambia en `main`. El repositorio es público (Pages gratis lo exige) y no contiene datos personales, porque el historial vive solo en el móvil. Dirección: <https://azucarete.github.io/dailysil/>.

## Si la publicación falla con «No artifacts named github-pages»
Pasó con la 0.9.0: el paquete de la web se sube bien, pero el último paso (`deploy-pages`) no lo encuentra por un retraso de GitHub, y la web se queda en la versión anterior aunque el commit, la etiqueta y la release ya existan. **No usar «volver a ejecutar los trabajos fallidos»** (`gh run rerun --failed`): sube el paquete otra vez y el run queda con dos artefactos del mismo nombre, que también falla. Lo que funciona es lanzar una ejecución nueva y limpia, con unos segundos de espera si hace falta:

```powershell
gh workflow run pages.yml --ref main
```
Después, comprobar que la web sirve la versión nueva (`APP_VERSION` en `app.js` y `CACHE` en `sw.js`).

