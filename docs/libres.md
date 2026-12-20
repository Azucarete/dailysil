# Días libres y vacaciones

Implementado en la 0.5.0 (`esLibre`, `tareasDelDia`, `agregarLibres`, `quitarLibres`, `pantallaLibres` en `app/app.js`).

## Qué es un día libre
Un día en que no se trabaja o se está de vacaciones. Se declara por rangos (un solo día es un rango de un día).
- **No cuenta como fallo ni como acierto**, ni rompe ni suma la racha (paso 7), y sale aparte en las gráficas.
- Las tareas con **«Solo días de trabajo»** no aparecen ese día. Las demás siguen apareciendo y la cadena funciona igual: se pueden hacer, pero no cambian el resultado del día. Es lo decidido con el usuario («desaparece "ir a trabajar" pero sigues con ducha y cama»).

## Cuándo se pueden declarar
Solo **para hoy o para días futuros**. Nunca para días pasados, para que no sirva para tapar un día fallado.
- **El día de hoy solo se puede declarar libre antes de las 12:00** (`HORA_LIMITE_HOY`, `puedeDeclararHoy`), decidido con el usuario en la 0.5.1: pasada esa hora «sería trampearlo». Entre las 00:00 y la 01:00 todavía es el día anterior, así que cuenta como tarde y tampoco se puede (sin rendija a medianoche).
- Pasadas las 12:00, el botón «Hoy es día libre» se desactiva («Para hoy, solo hasta las 12:00») y el formulario empieza en mañana. Un rango que empieza hoy también se rechaza.
- Quitar un día libre de hoy sí se puede a cualquier hora (hace el día más estricto, no menos).
Un día ya cerrado no se toca: su marca de libre queda guardada en el historial (`libre: true`).

## Cómo se guarda
`datos.libres`: lista de rangos `{ desde, hasta }` (claves `AAAA-MM-DD`, ambos incluidos), siempre ordenados y sin solapes (`normalizarLibres` une los que se tocan o se pisan). Al cerrar un día se copia al historial como `libre: true` y, cuando un rango entero ya ha pasado, se borra de la lista (`cerrarDiasPasados`). Detalles en `docs/datos.md`.

## Validaciones (`agregarLibres`)
- Las dos fechas deben ser válidas (no vale `30/02`).
- `desde` no puede ser anterior a hoy, y si es hoy, solo antes de las 12:00; `hasta` no puede ser anterior a `desde`.
- Como máximo un año seguido.

## Pantalla
- Se llega desde **Rutina**, con una fila «Días libres» que resume lo próximo («Ahora: 21 al 28 dic» o «Próximo: ...»). No es una pestaña de la barra: la pestaña Rutina sigue marcada.
- Arriba, **«Hoy es día libre»** (un toque; desactivado si hoy ya lo es) y un formulario **Desde / Hasta** con selector de fecha del sistema. Si «Desde» pasa de «Hasta», este se ajusta solo.
- Debajo, **Programados**: los rangos que no han terminado (los en curso llevan «En curso»), cada uno con **Quitar** (se pulsa dos veces; la segunda pulsación pide «Confirmar» durante 3 segundos).
- Al añadir o quitar sale un aviso, y el rango recién añadido se resalta (aunque se haya unido a otro).
- Mientras se está en esta pantalla, la app no se redibuja sola al cambiar la franja o cerrar un día, para no borrar lo que se escribe (`hayFormularioAbierto`).

## Día libre, fin de semana y día sin tareas
Son cosas distintas. Un **día libre** se declara. Un **día sin tareas** es un día en que la rutina no tiene nada (por ejemplo, un sábado si ninguna tarea tiene marcado el sábado): sale como «Sin tareas», en gris suave, y tampoco cuenta como fallo ni acierto. Los sábados y domingos son «sin tareas» salvo que alguna tarea los incluya; no hace falta declararlos libres. La diferencia es que un día libre se declara a propósito y además oculta las tareas «solo días de trabajo» de ese día.

## En las demás pantallas
- **Hoy**: una banda «Día libre · No cuenta como fallo ni acierto» arriba. Si no queda ninguna tarea, el mensaje lo dice.
- **Historial**: etiqueta «Libre» (contorno gris), fila «Día libre · X de Y», calendario con contorno gris y, en el detalle, las tareas hechas con marca y las no hechas en gris (no en rojo). El calendario marca también los días libres **programados** que aún no han llegado. El resumen del mes añade «N libres».

## Pruebas
Con `window.__ahoraPrueba` y `agregarLibres('2026-12-22', '2026-12-28')` en la consola se pueden simular rangos y cierres.
