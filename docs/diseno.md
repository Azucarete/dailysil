# Diseño

Referencia: `E:\Documentos\013 CLAUDE\DESIGNS MD\refero-styles\bevel-c0717d1a.md` (Bevel, app de salud). Leer ese archivo para los valores completos de formas y sombras.

## Idea
Diario blanco y limpio, mucho aire, texto grande y oscuro, superficies azul pálido y los colores solo en pequeños indicadores (anillos de progreso, estados). Nada de adornos.

## Colores principales
| Nombre | Valor | Uso |
|--------|-------|-----|
| Papel | `#ffffff` | Fondo |
| Tinta | `#222326` | Titulares y texto principal |
| Carbón | `#1f2025` | Botones rellenos y bloques oscuros |
| Tarjeta nube | `#ebf0f8` | Superficies de tarjetas |
| Gris cuerpo | `#747679` | Texto secundario (comprobar contraste: si no llega a 4,5:1, oscurecer) |
| Verde | `#31ce01` | Completado |
| Azul métrica | `#415eee` | Progreso |
| Coral | `#ffab94` | Aviso suave |
Rojo para días fallados y tareas importantes pendientes: por definir, debe contrastar bien con blanco.

## Tipografía
Fuente del sistema (`-apple-system`, SF Pro en el iPhone). Titulares en peso 600 con interletrado ligeramente negativo; cuerpo en 400; botones en 500.

## Movimiento (regla de todo el proyecto)
- Toda transición debe ser fluida y discreta: entre 120 y 300 ms, curva de salida suave, y solo se animan `transform` y `opacity` (no tamaños ni posiciones) para que vaya a 60 fps en el iPhone.
- Nada recargado: una animación por acción y con un propósito (confirmar, orientar o dar sensación de tacto).
- Cambio de pantalla: aparece con un ligero desplazamiento y fundido. Hojas: suben desde abajo y bajan al cerrar. Botones: se reducen un poco al pulsarlos.
- Toda acción del usuario que cambie datos (guardar, borrar, completar) da respuesta visible: aviso breve (`mostrarToast`) y, si procede, resaltado del elemento afectado.
- Se respeta `prefers-reduced-motion`: las animaciones se reducen al mínimo.
- Mientras hay una hoja abierta, el fondo no se mueve (clase `bloqueado` en `body`, gestionada por `abrirHoja`) y no se puede arrastrar para actualizar. Cualquier ventana nueva debe usar `abrirHoja`, no su propia versión.

## Ayuda y explicaciones
- Las pantallas no llevan textos explicativos fijos bajo el título. Cada pantalla tiene un botón circular «?» (a la derecha del título) que abre una hoja con la explicación (`abrirHoja`, textos en `AYUDAS`). Texto sencillo, en español.
- Las pantallas nuevas añaden su entrada en `AYUDAS`.

## Hojas, barra y secciones plegables
- Hojas (`abrirHoja`): el título y el botón principal («Cerrar» o «Entendido») quedan fijos y solo se desplaza el cuerpo (`.dialogo-cuerpo`). El usuario nunca debe tener que desplazarse para encontrar el botón. Las zonas con desplazamiento no muestran barra visible (`scrollbar-width: none`).
- Barra inferior (desde 0.9.0): **Hoy, Rutina, Historial y Más**, siempre con icono y texto y el mismo ancho (86 px cada una). «Más» (icono de tres puntos) es una lista con lo que no se usa cada día: Días libres, Copia de seguridad y Novedades, que cuelgan de ella (la pestaña Más sigue marcada y su enlace de vuelta es «Más»). Rutina queda solo con las tareas. Si se añade una pantalla nueva, decidir si es de uso diario (pestaña) o no (fila de Más); mantener el patrón icono + texto.
- Secciones plegables (franjas de Rutina): título con flecha y contador de elementos; animación de altura con filas de rejilla (`grid-template-rows` de `1fr` a `0fr`), única excepción a «solo `transform` y `opacity`» por ser la forma fluida de animar una altura variable. Desde 0.9.0 todo va con la misma curva (`cubic-bezier(.32, .72, 0, 1)`, 380 ms): la altura, el fundido y un pequeño deslizamiento vertical de las filas; al abrir cada fila entra 30 ms después de la anterior y al cerrar salen todas a la vez, más rápido (160 ms). Antes la altura y el fundido tenían tiempos distintos y las tareas desaparecían antes de que terminara el pliegue. El título de la franja es un botón de ancho completo con esquinas redondeadas y fondo suave mientras se pulsa. El estado se recuerda en `dailysil.ui.v1`.

