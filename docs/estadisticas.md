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
Se llega desde una fila al principio de **Historial** («Estadísticas · Racha de 4 días · mejor 19»). La pestaña activa sigue siendo Historial y arriba hay un enlace «Historial» para volver. Desde la 0.11.0 cada apartado es una **tarjeta** propia y hay círculos y columnas en vez de solo barras. De arriba abajo:
- Dos tarjetas: **Racha actual** (oscura) y **Mejor racha**.
- Selector de **año** con flechas (solo años con datos y el actual). Se desliza en el sentido del cambio. Al salir de la pantalla vuelve al año actual (`anioVisto`).
- **Resumen del año** (`.est-hero`): un círculo grande (`anillo`) con el porcentaje de tareas hechas sobre las que tocaban (importantes y normales) y, al lado, tres datos: días cumplidos, días fallados e **«Importantes hechas»** (el porcentaje de días, entre los que tenían alguna tarea importante, en que estaban hechas todas las importantes; da una idea de si se falla en lo esencial o solo en lo secundario).
- **Por mes:** una columna por mes (`graficoColumnas`), con la altura del cumplimiento (escala de 0 a 100, sin truncar el eje) y la más baja en rojo. Debajo, el mejor y el peor mes. Un mes sin datos se ve vacío.
- **Por franja del día:** tres círculos (mañana, tarde, noche) con el porcentaje dentro y «hechas de total» debajo. Solo con datos de **al menos dos** franjas.
- **Por día de la semana:** siete columnas (L a D) con el porcentaje encima, el mejor y el peor día. Solo si hay datos de más de un día de la semana.
- **Tareas que más fallas:** hasta cinco, ordenadas por días fallados (y, a igualdad, por proporción), con barra roja, etiqueta «Importante» si lo es y «N de M días».
- **Por qué fallas** (0.11.0): los motivos que se han anotado en días fallados (ver `docs/historial.md`), ordenados de más a menos, con «N de M días fallados con motivo». Si hay días fallados pero ningún motivo, la tarjeta invita a anotarlos.
- Un año sin datos muestra «Sin datos en AAAA». Con el historial vacío, la racha sale en 0.

### Detalles técnicos del diseño
- `anillo(fraccion, tam, centro, etiqueta)` dibuja un SVG con `createElementNS` (no `innerHTML`): un círculo de pista y otro de valor con `stroke-dasharray`. Entra con una animación de giro y opacidad (solo `transform` y `opacity`; el trazo no se anima, por la regla de animaciones del proyecto).
- `graficoColumnas(items, titulo, conValores)` pinta las columnas con `transform: scaleY`, que suben una tras otra (retraso de 30 ms por columna). Tiene `role="img"` y un `aria-label` con todos los valores, porque las columnas no se pueden tocar (medirían unos 16 px de ancho en un mes).
- `tarjetaEst` es la envoltura de cada apartado y `mejorYPeor` genera la línea de mejor y peor.

## Qué cuenta y qué no
- Las **gráficas incluyen todas las tareas**, importantes y normales; solo la racha mira las importantes.
- Para los porcentajes y las tareas fallidas solo cuentan los días **cumplidos o fallados** (`estadoDia`). No cuentan los libres de tareas ni los sin tareas.
- «Por qué fallas» solo cuenta los días **fallados** con motivo, y la tarjeta por día de la semana usa los mismos días (cumplidos o fallados).
- Las tareas se agrupan por `id`; si se renombra una, sale con el nombre más reciente. La agrupación usa un objeto sin prototipo (`Object.create(null)`) porque el id es texto libre (ver `docs/seguridad.md`).

## Pruebas
Con `window.__ahoraPrueba` y un `datos.historial` generado en la consola se puede simular un año entero. En la 0.7.0 se comprobó contra un cálculo independiente (414 días): racha actual y mejor, tareas hechas y totales, días cumplidos y fallados, y suma por meses.
