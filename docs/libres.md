# Días libres y vacaciones

Implementado en la 0.5.0 (`esLibre`, `tareasDelDia`, `agregarLibres`, `quitarLibres`, `pantallaLibres` en `app/app.js`).

## Qué es un día libre
Un día en que no se trabaja o se está de vacaciones. Se declara por rangos (un solo día es un rango de un día).
- **No cuenta como fallo ni como acierto**, ni rompe ni suma la racha (paso 7), y sale aparte en las gráficas.
- Las tareas con **«Solo días de trabajo»** no aparecen ese día. Las demás siguen apareciendo y la cadena funciona igual: se pueden hacer, pero no cambian el resultado del día. Es lo decidido con el usuario («desaparece "ir a trabajar" pero sigues con ducha y cama»).

## Cuándo se pueden declarar
Solo **para hoy o para días futuros**. Nunca para días pasados, para que no sirva para tapar un día fallado. Declarar el día de hoy está permitido aunque ya haya tareas sin hacer (lo decidió el usuario: «antes o el mismo día»).
Un día ya cerrado no se toca: su marca de libre queda guardada en el historial (`libre: true`).

## Cómo se guarda
`datos.libres`: lista de rangos `{ desde, hasta }` (claves `AAAA-MM-DD`, ambos incluidos), siempre ordenados y sin solapes (`normalizarLibres` une los que se tocan o se pisan). Al cerrar un día se copia al historial como `libre: true` y, cuando un rango entero ya ha pasado, se borra de la lista (`cerrarDiasPasados`). Detalles en `docs/datos.md`.

## Validaciones (`agregarLibres`)
- Las dos fechas deben ser válidas (no vale `30/02`).
- `desde` no puede ser anterior a hoy; `hasta` no puede ser anterior a `desde`.
- Como máximo un año seguido.

## Pantalla
- Se llega desde **Rutina**, con una fila «Días libres» que resume lo próximo («Ahora: 21 al 28 dic» o «Próximo: ...»). No es una pestaña de la barra: la pestaña Rutina sigue marcada.
- Arriba, **«Hoy es día libre»** (un toque; desactivado si hoy ya lo es) y un formulario **Desde / Hasta** con selector de fecha del sistema. Si «Desde» pasa de «Hasta», este se ajusta solo.
- Debajo, **Programados**: los rangos que no han terminado (los en curso llevan «En curso»), cada uno con **Quitar** (se pulsa dos veces; la segunda pulsación pide «Confirmar» durante 3 segundos).
- Al añadir o quitar sale un aviso, y el rango recién añadido se resalta (aunque se haya unido a otro).
- Mientras se está en esta pantalla, la app no se redibuja sola al cambiar la franja o cerrar un día, para no borrar lo que se escribe (`hayFormularioAbierto`).

## En las demás pantallas
- **Hoy**: una banda «Día libre · No cuenta como fallo ni acierto» arriba. Si no queda ninguna tarea, el mensaje lo dice.
- **Historial**: etiqueta «Libre» (contorno gris), fila «Día libre · X de Y», calendario con contorno gris y, en el detalle, las tareas hechas con marca y las no hechas en gris (no en rojo). El calendario marca también los días libres **programados** que aún no han llegado. El resumen del mes añade «N libres».

## Pruebas
Con `window.__ahoraPrueba` y `agregarLibres('2026-12-22', '2026-12-28')` en la consola se pueden simular rangos y cierres.
