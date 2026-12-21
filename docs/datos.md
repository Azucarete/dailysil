# Datos

Todo se guarda en `localStorage` bajo la clave `dailysil.datos.v1`, con un campo `version`. Si cambia la forma, se escribe una migración y se sube a `v2`; nunca se descarta el historial. Si al leer los datos están dañados, se copian a `dailysil.datos.v1.corrupto` antes de empezar de cero.

Otras claves: `dailysil.copia.aviso` (hasta qué día se aplaza el aviso de copia) y `dailysil.semana.vista` (último lunes cuyo resumen semanal se cerró), ambas de 0.10.0 y prescindibles; `dailysil.version.vista`, la última versión cuyas novedades ya vio el usuario, y `dailysil.ui.v1`, preferencias de interfaz (por ahora `{ "franjasCerradas": ["manana", ...] }`, las franjas plegadas en Rutina). Esta última no son datos del usuario y se puede perder sin consecuencias. Desde la 0.12.0, también `dailysil.tema` (`auto`, `claro` u `oscuro`; cualquier otro valor se trata como `auto`) y, en `sessionStorage`, `dailysil.inicio` (la animación de inicio ya salió en esta sesión). Ninguna forma parte de la copia de seguridad.

Forma actual: `{ "version": 1, "tareas": [ ... ], "hechas": { ... }, "historial": [ ... ], "cerradoHasta": "AAAA-MM-DD" | null, "libres": [ ... ] }`. Los campos `hechas` (0.3.0), `historial` y `cerradoHasta` (0.4.0) y `libres` (0.5.0) se añadieron sin cambiar de versión de formato: al leer unos datos antiguos que no los traen, `cargarDatos` los crea vacíos y no toca nada más (por eso sigue siendo `v1`).

## Tareas hechas — implementado en 0.3.0
`hechas` es un objeto `{ "AAAA-MM-DD": ["id-de-tarea", ...] }`: para cada día, los ids de las tareas completadas, en el orden en que se hicieron (así se puede deshacer la última). El día es el de la app, de 01:00 a 01:00 (ver `docs/hoy.md`). Solo contiene el día que sigue abierto: al cerrarse (0.4.0), sus marcas pasan al historial y se borran de aquí.

## Tarea (la rutina) — implementado en 0.2.0
- `id` (texto único), `nombre` (hasta 60 caracteres)
- `franja`: `manana` (6:00-14:00), `tarde` (14:00-20:00), `noche` (20:00-01:00). Las 14:00 son provisionales: el id de la franja no cambia al mover la hora, solo el texto de `FRANJAS`
- `dias`: lista de números de día de JavaScript (0 = domingo, 1 = lunes ... 6 = sábado). Una tarea semanal fija tiene solo uno
- `importante`: verdadero o falso
- `soloTrabajo`: verdadero o falso (desaparece en días libres)
- `eliminadaDesde` (opcional, 0.10.1): fecha `AAAA-MM-DD` (el día siguiente al que se borró). Una tarea que **tocaba hoy** no se borra del todo al eliminarla: se marca con esta fecha, deja de verse en Rutina pero hoy sigue contando, y `cerrarDiasPasados` la borra de verdad cuando llega ese día. Una tarea que hoy no tocaba se borra al momento
- `conservaHoy` (opcional, 0.10.1): fecha del día en que una edición (quitar el día de hoy, activar «solo días de trabajo» en un día sin trabajo) habría quitado la tarea de hoy. `tareasDelDia` la mantiene ese día aunque ya no cumpla las condiciones; al cerrar días pasados el campo se borra
- `pausadaDesde` (opcional, 0.10.0): fecha `AAAA-MM-DD` desde la que la tarea **no toca** (`estaPausada`). Se pone en el día siguiente al que se pausa, para no poder quitar hoy lo que no se ha hecho; el cierre de un día usa `tareasDelDia`, que la excluye. Reactivar la tarea borra el campo. Una tarea pausada sigue en la rutina y se puede ordenar y editar
- `orden`: posición dentro de su franja. Al cambiar de franja pasa al final de la nueva. Se cambia a mano con el modo «Ordenar» de Rutina (0.3.1): `moverTarea` intercambia dos vecinas y renumera la franja entera (1, 2, 3...), así nunca hay empates

