# Seguridad

DailySil es una web estática que guarda todo en el móvil. No tiene servidor, cuentas, analítica ni peticiones a terceros, así que casi toda la superficie de ataque se reduce a tres cosas: lo que se carga en la página, los datos que se leen (del almacenamiento del móvil o de un archivo de copia) y el repositorio público. Revisado a fondo en la 0.10.0 (2026-12-20).

## Qué se protege y cómo

**1. Lo que se ejecuta y se carga (política de seguridad de contenido).** `index.html` declara una política (`Content-Security-Policy`, en una etiqueta `meta`, porque GitHub Pages no permite cabeceras propias): solo se ejecuta JavaScript del propio sitio (`script-src 'self'`), solo hay estilos del propio sitio (`style-src 'self'`), solo imágenes propias, y no se permite conectarse a ningún otro sitio (`connect-src 'self'`), ni cambiar la base de las direcciones (`base-uri 'none'`), ni enviar formularios (`form-action 'none'`). Se comprobó en el navegador: un script en línea, una imagen externa y un estilo en línea quedan bloqueados y registran la violación. Consecuencias para quien programe:
- Nada de `<script>` ni `<style>` dentro de `index.html`, nada de atributos `style="..."` ni `onclick="..."` en el marcado, y nada de `eval` ni `new Function`. Los estilos dinámicos se ponen con `elemento.style.propiedad = ...`, que sí está permitido.
- Si algún día se carga algo de otro sitio (una fuente, una librería), hay que ampliar la política a propósito. No se debe aflojar con `unsafe-inline`.
- `<meta name="referrer" content="no-referrer">`: la app no revela desde dónde se abre.

**2. Texto que no es del código.** Todo texto que no sea fijo (nombres de tareas, fechas, notas, nombres de archivo) se inserta con `textContent` o como valor de un campo, nunca como marcado. La única excepción es el SVG fijo de `icono()`, que solo recibe nombres escritos en el código. Se comprobó con una nota que contiene `<img onerror=...>`: se muestra como texto y no se ejecuta.

**3. Datos que se leen.**
- Un archivo de copia se valida entero antes de usarse (`validarCopia`): tamaño máximo de 5 MB, tipos y longitudes de cada campo, fechas con formato exacto, ids únicos, y se reconstruye cada dato con la forma esperada en vez de aceptar el objeto tal cual. Si algo no cuadra, no se importa nada.
- Los motivos de fallo solo se aceptan si están en la lista `MOTIVOS` (en la copia y al cargar); cualquier otro texto se descarta.
- Los datos del propio móvil también se depuran al cargar (`depurarDatos`): lo que no tiene la forma esperada se descarta y antes se guarda una copia en bruto en `dailysil.datos.v1.corrupto`. Así un dato roto no deja la app en blanco.
- Los textos que actúan como clave de un objeto (el id de una tarea) pueden ser cualquier cosa, incluidos `__proto__` o `constructor`. Hasta la 0.9.1 las estadísticas los usaban como clave de un objeto normal, y una copia manipulada con ese id podía escribir propiedades en `Object.prototype` (contaminación de prototipos; solo se podía provocar importando un archivo hecho a propósito). Desde la 0.10.0 se usan `Map` y objetos sin prototipo (`Object.create(null)`). Regla: nunca usar un `{}` normal con claves que vengan de los datos.

**4. Almacenamiento.** `localStorage` puede fallar (lleno o bloqueado). Todas las lecturas y escrituras pasan por `leerLocal` y `escribirLocal`, que nunca lanzan error (única excepción, desde la 0.12.0: `tema.js`, que se carga antes que `app.js` para evitar el parpadeo del tema; solo lee `dailysil.tema` dentro de `try/catch` y lo valida contra tres valores, y la escritura sigue en `app.js`), y si no se puede guardar un dato de la rutina o del historial aparece un aviso en rojo. Los fallos inesperados del código también se avisan (sin detalles técnicos). Los datos del móvil no están cifrados: quien tenga el móvil desbloqueado puede abrir la app, igual que cualquier otra.

**5. Service worker.** Solo gestiona peticiones GET al mismo origen y solo guarda en la caché respuestas propias y correctas (`res.ok` y `res.type === 'basic'`). Desde la 0.12.4 sirve primero la copia guardada (la app abre al instante) y solo pide a la red lo que no esté guardado; las versiones nuevas llegan por el propio service worker (ver `docs/actualizaciones.md`). En el ordenador (localhost) pide primero a la red, con un límite de 4 s, para poder desarrollar.

**6. Repositorio y publicación.**
- Público a propósito (la web se publica con GitHub Pages). No contiene datos personales, claves ni tokens (comprobado: `git grep` sin resultados). Los commits usan la dirección anónima de GitHub (`...@users.noreply.github.com`), no un correo real.
- La detección de secretos de GitHub (`secret_scanning`) y la protección al hacer push están activadas.
- El flujo de publicación (`.github/workflows/pages.yml`) pide los permisos mínimos (`contents: read`, `pages: write`, `id-token: write`) y solo se lanza al cambiar `app/`.
- Los datos de la persona nunca se suben: viven solo en el móvil, y las copias de seguridad las guarda ella donde elija.

## Límites conocidos (decididos)
- **La hora del móvil manda.** Cambiarla permite engañar a la app (cerrar un día antes, declarar un día libre después). No hay servidor que lo impida; es una limitación aceptada.
- **Quitar una tarea de hoy no sirve** (0.10.1): pausar, borrar o quitarle el día de hoy solo vale desde mañana (`pausadaDesde`, `eliminadaDesde` y `conservaHoy`; ver `docs/datos.md`). Queda un hueco menor: bajar una tarea de «importante» a «normal» el mismo día cambia cómo cuenta esa noche en la racha.
- **Un día cerrado no se puede cambiar**, salvo añadir una nota, que no altera lo hecho ni lo fallado.
- **Acciones de GitHub fijadas por etiqueta** (`@v4`), no por huella. Es lo habitual; fijarlas por huella sería más estricto pero obliga a actualizarlas a mano.
- **No se puede poner `frame-ancestors`** (que impide que otra web incruste la app) porque solo funciona como cabecera, y GitHub Pages no las deja configurar. Con una app personal sin sesión ni acciones sensibles, el riesgo es bajo.
- La wiki del repositorio está desactivada (desde la 0.10.1): la documentación vive en `README.md` y `docs/`.

## Cómo repetir la revisión
1. `git grep -nE "innerHTML|insertAdjacentHTML|outerHTML|eval\(|new Function|document.write" app/`: solo debe salir el `innerHTML` de `icono()`.
2. `git grep -nIiE "api[_-]?key|secret|token|password|ghp_|github_pat"`: sin resultados fuera de la documentación (salvo `id-token: write`, un permiso del flujo de publicación, no una clave).
3. `git log --format='%ae' | sort -u`: solo la dirección `noreply` de GitHub.
4. En el navegador, con la página abierta: crear un `<script>` o una imagen externa desde la consola debe quedar bloqueado y aparecer en el registro de errores.
5. Importar una copia con ids `__proto__` y `constructor` y comprobar que `Object.keys(Object.prototype)` sigue vacío.
6. Sustituir `Storage.prototype.setItem` por una función que lance error y comprobar que sale el aviso rojo.
7. Pasar por cada pantalla midiendo que todo lo pulsable mide 48 px o más y que el texto tiene un contraste de 4,5:1 o más.