## Historial
- Cuarta pestaña de la barra (icono de calendario). Cada día cerrado es una fila-botón con fecha corta, «hechas de total, importantes» y su etiqueta de estado: Cumplido en negro, **Fallado en rojo** (`--rojo`) y Sin tareas en suave. Las etiquetas no se parten en dos líneas.
- El detalle es una hoja: tareas hechas con marca y las que faltaron con borde y cruz en rojo.
- **Calendario del mes** (0.4.1): ocupa todo el ancho de la pantalla (margen negativo de 8 px) para que cada día mida 49×48 px y cumpla los 48 px táctiles; el círculo visible es de 40 px. Negro = cumplido, rojo = fallado, gris suave = sin tareas, contorno = hoy. No se usan otros colores. Al cambiar de mes, el bloque se desliza desde el lado hacia el que se avanza (`entra-lado` / `entra-lado-inv`).
- Con cuatro pestañas, cada una mide un cuarto de la barra (unos 86 px): mantener los textos cortos.

## Días libres
- Hay dos tipos y se distinguen por el icono y el contorno, nunca por un color nuevo. **Sin trabajo**: icono de maletín (`sinTrabajo`) y, en el calendario, contorno gris **discontinuo**. **Libre de tareas**: icono de sombrilla (`libre`) y contorno gris **continuo**.
- Banda «Día sin trabajo» en Hoy: fondo suave con contorno gris y el maletín. El día libre de tareas es una tarjeta de mensaje, no una banda, porque no hay cadena debajo.
- En el calendario, un día libre de tareas es un círculo con contorno gris; si es hoy, contorno oscuro sobre fondo suave. Los días sin trabajo ya cerrados se ven como cualquier día (negro o rojo).
- Pantalla `#/libres` (se llega desde Más). Bloque **Hoy**: dos botones claros, uno por tipo («Hoy: sin trabajo» y «Hoy: libre de tareas»), que se apagan solos si hoy ya es de ese tipo («Hoy ya es un día sin trabajo») y, pasadas las 12:00, con una sola nota «Para hoy, solo hasta las 12:00». Bloque **Varios días**: selector de tipo (con una línea que cambia según el tipo), dos selectores de fecha en dos columnas y «Añadir días libres». Debajo, la lista de programados con «Quitar» en dos toques (el segundo en rojo). Los selectores usan `minmax(0, 1fr)` para no desbordar en pantallas estrechas.

## Iconos de franja y etiqueta «Atrasada» (0.5.2)
- Cada franja lleva un icono pequeño y gris de 20 px: sol (`manana`), sol bajo (`tarde`) y luna (`noche`). Se ven en el título de cada franja de Rutina (junto a la flecha, que es lo único que gira al plegar) y en la cabecera de la tarjeta de Hoy. No se usa ningún color por franja: el color solo significa cumplido, fallado o importante.
- La cabecera de la tarjeta de Hoy lleva a la izquierda el icono y el nombre de la franja y a la derecha las etiquetas: «Atrasada» (contorno suave, si la tarea es de una franja anterior) e «Importante». Si no caben en una fila, bajan a la siguiente. No se escribe «Mañana, pendiente» como un solo texto: apretaba la cabecera y se salía de la tarjeta.

## Leyenda del calendario
Pequeña leyenda (13 px, gris) en **dos filas fijas**, centradas: arriba Cumplido, Fallado y Libre de tareas; abajo Sin tareas y Sin trabajo (programado). Cada punto de 14 px repite el estilo de su marca en el calendario. Se fijó el reparto 3 + 2 (0.9.1) porque, con una sola lista que se parte sola, cada móvil la repartía distinto según su ancho. Es una leyenda, no un texto explicativo fijo bajo un título; el detalle sigue en el «?». Se dejó fuera «Hoy», que se entiende solo.

## Ordenar la rutina
- Botón «Ordenar» junto a «Añadir tarea» (solo si alguna franja tiene dos o más tareas). Activo, pasa a «Listo». Se elige un botón con flechas y no arrastrar porque es más fiable con el dedo en iOS y cumple los 48 px.
- En el modo, cada fila gana dos botones de 48 px (subir y bajar), oculta las etiquetas para hacerles sitio y deja de abrir la edición. Los botones de los extremos quedan deshabilitados. El modo se apaga al salir de la lista.
- Al mover, las dos filas se intercambian en el documento y se deslizan desde su sitio anterior (`Element.animate` con `transform`, 260 ms; se omite con «reducir movimiento»). No se muestra aviso por cada movimiento, solo «Orden guardado» al pulsar «Listo».