## Día cerrado (historial) — implementado en 0.4.0
`historial` es una lista de días cerrados, del más antiguo al más nuevo (la pantalla la muestra al revés):
- `fecha` (por ejemplo `2026-12-21`), la del día de la app (de 01:00 a 01:00)
- `tareas`: para cada tarea que tocaba ese día de la semana, `id`, `nombre` y `franja` en ese momento, `importante` y `hecha` (verdadero o falso). Se guarda una copia del nombre para que cambiar la rutina después no reescriba el pasado.
- `libre` (solo si es verdadero): el día era «libre de tareas» al cerrarse; es neutro y no tiene tareas (0.5.0; en la 0.5.x también podía llevar tareas). Se guarda porque el estado de un día cerrado no debe cambiar después.
- `sinTrabajo` (solo si es verdadero, 0.6.0): el día era «sin trabajo». Solo informativo: ese día cuenta con normalidad.
- `motivo` (opcional, 0.11.0): id de uno de los motivos fijos de `MOTIVOS` (`cansancio`, `enfermedad`, `viaje`, `trabajo`, `imprevisto`, `olvido`, `desgana`), solo en días fallados. Se valida contra esa lista al cargar y al importar una copia: uno desconocido se descarta. Como la nota, no cambia lo hecho ni lo fallado
- `nota` (opcional, 0.10.0): texto de hasta 200 caracteres que la persona escribe sobre ese día. Es lo único que se puede cambiar en un día cerrado y no altera lo hecho ni lo fallado.
- El estado del día (`libre`, `sinTareas`, `cumplido` o `fallado`) **no se guarda**: se calcula con `estadoDia` a partir de `libre` y de las tareas.

`cerradoHasta` es la fecha del último día cerrado (o `null` si aún no se ha cerrado ninguno). Ver `docs/historial.md` para las reglas de cierre.

## Copia de seguridad — implementado en 0.8.0
Los datos se pueden exportar a un archivo JSON y restaurar desde él (`docs/copia.md`). Hay dos claves más en `localStorage`, **fuera** de los datos: `dailysil.copia.ultima` (fecha de la última copia guardada) y `dailysil.datos.v1.anterior` (los datos justo antes de la última restauración o borrado del historial).

## Días libres — implementado en 0.5.0, con tipo desde 0.6.0
`libres` es una lista de rangos `{ "desde": "AAAA-MM-DD", "hasta": "AAAA-MM-DD", "tipo": "trabajo" | "tareas" }`, ambos días incluidos, ordenada; los del mismo tipo no se solapan. Solo se pueden añadir para hoy (antes de las 12:00) o el futuro. Al leer unos datos que no la traen, `cargarDatos` la crea vacía; los rangos sin tipo (0.5.x) pasan a `trabajo`, y se descartan los que no tengan fechas válidas. No cambia la versión de formato. Los rangos que ya terminaron se borran al cerrar los días (su efecto queda en el día cerrado). Ver `docs/libres.md`.

## Limpieza al cargar — 0.10.0
`cargarDatos` pasa los datos por `depurarDatos`: descarta tareas, días del historial y marcas que no tengan la forma esperada y, si descartó algo, guarda antes el texto original en `dailysil.datos.v1.corrupto`. Las migraciones antiguas (hechas, historial, libres) están dentro de esa función. Ver `docs/seguridad.md`.

## Reglas de integridad
- Los ids de tarea son texto libre: nunca usarlos como clave de un objeto normal (usar `Map` u `Object.create(null)`). Ver `docs/seguridad.md`.
- Un día cerrado no se edita.
- El cierre se calcula con la hora del móvil (limitación aceptada). Un día con fecha anterior a `cerradoHasta` no se vuelve a abrir.
- La racha y las gráficas se calculan a partir del historial, no se guardan aparte.
- El historial guarda **todas** las tareas del día (importantes y normales) con su marca de importancia, para que las gráficas las incluyan y puedan distinguirlas. Para la racha, un día suma si se completan todas las tareas **importantes** (decidido; ver `ESPECIFICACION.md`).
