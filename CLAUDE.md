# DailySil

App personal de rutinas diarias para iPhone. Tareas en cadena: no se pasa a la siguiente sin completar la anterior. Historial anual con gráficas. Lee `ESPECIFICACION.md` para el detalle y `NOTAS.md` para saber en qué punto estamos.

## Tecnologías
- Web app instalable (PWA) en HTML, CSS y JavaScript planos. Sin frameworks ni paso de compilación.
- Datos en `localStorage` del móvil. Sin servidor ni cuentas.
- Publicada en GitHub Pages desde la carpeta `app/` con un workflow (`.github/workflows/pages.yml`): <https://azucarete.github.io/dailysil/>.

## Cómo ejecutar
```powershell
python -m http.server 8766 --directory app
```
Abrir `http://localhost:8766` en el navegador.

## Estructura
```
ESPECIFICACION.md   Qué hace la app y decisiones tomadas
CLAUDE.md           Este archivo
NOTAS.md            Lo hecho y lo pendiente (actualizar al final de cada sesión)
README.md           Presentación pública del proyecto; CHANGELOG.md historial de versiones
app/                La app (index.html, styles.css, app.js, tema.js, sw.js, manifest, icons/, inicio/)
docs/               Detalles largos: diseno.md, actualizaciones.md, datos.md, hoy.md, historial.md, libres.md, estadisticas.md, copia.md, seguridad.md
scripts/            generar_iconos.py, generar_inicio.py (pantallas de arranque de iPhone, app/inicio/), hacer_capturas.mjs (capturas del README)
assets/             Capturas (assets/screenshots/), código QR del README e imagen de vista previa social (social-preview.png, 1280x640, se sube a mano en Settings > Social preview)
```
Lee los archivos de `docs/` solo cuando haga falta.

## Reglas del proyecto
- Explícame TODO en español, de forma sencilla y sin jerga. Sin excepciones. El usuario no sabe programar.
- Avanza por partes pequeñas: primero lo mínimo que funcione y después se añade.
- Antes de tocar nada, di qué archivo y qué parte vas a cambiar y por qué, y espera confirmación.
- Al modificar código existente, muestra solo las funciones cambiadas con su contexto mínimo, no el archivo entero.
- Si algo falla al compilar o ejecutar, da solo los errores relevantes, no todo el registro.
- Al acabar una tarea, recuerda al usuario hacer /clear (y /compact si la sesión se alarga).
- GitHub (`Azucarete/dailysil`, público): el usuario autorizó que hagas commit, push y publicación sin pedirlo cada vez. Mensajes de commit claros y en español. Nunca subas datos personales.
- Mantén GitHub al día y profesional: `README.md`, `CHANGELOG.md` (una entrada por versión), etiqueta `vX.Y.Z` y release con el mismo título (`vX.Y.Z`, con la v) y las mismas notas. Tras publicar una versión, comprobar que la web sirve la nueva (`APP_VERSION` y `CACHE` en la web publicada). Sin emojis en nada de esto.
- Si cambia mucho el aspecto de la app, rehacer las capturas del README (`node scripts/hacer_capturas.mjs N`, con el servidor en marcha y subiendo `N` para saltar la caché de GitHub) y cambiar el nombre en el README. Usan datos inventados.
- Actualiza `NOTAS.md` al final de cada sesión, y README o estos archivos si cambia algo de uso o mantenimiento.

## Reglas técnicas
- Idioma de la app, comentarios y documentación: español.
- Sin emojis en ningún sitio. Iconos SVG propios definidos en el código.
- Todo texto que no sea fijo se inserta con `textContent`, nunca con `innerHTML` (única excepción: el marcado SVG estático de `icono()` en `app.js`; los iconos nuevos se añaden al objeto `ICONOS`).
- **Toda** versión añade su entrada en `NOVEDADES` (`app.js`), aunque sea un arreglo pequeño: es el texto del aviso que ve el usuario al actualizar, y sin entrada no hay aviso. Comprobarlo antes de publicar.
- Seguridad (ver `docs/seguridad.md`): `index.html` lleva una política de seguridad de contenido: nada de scripts, estilos ni eventos en línea (`style=""`, `onclick=""`), nada de `eval`, y nada cargado de otros sitios sin ampliar la política a propósito. Los ids de tarea son texto libre: nunca como clave de un `{}` normal (usar `Map` u `Object.create(null)`). El almacenamiento va siempre por `leerLocal` y `escribirLocal`. Todo dato nuevo que pueda venir de un archivo de copia se valida en `validarCopia` y se depura en `depurarDatos`.
- Objetivos táctiles de al menos 48 px y contraste de texto de al menos 4,5:1, **en claro y en oscuro**.
- Modo oscuro (0.12.0): nunca un color suelto en `styles.css`; todo con variables de `:root`, definidas en claro y en los dos bloques oscuros (`@media (prefers-color-scheme: dark)` y `:root[data-tema="oscuro"]`, que deben ser iguales). Lo que va sobre `--carbon` usa `--sc`, no `#fff`. Los archivos nuevos de `app/` se añaden a `BASE` en `sw.js` (excepción: `vista-previa.png`, que solo leen los servicios de enlaces y no la app). Si salen iPhone nuevos, añadir su tamaño en `scripts/generar_inicio.py` y volver a ejecutarlo. Ver `docs/diseno.md`.
- Animaciones fluidas y discretas en todo (solo `transform` y `opacity`, 120-300 ms). Cada acción que cambie datos da respuesta visible con `mostrarToast`. Sin textos explicativos fijos bajo los títulos: la explicación va en el botón «?» (`AYUDAS` en `app.js`). Detalles en `docs/diseno.md`.
- Cada versión nueva: subir `CACHE` en `sw.js` y `APP_VERSION` en `app.js`. **Sin subir `CACHE` el iPhone no recibe la versión** (abre siempre de la copia guardada, desde la 0.12.4). Tras publicar, comprobar que la web sirve la versión nueva (ver `docs/actualizaciones.md`).
- Los datos guardados llevan versión (`dailysil.datos.v1`). Si cambia su forma, escribir una migración: nunca perder el historial del usuario.
- Un día cerrado no se puede modificar. Los días libres solo se declaran antes o el mismo día.