## Pantalla Hoy
- La tarea actual es una tarjeta grande: clara si es normal y **negra** (carbón con texto blanco, botón blanco) si es importante, además de la etiqueta «Importante». Es la forma de que lo importante se note sin añadir textos.
- Lo bloqueado se ve con borde fino y candado, y a la derecha un círculo con una marca (zona táctil de 48 px) para darlo por hecho sin esperar a su turno; lo hecho, con marca y texto tachado. Las etiquetas «Importante» de lo ya hecho van en suave para no competir con lo pendiente.
- Al marcar «Hecho», la tarjeta sale hacia la izquierda, entra la siguiente desde la derecha y la barra de progreso avanza desde donde estaba. Todo con `transform` y `opacity` (260-450 ms).
- Reglas completas en `docs/hoy.md`.

## Resaltados dentro de contenedores plegables
- Un contenedor con `overflow: hidden` recorta el halo (`box-shadow`) de lo que lleva dentro. `.plegable-interior` tiene 4 px de relleno compensados con margen negativo para que el halo de una fila resaltada quepa. Si se añade otro efecto que se salga de su caja, hay que darle sitio igual.

## Título compacto
- El título grande se desplaza con la pantalla. Cuando sale de la vista, aparece una barra fina fija arriba con el título pequeño, el subtítulo de la pantalla si lo tiene (en Hoy, la fecha) y el «?» pequeño (`iniciarTituloCompacto` en `app.js`). Se decide escuchando el evento `scroll` (con `requestAnimationFrame`), **no** con `IntersectionObserver`, porque en iOS ese detector se retrasa mientras la pantalla sigue deslizándose por inercia. Aparece cuando el título ha subido unos 24 px; el margen superior se lee de la pantalla para que valga también con la muesca del iPhone. Se anima con `opacity` y `transform`.
- Toda pantalla que use `cabecera()` lo recibe sola; no hay que añadir nada. Mientras está oculta es `inert`.
- No se usa un título fijo permanente: ocuparía sitio en pantallas cortas y repetiría lo que ya indica la barra inferior.

## Listas
- En las filas de tareas, los días se muestran como siete letras pequeñas (L M X J V S D) con los activos rellenos; las propiedades («Importante», «Solo trabajo») son etiquetas a la derecha. Nada de frases con puntos medios.

## Reglas
- Sin emojis. Iconos SVG propios, trazo uniforme, `currentColor`.
- Botones y objetivos táctiles de al menos 48 px.
- Una sola cosa principal por pantalla: en "Hoy", la tarea actual.
- Las tareas importantes se distinguen sin depender solo del color (etiqueta de texto o forma).
- Tema claro y oscuro (0.12.0, ver abajo).

## Modo oscuro (0.12.0)
- Elección en **Más > Apariencia**: Auto (sigue al iPhone, por defecto), Claro u Oscuro. Se guarda en `localStorage` (`dailysil.tema`: `auto`, `claro` u `oscuro`).
- `tema.js` (se carga en la cabecera, antes de dibujar) pone `data-tema="claro|oscuro"` en `<html>` (en Auto no hay atributo) y cambia el color de la barra (`theme-color`). Así no hay parpadeo. En Auto sigue los cambios del iPhone con la app abierta.
- **Todos los colores van en variables** de `:root` (`styles.css`), con un bloque oscuro en `@media (prefers-color-scheme: dark)` y otro en `:root[data-tema="oscuro"]` (deben ser iguales). Regla: nunca un color suelto en una regla; si hace falta uno nuevo, se crea la variable en claro y en oscuro.
- `--carbon` es el color fuerte (botones, rellenos, tarjeta de lo importante) y **se invierte**: casi negro en claro, casi blanco en oscuro. Lo que va encima usa `--sc` (blanco en claro, negro en oscuro) y sus variantes `--sc-78`, `--sc-16`, `--sc-30`. La tarjeta de la tarea importante en Hoy tiene su propio juego de variables (`--imp-fondo`, `--imp-texto`, `--imp-suave`, `--imp-boton`, `--imp-boton-texto`): en claro es negra con texto blanco; en oscuro (0.12.1) es gris oscuro algo más clara que el fondo, con la etiqueta «Importante» y el botón claro. Sin borde: una tarjeta blanca ocupaba demasiada vista y un borde claro tampoco gustó (0.12.2).
- Los rojos son dos: `--rojo` (relleno, con texto blanco encima) y `--rojo-texto` (rojo usado como texto o icono, más claro en oscuro). Ningún color único cumple el contraste en las dos situaciones.
- Otras variables: `--superficie` (círculos y botones sobre la nube), `--borde-suave`, `--cristal` (barras translúcidas), `--palanca`/`--perilla` (interruptor), `--velo`, `--linea`, `--pulsado`, `--pista`.
- Comprobado el contraste de 4,5:1 en todas las pantallas en oscuro con un script que mide cada texto contra su fondo.

