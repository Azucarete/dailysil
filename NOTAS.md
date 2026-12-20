# Notas de sesión

## Hecho
- 2026-12-20: entrevista completada. Creados `ESPECIFICACION.md`, `CLAUDE.md`, `NOTAS.md` y `docs/` (diseno, actualizaciones, datos).
- 2026-12-20: paso 1 hecho (versión 0.1.0). Esqueleto instalable en `app/` (pantalla mínima, manifiesto, service worker copiado del modelo de Buschedule, iconos generados con `scripts/generar_iconos.py`). Probado en local: el service worker se activa y la caché `dailysil-v1` se crea.
- 2026-12-20: repositorio `Azucarete/dailysil` con README, CHANGELOG, licencia MIT y workflow de GitHub Pages.

- 2026-12-20: app instalada en el iPhone. Publicada la 0.1.1 como prueba de actualización automática.

- 2026-12-20: confirmado en el iPhone que la 0.1.1 llega sola. El usuario pidió un aviso con las novedades al actualizar.
- 2026-12-20: paso 2 hecho (versión 0.2.0): pestañas Hoy y Rutina, crear, editar y borrar tareas, aviso de novedades, recarga aplazada si hay formulario abierto. Probado en el navegador (validación, guardado, recarga, edición, borrado con doble pulsación).

- 2026-12-20: versión 0.2.1 tras comentarios del usuario: botón «?» con hoja de ayuda en lugar de textos bajo el título, avisos y resaltado al guardar o borrar, arrastrar para actualizar, animaciones suaves (regla para todo el proyecto, en `docs/diseno.md`) y nueva fila de tarea con letras de días y etiquetas. Probado en el navegador; el gesto táctil se simuló con eventos, falta probarlo con el dedo en el iPhone.

- 2026-12-20: versión 0.2.2: la mañana termina a las 14:00 y la tarde empieza a esa hora (provisional). Aclarado que las gráficas incluyen todas las tareas.

- 2026-12-20: versión 0.2.3: el fondo ya no se mueve con una hoja abierta (novedades o ayuda). Revisada la fila de una tarea importante y de solo trabajo, también con nombre largo: se ve bien, sin cambios.

- 2026-12-20: versión 0.2.4: botón «Novedades» en el pie; las hojas largas se abren arriba.

- 2026-12-20: versión 0.2.5: franjas desplegables en Rutina (recuerdan su estado), botón Novedades en la barra inferior con icono y texto, y hojas con título y botón de cierre fijos. Probado en el navegador.

- 2026-12-20: versión 0.2.6: sin barra de desplazamiento visible en las hojas.

- 2026-12-20: versión 0.2.7: Novedades es una pantalla propia; añadida la entrada de la 0.2.6 que faltaba (regla nueva: toda versión lleva entrada en `NOVEDADES`).

- 2026-12-20: versión 0.2.8: barra de título compacta con «?» pequeño al bajar. Probado en el navegador (aparece, desaparece, abre la ayuda, una sola barra por pantalla).

- 2026-12-20: versión 0.2.9: el usuario notó que la barra de título compacta no salía siempre. Causas: `IntersectionObserver` retrasado en iOS durante la inercia y condición de más (`top < 0`); y el arrastrar para actualizar exigía estar exactamente arriba al tocar. Corregido con detector de `scroll` y arrastre medido desde que se llega arriba. Probado con eventos simulados; falta confirmar con el dedo en el iPhone.

- 2026-12-20: versión 0.3.0, paso 3: pantalla Hoy con la cadena de tareas (ver `docs/hoy.md`). Decisiones del usuario: las tareas aparecen al llegar su franja, el día cierra a la 01:00 y la racha cuenta solo las importantes. Tarjeta negra para las importantes, progreso, «Deshacer», recarga automática por franja, datos `hechas` (migración sin cambio de versión). Corregido el halo recortado de la tarea recién guardada en Rutina. Probado en el navegador con horas simuladas (`window.__ahoraPrueba`); falta probar con el dedo en el iPhone.

