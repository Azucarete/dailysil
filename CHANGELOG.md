# Changelog

Todos los cambios relevantes de este proyecto se documentan aquí.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado [SemVer](https://semver.org/lang/es/).

## [0.12.5] - 2026-12-21

### Añadido
- **Tarjeta al compartir el enlace de la app.** `index.html` lleva etiquetas Open Graph y de Twitter con una imagen de vista previa (`app/vista-previa.png`, 1280x640, la misma que usa el repositorio), para que WhatsApp, Telegram y similares enseñen el nombre y dos pantallas en vez de solo texto. La app no carga esa imagen, así que no se añade a la copia guardada ni cambia la política de seguridad de contenido.

## [0.12.4] - 2026-12-21

### Cambiado
- **La app abre desde la copia guardada.** El service worker pasa de «primero la red» a «copia primero»: los archivos se sirven al instante desde el móvil, sin depender de la señal. Así la apertura y la animación de inicio ya no varían con la cobertura (antes, a veces fluido y a veces con parpadeo). Las versiones nuevas se siguen descargando solas (al subir `CACHE`, el service worker nuevo baja todos los archivos de una vez) y la app se recarga una vez para estrenarlas; tras una actualización, la primera apertura enseña un momento la versión anterior.
- En el ordenador (localhost) se mantiene «primero la red» para poder probar cambios sin subir `CACHE`.

## [0.12.3] - 2026-12-21

### Corregido
- **Animación de inicio.** En una grabación de pantalla del iPhone se vio que primero salía un cuadrado vacío y después el icono, y que el nombre iba por detrás. Causa: el icono era una imagen que se descargaba aparte y la animación no la esperaba si tardaba, y el nombre tenía un retraso intencionado. Ahora el icono es un dibujo vectorial dentro de `index.html` (misma geometría que los iconos), no depende de ninguna descarga, y icono y nombre forman un solo bloque con una sola animación. La animación arranca tras el primer dibujo.

## [0.12.2] - 2026-12-21

### Añadido
- **Pantallas de arranque de iPhone** (`apple-touch-startup-image`) de un solo color, claras y oscuras, para todos los tamaños de iPhone desde el 5s hasta el 17 Pro Max y el Air (26 imágenes en `app/inicio/`, generadas con `scripts/generar_inicio.py`). Quitan el destello blanco al abrir la app con el modo oscuro. Hay que quitar la app de la pantalla de inicio y volver a añadirla para que el iPhone las recoja.

### Cambiado
- La tarjeta de la tarea importante en modo oscuro ya no lleva borde claro.

### Corregido
- La 0.12.1 no llegó a publicarse en la web (falló el despliegue de GitHub Pages por un retraso de GitHub); sus cambios llegan con esta versión.

## [0.12.1] - 2026-12-21

### Corregido
- **Animación de inicio.** El icono y el nombre arrancan a la vez, esperando a que el icono esté cargado (antes el nombre podía salir primero). Se añade `color-scheme` para reducir el destello blanco al abrir con el modo oscuro.

### Cambiado
- **Tarjeta de la tarea importante en modo oscuro.** Pasa de blanca a gris oscuro con etiqueta «Importante» y botón claro, para que no ocupe tanta pantalla. En modo claro no cambia. (El borde claro que llevaba esta versión se quitó en la 0.12.2.)

## [0.12.0] - 2026-12-21

### Añadido
- **Modo oscuro.** En Más, el bloque «Apariencia» permite elegir Auto (sigue al iPhone), Claro u Oscuro. El tema se aplica antes de dibujar la pantalla (`tema.js`), sin parpadeo, y cambia también el color de la barra del navegador. Contraste de 4,5:1 comprobado en todas las pantallas.
- **Animación de inicio.** Al abrir la app de cero aparece el icono y el nombre en el centro y después se muestra Hoy (unos 1,6 s). Sale una vez por sesión y no sale con «Reducir movimiento» activado.

### Cambiado
- Todos los colores de la hoja de estilos pasan a variables, con valores para claro y oscuro.

## [0.11.4] - 2026-12-21

### Cambiado
- **Tarjeta de la tarea actual más útil.** Unos puntos indican en qué tarea de la franja vas (relleno: hecha, grande: la de ahora, hueco: pendiente) y una línea muestra la siguiente tarea («Después: ...»). La tarjeta es algo más baja, con menos hueco vacío.

## [0.11.3] - 2026-12-20

### Cambiado
- **Título «Ahora»** sobre la tarea de la franja en curso, para separarla de «Atrasadas» y de «Después».
- **Sin punto medio.** El carácter «·» que separaba palabras en varios textos (resumen del lunes, Historial, calendario y Estadísticas) se cambia por comas y dos puntos.

## [0.11.2] - 2026-12-20

### Cambiado
- **Las tareas atrasadas ya no bloquean la cadena.** Cuando cambia la franja, lo que quedó sin hacer de la anterior pasa a un apartado «Atrasadas», arriba del todo, con su botón «Hecha». La tarea grande es siempre la de la franja en curso y «Después» sigue a esa tarea. Las atrasadas siguen contando para el día y para las importantes pendientes.
- La tarjeta grande ya no lleva la etiqueta «Atrasada».

## [0.11.1] - 2026-12-20

### Cambiado
- **El botón de marcar una tarea fuera de orden se ve ahora.** En «Después», el círculo con una marca pasa a ser un botón «Hecha» con texto. La etiqueta «Importante» de esas filas pasa debajo del nombre.
- **Deshacer cualquier tarea de hoy.** Cada tarea de «Hechas» lleva un botón «Deshacer» que la devuelve a pendiente, también si no fue la última en marcarse. Antes solo se podía deshacer la última, y solo con el aviso de los primeros segundos.

## [0.11.0] - 2026-12-20

### Añadido
- **Estadísticas rediseñadas.** Un círculo grande con el cumplimiento del año y tres datos al lado; gráfica de columnas por mes, con la más baja en rojo; tres círculos para mañana, tarde y noche; gráfica por día de la semana (nueva); y cada apartado en su propia tarjeta para que no se mezclen.
- **«Importantes hechas»:** el porcentaje de días en que estaban hechas todas las tareas importantes, junto a los días cumplidos y fallados. Complementa la cifra de días fallados, que cuenta como fallado cualquier día con una sola tarea sin hacer.
- **Motivos de fallo.** En un día fallado del Historial se puede elegir por qué (Cansancio, Enfermedad, Viaje, Trabajo, Imprevisto, Olvido o Desgana), además de la nota. Estadísticas añade «Por qué fallas» con los motivos del año. No cambian lo hecho ni lo fallado.
- **El resumen de los lunes** muestra el motivo y la nota de los días de la semana pasada.

### Seguridad
- Los motivos se validan contra la lista fija al cargar y al importar una copia; cualquier otro valor se descarta.

## [0.10.2] - 2026-12-20

### Corregido
- **Una actualización ya no puede cortar una nota a medias.** Si llegaba una versión nueva mientras escribías en la ventana de un día del Historial, la app podía recargarse y perderse el texto, porque solo se vigilaban los formularios de pantalla completa. Ahora la recarga espera mientras haya una ventana abierta o un campo de texto en uso, y se hace sola al terminar: al cerrar la ventana, salir del campo, cambiar de pantalla o volver a la app. También se usa esa misma comprobación para el arrastre de actualizar y para el cierre automático de las 01:00.

### Otros
- Mejora traída de Buschedule 1.3.0, que ya la tenía. El resto de ideas que ofrecía se descartaron por no aplicar a DailySil (los datos propios ya se depuran al cargar y el arrastre no tiene datos remotos que comparar).

## [0.10.1] - 2026-12-20

### Corregido
- **Borrar una tarea, o quitarle el día de hoy, ya no permite trampear el día.** Antes, a las 23:30 se podía borrar una tarea sin hacer y el día se cerraba como cumplido. Ahora el cambio vale desde mañana: la tarea deja de verse en Rutina, pero hoy sigue contando hasta el cierre. Lo mismo ocurre al quitarle el día de hoy o al activar «solo días de trabajo» en un día sin trabajo. Los cambios que no quitan la tarea de hoy (el nombre, la franja, la importancia) siguen siendo inmediatos.
- El aviso al guardar o borrar lo explica («Se elimina desde mañana», «Guardado. Hoy sigue contando»).
- Las copias de seguridad y la limpieza de datos al cargar conservan los dos campos nuevos (`eliminadaDesde`, `conservaHoy`).

### Otros
- Desactivada la wiki del repositorio, que estaba sin uso.

## [0.10.0] - 2026-12-20

### Añadido
- **Aviso de copia de seguridad** en Hoy: pasado un mes sin copia (o con una semana de historial y ninguna copia) aparece una fila discreta que lleva a «Copia de seguridad». «Luego» la aplaza siete días.
- **Resumen de la semana** los lunes en Hoy: siete círculos con el estado de cada día, los días cumplidos y la tarea que más falló. «Entendido» la oculta hasta el lunes siguiente.
- **Estadísticas por franja del día**: cumplimiento de mañana, tarde y noche, cuando hay datos de al menos dos franjas.
- **Pausar tareas**: en la ficha de una tarea, el interruptor «Pausar tarea» la quita de Hoy desde mañana sin perder su historial; se reactiva con el mismo interruptor. Etiquetas «Pausada» y «Pausa desde mañana» en Rutina, y mensaje propio en Hoy si todas están pausadas.
- **Notas en días cerrados**: hasta 200 caracteres por día, desde el detalle del día. No cambian lo hecho ni lo fallado; la lista indica «con nota».
- Aviso en rojo para fallos reales (no se pudo guardar, algo ha fallado).
- Documento `docs/seguridad.md` con el modelo de seguridad, los límites conocidos y cómo repetir la revisión.

### Seguridad
- **Política de seguridad de contenido** en `index.html`: solo se ejecuta y se carga código, estilos e imágenes propios; no se permiten conexiones a otros sitios, formularios ni cambios de base de direcciones. Cabecera `referrer` sin envío.
- **Corregida una contaminación de prototipos** en las estadísticas: una copia de seguridad manipulada con un id de tarea como `__proto__` podía escribir propiedades en `Object.prototype`. Ahora se usan `Map` y objetos sin prototipo. Solo se podía provocar importando un archivo hecho a propósito.
- Los datos del móvil se **depuran al cargar** (`depurarDatos`): lo que no tiene la forma esperada se descarta, tras guardar una copia en bruto, en vez de dejar la app en blanco.
- Todo acceso a `localStorage` es a prueba de fallos y se avisa si no se puede guardar. Los fallos inesperados se muestran en vez de dejar la pantalla sin respuesta.
- El service worker solo guarda en caché respuestas propias y correctas.
- La validación de copias comprueba los campos nuevos (`pausadaDesde`, `nota`).

### Corregido
- Los botones de los días de la semana del formulario de tarea medían 43 px de ancho (el mínimo del proyecto es 48). Ahora miden 48 px y el círculo sigue siendo redondo.

## [0.9.1] - 2026-12-20

### Cambiado
- La leyenda del calendario del Historial va en dos filas fijas: Cumplido, Fallado y Libre de tareas arriba; Sin tareas y Sin trabajo (programado) abajo. Antes se partía sola y el reparto cambiaba según el ancho de cada móvil.

## [0.9.0] - 2026-12-20

### Añadido
- **Botón «Más»** en la barra inferior (Hoy, Rutina, Historial y Más). Reúne Días libres, Copia de seguridad y Novedades; Rutina queda solo con las tareas. Las pantallas que cuelgan de «Más» llevan su enlace de vuelta.
- **Icono definitivo**: la cadena de tareas (el punto hecho, el que toca y el bloqueado). Se genera con `scripts/generar_iconos.py`. En el iPhone hay que quitar la app de la pantalla de inicio y volver a añadirla para verlo.
- **Dos botones rápidos para hoy** en Días libres, uno por tipo («Hoy: sin trabajo» y «Hoy: libre de tareas»), y un bloque «Varios días» con el selector de tipo y el formulario Desde/Hasta. Los botones se apagan según cómo esté hoy y, pasadas las 12:00, sale una sola nota.

### Cambiado
- Las franjas de Rutina se pliegan con una animación más fluida: una sola curva para la altura, el fundido y el deslizamiento, con las filas entrando una tras otra.
- Los títulos de franja tienen esquinas redondeadas y un fondo suave al pulsarlos.
- Se desactiva el recuadro gris de pulsación del iPhone, que se veía como un bloque oscuro.
- Los nombres son coherentes en toda la app: «Libre de tareas» en la lista del Historial y en el resumen del calendario (antes «Libre»).
- Las ayudas «?» están al día: la de Hoy explica la racha, la de Historial la fila de Estadísticas, la de Rutina remite a «Más» y la de Días libres explica los dos botones. Nueva ayuda para «Más».
- En la copia de seguridad, el bloque del historial se llama «Empezar de cero», para no confundirlo con la pestaña.
- Retirado de la especificación el atajo de iPhone para abrir la app por la mañana.

## [0.8.0] - 2026-12-20

### Añadido
- **Copia de seguridad** (pantalla propia, desde una fila nueva en Rutina). Guarda un archivo `dailysil-copia-AAAA-MM-DD.json` con la rutina, el historial y los días libres. En el iPhone abre el menú de compartir («Guardar en Archivos»); si no está disponible, descarga el archivo. La pantalla y la fila de Rutina muestran la fecha de la última copia.
- **Restaurar copia.** Se elige un archivo, la app lo comprueba entero y enseña lo que contiene (tareas, días de historial y fecha) antes de reemplazar nada. Una copia defectuosa se rechaza completa, con un mensaje. Los días entre la copia y hoy se cierran como no hechos, igual que cuando no se abre la app, y la tarjeta avisa de cuántos son.
- **Borrar historial**, con doble toque: elimina los días cerrados y las marcas de hoy, y conserva la rutina y los días libres por venir. Pensado para empezar de cero tras las pruebas.
- Antes de restaurar o borrar, la app guarda aparte lo que había, por si hay que recuperarlo.
- Botón «?» con la explicación de la pantalla.

## [0.7.0] - 2026-12-20

### Añadido
- **Racha de días seguidos.** Un día suma si se completan todas las tareas importantes, aunque falle alguna normal. Falta una importante: la racha vuelve a cero. Los días libres de tareas, los días sin tareas y los que no tienen ninguna importante ni suman ni rompen. Los días sin trabajo cuentan como cualquier otro.
- **Pantalla Estadísticas** (dentro de Historial, con una fila de acceso que resume la racha): racha actual y mejor racha, cumplimiento del año, cumplimiento por mes con barras y las cinco tareas que más se fallan. Las cifras incluyen todas las tareas, importantes y normales.
- Cambio de año con flechas, con una animación suave, y mensaje cuando un año no tiene datos.
- La racha actual aparece en Hoy cuando es de un día o más. El día de hoy suma en cuanto se hacen sus importantes y se resta si se pulsa «Deshacer».
- Botón «?» con la explicación de las estadísticas.
- Todo se calcula del historial existente: no cambia el formato de los datos.

## [0.6.0] - 2026-12-20

### Cambiado
- **Los días libres son ahora de dos tipos**, a petición del usuario (hasta ahora todos eran neutros):
  - **Sin trabajo** (vacaciones, días sin trabajar): desaparecen las tareas «Solo días de trabajo» y el resto de la rutina cuenta como cualquier día, para acierto o fallo.
  - **Libre de tareas** (un día para uno mismo): no aparece ninguna tarea y el día no cuenta como fallo ni como acierto.
- Si un día es de los dos tipos, gana «Libre de tareas».
- Los días libres ya programados pasan a ser «Sin trabajo». Los días ya cerrados como libres siguen siendo neutros.
- La pantalla «Días libres» tiene un selector de tipo, con el botón de hoy que cambia según el tipo.
- Hoy: banda «Día sin trabajo» (con la cadena normal) o tarjeta «Día libre de tareas».
- Calendario: contorno continuo para los libres de tareas y discontinuo para los días sin trabajo programados. La leyenda lo explica en dos líneas.
- El detalle de un día ya cerrado indica si fue un día sin trabajo.
- Los datos guardan el `tipo` de cada rango y `sinTrabajo` en el día cerrado, con migración sin cambio de versión de formato.

## [0.5.2] - 2026-12-20

### Añadido
- Iconos pequeños y grises para cada franja del día: sol (mañana), sol bajo (tarde) y luna (noche), en los títulos de franja de Rutina y en la tarjeta de Hoy. No se añade ningún color nuevo.
- Etiqueta «Atrasada» en la tarjeta de Hoy cuando la tarea es de una franja anterior.

### Cambiado
- El icono de los días libres pasa a ser una sombrilla, para no confundirlo con el sol de la mañana.
- La cabecera de la tarjeta de Hoy ya no escribe «Mañana · pendiente» como un solo texto, que la apretaba y se salía de la tarjeta.

## [0.5.1] - 2026-12-20

### Cambiado
- El día de hoy solo se puede declarar libre hasta las 12:00. Pasada esa hora, el botón «Hoy es día libre» se desactiva y el formulario empieza en mañana. Entre las 00:00 y la 01:00, que todavía cuentan como el día anterior, tampoco se puede.

### Añadido
- Leyenda bajo el calendario del Historial con el significado de cada color: cumplido, fallado, libre y sin tareas.

## [0.5.0] - 2026-12-20

### Añadido
- **Días libres y vacaciones.** Nueva pantalla «Días libres», dentro de Rutina, con un botón «Hoy es día libre» y un formulario Desde/Hasta para vacaciones. Solo se pueden declarar el día de hoy o días futuros, nunca días pasados.
- Un día libre **no cuenta como fallo ni como acierto**. Las tareas marcadas «Solo días de trabajo» no aparecen ese día; el resto siguen disponibles.
- Los días libres programados se pueden quitar (con una segunda pulsación de confirmación). Los rangos que se tocan se unen solos.
- **Hoy**: banda «Día libre» cuando el día de hoy lo es.
- **Historial**: etiqueta «Libre», contorno gris en el calendario (también en los días programados que aún no han llegado), resumen del mes con los días libres y detalle del día con las tareas no hechas en gris en vez de en rojo.
- Los datos guardan `libres` y la marca `libre` de cada día cerrado; los datos de versiones anteriores se leen sin cambios.
- Documentación nueva en `docs/libres.md`.

## [0.4.1] - 2026-12-20

### Añadido
- **Calendario del mes en Historial**, para ver de un vistazo cómo se lleva el mes: días cumplidos en negro, fallados en rojo, días sin tareas en gris suave y hoy con contorno. La semana empieza en lunes.
- Flechas para cambiar de mes (con una animación suave y los límites en el primer mes con datos y el mes actual) y un resumen del mes, como «12 cumplidos · 6 fallados».
- Al tocar un día del calendario se abre su detalle, igual que desde la lista. La lista de debajo muestra solo los días del mes que se ve.
- Cada día del calendario mide 49×48 px, para pulsarlo cómodamente.

### Cambiado
- El Historial se organiza por meses: el calendario arriba y los días de ese mes debajo.

## [0.4.0] - 2026-12-20

### Añadido
- **Cierre de día a la 01:00.** Lo hecho queda guardado en el historial y el día ya no se puede cambiar. Se cierra solo con la app abierta y, si estaba cerrada, al abrirla.
- **Pestaña Historial** con todos los días cerrados, del más reciente al más antiguo, con su estado (Cumplido, Fallado en rojo o Sin tareas) y cuántas tareas e importantes se hicieron. Al tocar un día se ven sus tareas, las hechas y las que faltaron.
- **Días sin abrir la app:** al abrirla de nuevo, esos días se cierran con todas sus tareas sin hacer.
- Aviso breve al cerrar un día («Día cerrado: quedó incompleto»).
- Los datos guardan `historial` y `cerradoHasta`; los datos de versiones anteriores se leen sin cambios.
- Documentación nueva en `docs/historial.md`.

### Cambiado
- La barra inferior tiene ahora cuatro pestañas: Hoy, Rutina, Historial y Novedades.
- Las etiquetas («Importante», «Sin tareas»...) ya no se parten en dos líneas.

## [0.3.2] - 2026-12-20

### Añadido
- **Marcar como hecha una tarea de «Después» sin completar antes la actual.** Cada fila bloqueada lleva un círculo con una marca. Sirve para los días en que el orden real no es el de la lista, por ejemplo lavarse los dientes sin haber desayunado. La tarea actual sigue pendiente, «Deshacer» también funciona con estas marcas y no se puede hacer con tareas de franjas que aún no han llegado.

### Cambiado
- La tarjeta de la tarea actual solo se anima al entrar cuando la tarea actual cambia de verdad; marcar una de «Después» ya no la vuelve a animar.

## [0.3.1] - 2026-12-20

### Añadido
- **Cambiar el orden de la rutina.** En Rutina, el botón «Ordenar» muestra en cada tarea unas flechas para subirla o bajarla dentro de su franja. Las filas se deslizan con una animación suave, la primera no puede subir ni la última bajar, y al pulsar «Listo» avisa de que el orden se ha guardado. Mientras se ordena, tocar una fila no abre la edición.
- Ese orden es el que se ve en la pantalla Hoy. Para pasar una tarea a otra franja se sigue editando.
- En Hoy, la barra pequeña que aparece al bajar muestra también la fecha junto al título.

## [0.3.0] - 2026-12-20

### Añadido
- **Pantalla «Hoy» con la cadena de tareas.** Muestra la tarea que toca, en grande, con el botón «Hecho»; las siguientes quedan bloqueadas hasta completar la actual. Las tareas importantes se ven en una tarjeta negra con su etiqueta.
- Solo se ven las tareas de la franja actual y de las anteriores; las de la tarde y la noche aparecen cuando llega su hora. Una tarea pendiente de una franja anterior sigue bloqueando la cadena y se marca como «pendiente».
- **Progreso del día:** «2 de 5 tareas» con una barra animada y el número de tareas importantes pendientes.
- **Deshacer:** tras marcar una tarea, el aviso ofrece «Deshacer» durante unos segundos (solo la última tarea y solo con el día abierto).
- **Día de 01:00 a 01:00:** entre las 00:00 y la 01:00 todavía cuenta como el día anterior. De 01:00 a 06:00 no toca nada.
- La pantalla se recarga sola al cambiar de franja o de día, sin abrir ventanas por encima ni interrumpir un formulario.
- Mensajes para cada situación sin tarea: rutina vacía, día sin tareas, aún no toca nada, todo hecho por ahora y día completado.
- Los datos guardan las tareas hechas de cada día (`hechas`). Los datos de versiones anteriores se leen sin cambios.
- Documentación nueva en `docs/hoy.md`.

### Corregido
- El halo que rodea una tarea recién guardada en Rutina se cortaba por los bordes, recortado por el contenedor plegable de la franja.

### Decisiones
- El día se cierra a la 01:00 y la racha contará solo las tareas importantes (las gráficas incluirán todas).

## [0.2.9] - 2026-12-20

### Corregido
- La **barra de título compacta** no aparecía siempre: dependía de un detector del navegador que el iPhone retrasa mientras la pantalla sigue deslizándose por inercia, y la condición exigía que el título subiera de más. Ahora escucha el desplazamiento directamente y aparece cuando el título ha subido más de la mitad. El umbral depende del margen superior real de la pantalla.
- **Arrastrar para actualizar** solo se activaba si la pantalla estaba exactamente arriba en el instante de tocar. Ahora el arrastre se mide desde que el dedo está sobre la pantalla ya arriba, también si se llega arriba deslizando con el dedo puesto. Pide un arrastre más corto (unos 96 px) y se cancela bien si el sistema interrumpe el gesto.

## [0.2.8] - 2026-12-20

### Añadido
- **Barra de título compacta**: al bajar por cualquier pantalla, cuando el título grande sale de la vista, aparece arriba una barra fina y desenfocada con el título pequeño y un botón «?» pequeño. Al volver arriba desaparece. Mientras está oculta no se puede tocar.

## [0.2.7] - 2026-12-20

### Cambiado
- **Novedades** pasa de ser una ventana a una **pantalla propia** de la barra inferior (`#/novedades`), con una tarjeta por versión y su botón «?». La ventana de aviso que aparece tras actualizar se mantiene.

### Corregido
- La 0.2.6 no tenía entrada en la lista de novedades y por eso no mostró aviso; se añade con esta versión. A partir de ahora toda versión lleva su entrada.

## [0.2.6] - 2026-12-20

### Corregido
- Las hojas (ayuda y novedades) ya no muestran barra de desplazamiento; el texto se sigue desplazando con el dedo.

## [0.2.5] - 2026-12-20

### Añadido
- En Rutina, las franjas (Mañana, Tarde y Noche) se **pliegan y despliegan** tocando su título, con animación suave. Muestran cuántas tareas tienen, la app recuerda cómo se dejaron y una franja plegada se abre sola si se guarda en ella una tarea.

### Cambiado
- El botón **Novedades** pasa del pie a la barra inferior, junto a Hoy y Rutina, con icono y texto como las demás pestañas y el mismo ancho.
- En las hojas (ayuda y novedades), el título y el botón «Cerrar» quedan fijos y solo se desplaza el texto.

## [0.2.4] - 2026-12-20

### Añadido
- Botón **Novedades** en el pie de las pantallas Hoy y Rutina: abre la hoja con el historial de cambios, de la versión más reciente a la más antigua.

### Corregido
- Las hojas largas se abrían ya desplazadas hasta el botón del final; ahora empiezan arriba.

## [0.2.3] - 2026-12-20

### Corregido
- Con una hoja abierta (novedades o ayuda), la pantalla de detrás ya no se desplaza ni rebota; al cerrar, vuelve a la misma posición.
- Si el aviso de novedades recoge varias versiones, ya no repite el número de versión en el encabezado.

## [0.2.2] - 2026-12-20

### Cambiado
- La franja de mañana pasa a ir de 6:00 a 14:00 y la de tarde de 14:00 a 20:00 (provisional, según la hora de salida del trabajo).
- Aclarado en la documentación que las gráficas incluirán todas las tareas, importantes y normales; la duda abierta afecta solo a la racha.

## [0.2.1] - 2026-12-20

### Añadido
- Botón **«?»** en cada pantalla que abre una hoja con la explicación, en lugar de textos fijos bajo el título.
- **Avisos breves** al añadir, guardar o eliminar una tarea (con una marca que se dibuja), y resaltado de la tarea guardada.
- **Arrastrar hacia abajo para actualizar**: vuelve a leer los datos y busca una versión nueva. No actúa con un formulario o una hoja abiertos.
- Animaciones suaves al cambiar de pantalla, al abrir y cerrar hojas y al pulsar botones. Se reducen al mínimo si el dispositivo tiene activado «reducir movimiento».

### Cambiado
- La lista de la rutina muestra los días como una fila de letras (L M X J V S D, con los activos rellenos) y «Solo trabajo» como etiqueta discreta, en lugar de una línea de texto.
- Se eliminan los textos explicativos bajo los títulos de Hoy y Rutina (pasan a la ayuda).
- El aviso de novedades usa la misma hoja que la ayuda.

## [0.2.0] - 2026-12-20

### Añadido
- Pestaña **Rutina**: lista de tareas agrupadas por franja (mañana, tarde y noche) y formulario para crear, editar y borrar tareas.
- Cada tarea tiene nombre, franja, días de la semana, importancia (normal o importante) y la opción «solo días de trabajo».
- Barra de navegación inferior con las pestañas **Hoy** y **Rutina**. La pestaña Hoy es provisional: cuenta las tareas del día.
- **Aviso de novedades**: tras actualizarse, la app muestra una ventana con los cambios de la versión.
- Los datos se guardan en el dispositivo y sobreviven a las actualizaciones. Si estuvieran dañados, se conserva una copia antes de empezar de cero.

### Cambiado
- Si llega una actualización mientras hay un formulario abierto, la recarga se aplaza hasta salir de él para no perder lo escrito.

## [0.1.1] - 2026-12-20

### Cambiado
- Versión de prueba para comprobar que la actualización automática llega al iPhone sin reinstalar. Sin cambios visibles salvo el número de versión.

## [0.1.0] - 2026-12-20

### Añadido
- Esqueleto de la aplicación instalable (PWA): pantalla inicial, manifiesto, iconos y service worker.
- Sistema de actualización automática: la app busca versión nueva al abrirse y se recarga sola.
- Publicación automática en GitHub Pages.
- Documentación inicial: especificación, notas de trabajo y guías de diseño, datos y actualizaciones.
