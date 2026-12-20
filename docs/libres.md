# Días libres y vacaciones

Implementado en la 0.5.0 y reorganizado en la 0.6.0 (`TIPOS_LIBRE`, `tipoDia`, `tareasDelDia`, `agregarLibres`, `quitarLibres`, `pantallaLibres` en `app/app.js`).

## Dos tipos de día
El usuario distinguió dos cosas distintas (0.6.0). Los días libres **no** son todos iguales:

| Tipo | Nombre en la app | Qué pasa ese día |
| --- | --- | --- |
| `trabajo` | **Sin trabajo** | Vacaciones o días en que no se va a trabajar. Desaparecen las tareas marcadas «Solo días de trabajo»; **el resto de la rutina sigue y cuenta como cualquier día**, para acierto o fallo. |
| `tareas` | **Libre de tareas** | Un día que el usuario se dedica a sí mismo, sin rutina (puede pasar en vacaciones, aunque no siempre). **No aparece ninguna tarea** y el día **no cuenta como fallo ni como acierto**. |

Si un mismo día cae en los dos tipos, gana «Libre de tareas» (`tipoDia`).
Un fin de semana sin tareas en la rutina no es ninguno de los dos: es un día «Sin tareas» (neutro, sin declarar).

## Cuándo se pueden declarar
Solo **para hoy o para días futuros**; nunca para días pasados, para que no sirva para tapar un día fallado.
- **El día de hoy solo se puede declarar antes de las 12:00** (`HORA_LIMITE_HOY`, `puedeDeclararHoy`), para los dos tipos: pasada esa hora «sería trampearlo». Entre las 00:00 y la 01:00 todavía es el día anterior, así que cuenta como tarde y tampoco se puede.
- Pasadas las 12:00, el botón de hoy se desactiva («Para hoy, solo hasta las 12:00») y el formulario empieza en mañana. Un rango que empieza hoy también se rechaza.
- Quitar un día de hoy sí se puede a cualquier hora.

## Cómo se guarda
`datos.libres`: lista de rangos `{ desde, hasta, tipo }` (claves `AAAA-MM-DD`, ambos incluidos; `tipo` es `trabajo` o `tareas`). `normalizarLibres` une los rangos **del mismo tipo** que se tocan o se pisan y los deja ordenados; dos tipos distintos pueden coexistir y solaparse. Al cerrar un día se copia al historial y, cuando un rango entero ya ha pasado, se borra de la lista (`cerrarDiasPasados`).
En el día cerrado: `libre: true` si era «libre de tareas» (día neutro, sin tareas) y `sinTrabajo: true` si era «sin trabajo» (solo informativo: el estado se calcula con las tareas como siempre). Detalles en `docs/datos.md`.
Migración 0.6.0: los rangos de la 0.5.x no tenían tipo y pasan a ser «sin trabajo». Los días ya cerrados con `libre: true` siguen siendo neutros.

## Validaciones (`agregarLibres`)
- Tipo válido (`trabajo` o `tareas`).
- Las dos fechas deben ser válidas (no vale `30/02`).
- `desde` no puede ser anterior a hoy, y si es hoy, solo antes de las 12:00; `hasta` no puede ser anterior a `desde`.
- Como máximo un año seguido.

## Pantalla
- Se llega desde **Más** (desde la 0.9.0; antes, desde Rutina), con una fila «Días libres» que resume lo próximo («Ahora: Lun, 21 dic (sin trabajo)»). No es una pestaña: la pestaña Más sigue marcada y el enlace de vuelta es «Más».
- Bloque **Hoy** (desde la 0.9.0): dos botones, **«Hoy: sin trabajo»** y **«Hoy: libre de tareas»**, independientes del selector de abajo. Cada uno se apaga si hoy ya es de ese tipo («Hoy ya es un día sin trabajo»); si hoy ya es libre de tareas, también se apaga el de sin trabajo, porque «libre de tareas» manda. Se puede subir de «sin trabajo» a «libre de tareas». Pasadas las 12:00 se apagan los dos y sale una nota «Para hoy, solo hasta las 12:00.».
- Bloque **Varios días**: un selector **Tipo de día** («Sin trabajo» / «Libre de tareas») con una línea que explica el tipo elegido y un formulario **Desde / Hasta** con el selector de fecha del sistema. Si «Desde» pasa de «Hasta», este se ajusta solo.
- Un día puede tener a la vez un rango «sin trabajo» y otro «libre de tareas» (por ejemplo, unas vacaciones con un día de descanso): aparecen como dos filas y manda «libre de tareas».
- Debajo, **Programados**: los rangos que no han terminado, con su tipo y los días («En curso: Sin trabajo, 8 días»), cada uno con **Quitar** (se pulsa dos veces; la segunda pide «Confirmar» durante 3 segundos).
- Al añadir o quitar sale un aviso y el rango recién añadido se resalta (aunque se haya unido a otro).
- Mientras se está en esta pantalla, la app no se redibuja sola al cambiar la franja o cerrar un día, para no borrar lo que se escribe (`hayFormularioAbierto`).

## En las demás pantallas
- **Hoy**, día sin trabajo: banda «Día sin trabajo» con la nota «Las tareas de trabajo no aparecen hoy» y la cadena normal con progreso. Día libre de tareas: una tarjeta «Día libre de tareas», sin progreso ni cadena.
- **Historial**: «Libre de tareas» con contorno gris continuo; los días sin trabajo ya cerrados se ven como cualquier día (cumplido o fallado) y su detalle lo indica. En el calendario, los programados que aún no han llegado se ven con contorno continuo (libre de tareas) o discontinuo (sin trabajo). La leyenda los explica.

## Pruebas
Con `window.__ahoraPrueba` y `agregarLibres('2026-12-22', '2026-12-28', 'trabajo')` en la consola se pueden simular rangos y cierres.