## Animación de inicio (0.12.0)
- Al abrir la app de cero: fondo del tema, el icono (aparece con un pequeño crecimiento) y debajo el nombre «DailySil» (sube y aparece un poco después); a los 1,3 s todo se desvanece y queda Hoy. Dura unos 1,65 s. Solo `transform` y `opacity`.
- **Un solo bloque (0.12.3):** icono y nombre van dentro de `.inicio-marca` con **una sola animación**, así nunca se desacompasan. El icono es un `<svg>` dentro de `index.html` (geometría de `scripts/generar_iconos.py`: fondo `#1f2025`, nodos en 22, 50 y 78 de un lienzo de 100, radio 11, trazo 3,6; el de abajo al 38 %), no una imagen: antes (0.12.0 y 0.12.1) era un `<img>` que se descargaba aparte y, si tardaba, salía un cuadrado vacío primero (se vio en una grabación del iPhone). Si cambia el icono de la app, hay que actualizar también ese SVG. `tema.js` añade la clase `listo` a `#inicio` tras dos fotogramas (cuando la pantalla ya está pintada del color del tema), no antes. `<meta name="color-scheme" content="light dark">` hace que el lienzo vacío nazca del color del sistema.
- **Lo que se vio en la grabación (iPhone 17 Pro Max, modo oscuro):** ~1,2 s de negro de iOS al abrir, ~1,8 s de gris oscuro vacío mientras la app descarga (el service worker pide primero a la red cada archivo) y después la animación. El negro es de iOS (con las pantallas de arranque de la 0.12.2 debería ser del color de la app, pero hay que quitar y volver a añadir la app). La espera de descarga se aliviaría sirviendo el caparazón de la app desde la caché y actualizando en segundo plano; está pendiente de decidir (ver `NOTAS.md`).
- Vive en `index.html` (`#inicio`) para verse desde el primer instante, y `app.js` la retira al acabar su fundido (`retirarInicio`).
- **Solo una vez por sesión** (`sessionStorage` `dailysil.inicio`, que decide `tema.js` antes de dibujar y marca `sin-inicio` en `<html>`): al volver a la app ya abierta, o al recargar por una actualización, no sale. Con «Reducir movimiento» del iPhone tampoco sale.
- **Pantallas de arranque (0.12.2):** mientras carga la app instalada, el iPhone enseña una imagen fija (`apple-touch-startup-image`). Si no hay, es blanca, y ese era el destello al abrir con el modo oscuro. Se generan 26 imágenes de **un solo color** (`app/inicio/`: blanco y `#121316`, igual que `--papel`), una por tamaño de iPhone (13 tamaños, del 5s al 17 Pro Max y el Air) y tema, con `python scripts/generar_inicio.py`, que también escribe los `<link>` en `index.html` entre los comentarios `arranque:inicio` y `arranque:fin`. Cada una se elige con una consulta de medios (ancho, alto y densidad del móvil, vertical, y `prefers-color-scheme`). Pesan unos 108 KB en total. Un iPhone nuevo con un tamaño no listado enseñaría la pantalla blanca de iOS: hay que añadir su tamaño al script. Límites: las sigue el modo del sistema, no el elegido en Apariencia; y iOS las lee al añadir la app a la pantalla de inicio, así que hay que quitarla y volver a añadirla.

