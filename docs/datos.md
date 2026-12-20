# Datos (la parte del historial es un borrador y se concreta en el paso 4)

Todo se guarda en `localStorage` bajo la clave `dailysil.datos.v1`, con un campo `version`. Si cambia la forma, se escribe una migración y se sube a `v2`; nunca se descarta el historial. Si al leer los datos están dañados, se copian a `dailysil.datos.v1.corrupto` antes de empezar de cero.

Otras claves: `dailysil.version.vista`, la última versión cuyas novedades ya vio el usuario, y `dailysil.ui.v1`, preferencias de interfaz (por ahora `{ "franjasCerradas": ["manana", ...] }`, las franjas plegadas en Rutina). Esta última no son datos del usuario y se puede perder sin consecuencias.

Forma actual: `{ "version": 1, "tareas": [ ... ], "hechas": { ... } }`. El campo `hechas` se añadió en la 0.3.0 sin cambiar de versión de formato: al leer unos datos antiguos que no lo traen, `cargarDatos` lo crea vacío y no toca nada más (por eso sigue siendo `v1`).

## Tareas hechas — implementado en 0.3.0
`hechas` es un objeto `{ "AAAA-MM-DD": ["id-de-tarea", ...] }`: para cada día, los ids de las tareas completadas, en el orden en que se hicieron (así se puede deshacer la última). El día es el de la app, de 01:00 a 01:00 (ver `docs/hoy.md`). En el paso 4 se convertirá en el historial de días cerrados; hasta entonces los días pasados se conservan aquí sin tocar.

## Tarea (la rutina) — implementado en 0.2.0
- `id` (texto único), `nombre` (hasta 60 caracteres)
- `franja`: `manana` (6:00-14:00), `tarde` (14:00-20:00), `noche` (20:00-01:00). Las 14:00 son provisionales: el id de la franja no cambia al mover la hora, solo el texto de `FRANJAS`
- `dias`: lista de números de día de JavaScript (0 = domingo, 1 = lunes ... 6 = sábado). Una tarea semanal fija tiene solo uno
- `importante`: verdadero o falso
- `soloTrabajo`: verdadero o falso (desaparece en días libres)
- `orden`: posición dentro de su franja. Al cambiar de franja pasa al final de la nueva. Se cambia a mano con el modo «Ordenar» de Rutina (0.3.1): `moverTarea` intercambia dos vecinas y renumera la franja entera (1, 2, 3...), así nunca hay empates

## Día cerrado (historial)
- `fecha` (ISO, por ejemplo `2026-12-21`)
- `estado`: `cumplido`, `fallado` o `libre`
- `tareas`: para cada tarea que tocaba ese día, `id`, nombre en ese momento, importante o no, y si se completó. Se guarda una copia del nombre para que cambiar la rutina después no reescriba el pasado.

## Días libres
Lista de fechas o rangos declarados. Solo se pueden añadir para hoy o el futuro.

## Reglas de integridad
- Un día cerrado no se edita.
- El cierre se calcula con la hora del móvil (limitación aceptada).
- La racha y las gráficas se calculan a partir del historial, no se guardan aparte.
- El historial guarda **todas** las tareas del día (importantes y normales) con su marca de importancia, para que las gráficas las incluyan y puedan distinguirlas. Para la racha, un día suma si se completan todas las tareas **importantes** (decidido; ver `ESPECIFICACION.md`).