- 2026-12-20: versión 0.3.1: orden de la rutina (paso 6 adelantado a petición del usuario): botón «Ordenar» en Rutina, flechas arriba y abajo dentro de cada franja, animación de deslizamiento, «Listo» con aviso «Orden guardado». Además, la barra de título pequeña de Hoy muestra la fecha. Probado en el navegador (orden guardado, reflejado en Hoy, flechas de extremos deshabilitadas, tocar fila no abre edición); falta probar con el dedo.

- 2026-12-20: versión 0.3.2: a petición del usuario (hay días en que desayuna sin lavarse los dientes o al revés), cada tarea de «Después» tiene un círculo con una marca para darla por hecha sin completar antes la actual, que sigue pendiente; con «Deshacer». No se puede en franjas futuras. Probado en el navegador; falta probar con el dedo.

- 2026-12-20: versión 0.4.0, paso 4: cierre de día a la 01:00 e historial (ver `docs/historial.md`). `cerrarDiasPasados` cierra los días terminados (al abrir, cada 15 s y al volver a la app); los días sin abrir la app quedan fallados. Nueva pestaña Historial con la lista y el detalle de cada día (solo lectura). Datos: `historial` y `cerradoHasta`, con migración sin cambio de versión. Probado con horas simuladas (migración, tres días sin abrir, límite exacto de la 01:00, idempotencia, cierre en vivo con la app abierta); falta probar con el dedo.

- 2026-12-20: versión 0.4.1: calendario del mes en Historial (a petición del usuario): días cumplidos en negro, fallados en rojo, sin tareas en suave, hoy con contorno; flechas de mes, resumen del mes y lista de ese mes debajo; tocar un día abre su detalle. Probado en el navegador (cambio de mes y de año, límites, historial vacío, tamaño táctil 49x48); falta probar con el dedo.

- 2026-12-20: versión 0.5.0, paso 5: días libres y vacaciones (ver `docs/libres.md`). Pantalla «Días libres» dentro de Rutina (botón «Hoy es día libre» y formulario Desde/Hasta; programados con «Quitar» en dos toques). Solo hoy o futuro. Un día libre no cuenta como fallo ni acierto y oculta las tareas «solo días de trabajo». Datos: `libres` y `libre` en cada día cerrado, con migración sin cambio de versión. Historial: etiqueta «Libre», calendario con contorno gris (también los programados). Probado en el navegador (migración, filtro, validaciones, unión de rangos, cierre en un día libre, poda, formulario, quitar); falta probar con el dedo.

- 2026-12-20: versión 0.5.1: el día de hoy solo se puede declarar libre hasta las 12:00 (con la rendija de medianoche cerrada) y leyenda del calendario (Cumplido, Fallado, Libre, Sin tareas). Probado a 06:00, 11:59, 12:00, 20:00, 00:30 y 01:30. Aclarado que un fin de semana sin tareas es «sin tareas», no «libre».

- 2026-12-20: versión 0.5.2: iconos grises de franja (sol, sol bajo, luna) en Rutina y en la tarjeta de Hoy, sin color nuevo; el icono de día libre pasa a sombrilla; la tarea de una franja anterior lleva la etiqueta «Atrasada» en vez de «· pendiente» (apretaba la cabecera). Probado a 375 px con y sin «Importante».

