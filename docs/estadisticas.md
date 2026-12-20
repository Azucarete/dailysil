# Racha y estadísticas

Implementado en la 0.7.0 (`efectoEnRacha`, `calcularRacha`, `estadisticasDelAnio`, `pantallaEstadisticas`, `seccionAnio`, `filaRacha`, `enlaceEstadisticas` en `app/app.js`). Todo se calcula a partir de `datos.historial`: no se guarda nada nuevo ni cambia el formato de los datos.

## La racha
Cuenta días seguidos en que se han hecho **todas las tareas importantes**, aunque falle alguna normal (decidido con el usuario). Cada día cerrado se clasifica con `efectoEnRacha`:

| Día cerrado | Efecto |
| --- | --- |
| Todas las importantes hechas | suma 1 |
| Falta alguna importante | rompe la racha (vuelve a 0) |
| Libre de tareas (`libre: true`) | neutro: ni suma ni rompe |
| Sin tareas (`tareas` vacío, p. ej. un fin de semana) | neutro |
| Con tareas pero ninguna importante | neutro |

Un día **sin trabajo** cuenta como cualquier otro, porque su efecto sale de sus tareas.
- **Racha actual:** la racha que llega hasta hoy. El día de hoy, que sigue abierto, suma en cuanto están hechas todas sus importantes (y se resta si se pulsa «Deshacer»). Al cerrarse el día se cuenta desde el historial, sin contarse dos veces. Si hoy es día libre de tareas, no suma.
- **Mejor racha:** la más larga de todo el historial (nunca menor que la actual).
- Un día no abierto se cierra con todo sin hacer (ver `docs/historial.md`), así que rompe la racha: es lo buscado.

## Pantalla Estadísticas (`#/estadisticas`)
Se llega desde una fila al principio de **Historial** («Estadísticas · Racha de 4 días · mejor 19»). La pestaña activa sigue siendo Historial y arriba hay un enlace «Historial» para volver. Contiene:
- Dos tarjetas: **Racha actual** (oscura) y **Mejor racha**.
- Selector de **año** con flechas (solo años con datos y el actual). Se desliza en el sentido del cambio. Al salir de la pantalla vuelve al año actual (`anioVisto`).
- **Cumplimiento del año:** porcentaje de tareas hechas sobre las que tocaban (importantes y normales), con los días cumplidos y fallados.
- **Cumplimiento por mes:** una fila por cada mes con datos, con porcentaje, barra y días cumplidos/fallados.
- **Por franja del día (0.10.0):** cumplimiento de mañana, tarde y noche (porcentaje, barra y «N de M tareas»), con el icono de cada franja. Solo sale cuando hay datos de **al menos dos** franjas: con una sola no hay nada que comparar. Usa la franja que tenía cada tarea al cerrar el día.
- **Tareas que más fallas:** hasta cinco, ordenadas por días fallados (y, a igualdad, por proporción), con barra roja, etiqueta «Importante» si lo es y «N de M días».
- Un año sin datos muestra «Sin datos en AAAA». Con el historial vacío, la racha sale en 0.

## Qué cuenta y qué no
- Las **gráficas incluyen todas las tareas**, importantes y normales; solo la racha mira las importantes.
- Para los porcentajes y las tareas fallidas solo cuentan los días **cumplidos o fallados** (`estadoDia`). No cuentan los libres de tareas ni los sin tareas.
- Las tareas se agrupan por `id`; si se renombra una, sale con el nombre más reciente. La agrupación usa un objeto sin prototipo (`Object.create(null)`) porque el id es texto libre (ver `docs/seguridad.md`).

## Pruebas
Con `window.__ahoraPrueba` y un `datos.historial` generado en la consola se puede simular un año entero. En la 0.7.0 se comprobó contra un cálculo independiente (414 días): racha actual y mejor, tareas hechas y totales, días cumplidos y fallados, y suma por meses.