## Icono de la app (0.9.0)
- Una cadena vertical de tres puntos sobre el carbón: arriba el **hecho** (círculo blanco con una marca), en medio el que **toca** (aro blanco) y abajo el **bloqueado** (aro tenue, 38 % de opacidad). La unión de arriba, ya recorrida, es blanca; la que llega al bloqueado comparte capa y opacidad con su aro (se pinta una sola vez para que no se sumen donde se tocan). Mismo grosor (3,6 sobre 100) en aros, uniones y marca.
- Se genera con `python scripts/generar_iconos.py` (solo biblioteca estándar): `icon-192`, `icon-512`, `icon-maskable-512` (dibujo al 78 %, dentro de la zona segura) y `apple-touch-icon` (180, sin esquinas: iOS las redondea). Con un argumento escribe solo una vista previa.
- El iPhone guarda el icono al añadir la app a la pantalla de inicio: para ver uno nuevo hay que quitarla y volver a añadirla, lo que puede borrar sus datos. Guardar antes una copia (`docs/copia.md`).

## Pulsación en el iPhone
- `-webkit-tap-highlight-color: transparent` en todo: el recuadro gris que dibuja el iPhone por defecto se veía como un bloque oscuro sobre los títulos de franja, que ocupan todo el ancho. Cada elemento tiene su propio efecto al pulsar (`:active`: fondo suave, opacidad o escala); las filas-enlace (`a.fila`) comparten el de las filas-botón.

## Sin punto medio (0.11.3)
- No se usa el punto medio (·) para separar palabras en ningún texto de la app: se usan comas y dos puntos. Preferencia del usuario.

## Atrasadas (0.11.2)
- Las tareas de franjas pasadas van en su propio apartado, arriba de la tarjeta: filas con contorno oscuro (no rojo, que se reserva para lo fallado), icono de reloj, su nombre con la etiqueta «Importante» debajo y el botón «Hecha». Ya no hay etiqueta «Atrasada» en la tarjeta grande.

## Botones de las filas de Hoy (0.11.1)
- «Hecha» (en «Después») y «Deshacer» (en «Hechas») son píldoras de 48 px con icono y texto, en vez de un círculo solo con una marca. «Hecha» va en negro con borde oscuro; «Deshacer» es más discreta (gris). La etiqueta «Importante» de esas filas pasa debajo del nombre para dejar sitio.

## Estadísticas (0.11.0)
- **Cada apartado, en su tarjeta:** fondo blanco con borde fino y esquinas de 28 px (`.est-tarjeta`), con título de 18 px y una línea gris debajo. El resumen del año usa el fondo suave (`.est-hero`) para destacar. Así los apartados no se mezclan.
- **Círculos** (`.anillo`): trazo de 10 sobre 100, pista gris muy tenue y valor en el negro de la app. Solo hay color rojo para lo que es fallo.
- **Columnas** (`.columnas`): pista suave de 120 px con el relleno negro, la más baja en rojo, etiqueta de 13 px debajo y, en la semanal, el valor encima. La altura es proporcional al porcentaje real (escala de 0 a 100, sin truncar), aunque eso haga que las columnas se parezcan cuando el cumplimiento es parejo.
- **Botones de motivo** (`.chip`): píldoras de 48 px de alto; la elegida en negro con texto blanco.

## Piezas de la 0.10.0
- **Tarjeta «Tu semana pasada»:** fondo suave, siete círculos de 40 px máximo con la letra del día (mismos colores que el calendario: negro, rojo, contorno gris, blanco), una línea en negrita y, debajo, la tarea más fallada en gris. «Entendido» es un botón de 48 px de alto alineado a la derecha.
- **Aviso de copia:** fila suave de 64 px con icono, título, una línea gris y un botón «Luego» de 48 px a la derecha. Es discreto a propósito: no es una alarma.
- **Tareas pausadas:** la fila se ve con el nombre y los días en gris y la etiqueta «Pausada» (o «Pausa desde mañana»).
- **Nota del día:** campo de varias líneas con el mismo estilo que los de una línea (fondo suave, esquinas de 16 px, borde oscuro al enfocar), contador «0 / 200» y botón «Guardar nota» deshabilitado hasta que cambie el texto. Al enfocarlo se desplaza para quedar a la vista con el teclado abierto.
- **Aviso de error** (`mostrarToast(texto, null, true)`): igual que los avisos normales pero en rojo, con una cruz y que puede ocupar varias líneas. Solo para fallos reales (no se pudo guardar, algo ha fallado).
- **Días de la semana del formulario:** siete botones de 48 px de ancho; el círculo visible mide 40 px y los 4 px de alrededor son zona táctil sin pintar (`background-clip: content-box`). La fila sobresale 6 px a cada lado del margen para que quepan en un móvil de 375 px.