- 2026-12-20: versión 0.6.0: los días libres pasan a ser de dos tipos a petición del usuario («Sin trabajo» cuenta; «Libre de tareas» es neutro y sin rutina; ver `docs/libres.md`). La 0.5.x los trataba como uno solo y neutro, lo que no era lo que el usuario quería. Datos: `tipo` en cada rango (los anteriores pasan a «sin trabajo») y `sinTrabajo` en el día cerrado. Probado en el navegador: migración, tareas por tipo, solape, unión de rangos, cierre (cumplido/fallado/libre), pantalla, Hoy y calendario con leyenda.
- 2026-12-20: versión 0.7.0 (paso 7): racha (solo importantes; los días libres de tareas y sin tareas ni suman ni rompen), pantalla Estadísticas dentro de Historial (racha actual y mejor, cumplimiento del año y por mes, tareas que más se fallan, cambio de año) y racha en Hoy. Todo se calcula del historial, sin cambiar el formato de datos. Probado con un historial simulado de 414 días contra un cálculo independiente, y con el día de hoy (suma al hacer las importantes, baja al deshacer, no se cuenta doble al cerrar). Ver `docs/estadisticas.md`.
- 2026-12-20: versión 0.8.0 (paso 8): pantalla Copia de seguridad en Rutina (guardar con el menú de compartir o descarga, restaurar con comprobación completa del archivo y tarjeta de confirmación, borrar historial con doble toque que conserva rutina y días libres). Probado en el navegador: ida y vuelta, 13 archivos defectuosos rechazados, restauración con el selector real, aviso de días sin cerrar y borrado. Falta probar en el iPhone el menú de compartir y el selector de archivos. Ver `docs/copia.md`.
- 2026-12-20 (publicación 0.9.0): el despliegue falló dos veces con «No artifacts named github-pages» (retraso de GitHub) y se resolvió con `gh workflow run pages.yml`; ver `docs/actualizaciones.md`.
- 2026-12-20: versión 0.9.0 (paso 9): icono definitivo (cadena de tres puntos; la unión del bloqueado comparte capa y opacidad con su aro), barra con Hoy, Rutina, Historial y **Más** (Días libres, Copia de seguridad y Novedades), dos botones rápidos de «hoy» en Días libres (uno por tipo), pliegue de franjas más fluido (misma curva, filas escalonadas), sin recuadro de pulsación del iPhone y repaso de incoherencias: «Libre de tareas» en el historial y el calendario, ayudas «?» al día, bloque «Empezar de cero» en la copia. Probado en el navegador. Falta ver en el iPhone el icono (hay que reinstalar) y la sensación del pliegue y de la pulsación. Ver `docs/diseno.md`.
- 2026-12-20: versión 0.9.1: la leyenda del calendario va en dos filas fijas (3 y 2). El usuario probó la 0.9.0 en el iPhone y dio el visto bueno.
- 2026-12-20: versión 0.10.0: las cinco ideas aprobadas (aviso de copia, resumen semanal, estadísticas por franja, pausar tareas, notas en días cerrados) y una revisión de seguridad y cumplimiento (ver `docs/seguridad.md`). Probado en el navegador: tarjeta del lunes, aviso y «Luego», pausa y reactivación, cierre sin la tarea pausada, notas (guardar, borrar, texto con HTML inerte), copia con ids `__proto__`, datos dañados, almacenamiento que falla, política de seguridad (script, imagen y estilo bloqueados), tamaños táctiles y contraste en todas las pantallas. Falta verlo en el iPhone, sobre todo el campo de la nota con el teclado abierto.
- 2026-12-20: versión 0.10.1: borrar una tarea o quitarle el día de hoy vale desde mañana (cierra el hueco de poder quitar lo no hecho el mismo día); wiki del repositorio desactivada. Probado: editar quitando hoy, borrar una tarea de hoy y una de otro día, cierre con la tarea conservada, limpieza al día siguiente, recarga y copia con los campos nuevos. Pendiente: pedir a la sesión de Buschedule su informe y traer a DailySil lo que tenga mejor.
- 2026-12-20: versión 0.10.2: la recarga por actualización espera mientras haya una ventana abierta o un campo en uso (idea de Buschedule 1.3.0; arregla que una nota a medias podía perderse). Probado con la ventana del día y una nota escrita: no recarga mientras está abierta y recarga al cerrarla. Buschedule 1.3.0 ya tiene novedades, arrastrar para actualizar y política de seguridad adaptada; sus notas para DailySil están en su carpeta compartida.
- 2026-12-20: versión 0.11.0: estadísticas rediseñadas (círculos, columnas por mes y por día de la semana, tarjetas), dato «Importantes hechas», motivos de fallo y motivo y nota en el resumen del lunes. Probado con un año inventado (a 375 y 320 px): gráficas, elegir y quitar un motivo, copia con un motivo inválido, resumen del lunes, tamaños táctiles y contraste en las pantallas nuevas. Falta verlo en el iPhone.
- 2026-12-20: versión 0.11.1: botón «Hecha» con texto en «Después» y botón «Deshacer» en cada tarea de «Hechas» (deshace cualquiera de hoy). Decidido con el usuario mantener Hoy como cadena y no añadir una vista de lista. Probado: marcar fuera de orden, deshacer una que no era la última, día completado con todas deshacibles, tamaños de 48 px. Falta verlo en el iPhone.
- 2026-12-20: versión 0.11.2: las tareas de franjas pasadas van a un apartado «Atrasadas» arriba y no bloquean la cadena; la actual es siempre la de la franja en curso. Probado a las 09:00, 15:00 y 21:00 con tareas sin hacer: marcar y deshacer una atrasada, la actual y «Después», tamaños de 48 px. Falta verlo en el iPhone.
- 2026-12-20: versión 0.11.3: título «Ahora» sobre la tarea actual y fuera el punto medio (·) en los textos de la app, por preferencia del usuario. Falta verlo en el iPhone.
- 2026-12-20: vídeo promocional de la app (55 s, vertical 1080x1920, con música). Graba la app real dentro de un marco de iPhone 17 Pro Max (pantalla de 440x956) con datos inventados. Está en `promo/DailySil-promo.mp4`; el guion y los scripts, en `promo/fuente/`. La carpeta `promo/` no se sube a GitHub (`.gitignore`). La música es CC0 (ver `promo/CREDITOS-MUSICA.txt`). Para rehacerlo: Node con `playwright-core` (`npm i playwright-core`) y un ffmpeg; se graba con `node grabar.js salida.mp4` (variable `FFMPEG` con la ruta de ffmpeg).
- 2026-12-20: versión animada del vídeo (46 s, 60 fps, música CC0 «Elevate» de Fupi) en `promo/DailySil-promo-animado.mp4`. Mezcla móviles con marco y pantallas grandes sin marco, con transiciones continuas. Se graba con reloj virtual para tener 60 fps exactos: `node grabar60.js salida.mp4 promo2.html` (usa `reloj.js`; variable `FFMPEG`), y después se mezcla la música con ffmpeg empezando en el segundo 49,66 de la pista. Pendiente de pulir más adelante (decisión del usuario).

