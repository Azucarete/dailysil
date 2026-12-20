# Datos (borrador, se concreta en los pasos 2 y 4)

Todo se guarda en `localStorage` bajo la clave `dailysil.datos.v1`, con un campo `version`. Si cambia la forma, se escribe una migración y se sube a `v2`; nunca se descarta el historial.

## Tarea (la rutina)
- `id`, `nombre`
- `franja`: `manana` (6:00-13:00), `tarde` (13:00-20:00), `noche` (20:00-01:00)
- `dias`: lista de días de la semana en que aparece (una tarea semanal fija tiene solo uno)
- `importante`: sí o no
- `soloTrabajo`: sí o no (desaparece en días libres)
- `orden`: posición dentro del día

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