## Pendiente
- **Uso real a partir de enero de 2027.** Lo que se hace ahora (diciembre de 2026) es de pruebas. Antes de empezar de verdad hay que borrar el historial de prueba (`historial`, `hechas` y `cerradoHasta`) sin tocar la rutina ni los días libres futuros, para que el calendario y las gráficas del año salgan limpios. Proponerle al usuario una forma sencilla de hacerlo (por ejemplo un botón de reinicio del historial con doble confirmación, o hacerlo junto con la copia de seguridad del paso 8).
- Probar en el iPhone, sin haberlo visto aún con el dedo: la 0.3.0 (cadena de tareas, «Deshacer», tarjeta negra de las importantes, halo de Rutina) y lo anterior (0.2.5 franjas desplegables y hojas; 0.2.9 gestos).
- Confirmar con el uso real la regla provisional de las tareas de una franja pasada: siguen pendientes y bloquean la cadena (ver `docs/hoy.md`).
- Probar en el iPhone la 0.4.0: que a la 01:00 el día se cierre y aparezca en Historial, y la lista de días.
- Probar en el iPhone la 0.6.0 y la 0.5.x: crear «Hoy es día libre» y un rango; que las tareas «solo trabajo» desaparezcan; el calendario con contorno gris; quitar un día libre.
- Paso 7 hecho (0.7.0). Queda como idea la comparación por franja en las estadísticas.
- Paso 8 hecho (0.8.0).
- **Antes de enero de 2027:** abrir Rutina, Copia de seguridad y pulsar «Borrar historial» (dos toques) para quitar los días de prueba. Conviene guardar antes una copia. Después empezar a usar la app de verdad.
- Paso 9 hecho (0.9.0). Con él termina el plan inicial. Descartado el atajo de iPhone de la mañana (decisión del usuario, 2026-12-20).
- **Antes de enero de 2027:** quitar la app de la pantalla de inicio y volver a añadirla para que salga el icono nuevo (puede borrar los datos; el usuario ya tiene claro que son de prueba). Después, Rutina > Más > Copia de seguridad > «Borrar historial» si hace falta, y empezar de verdad.

## Decisiones por tomar
Ver "Dudas abiertas" en `ESPECIFICACION.md`.
