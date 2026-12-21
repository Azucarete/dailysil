# Cierre de día e historial

Implementado en la 0.4.0 (`cerrarDia`, `cerrarDiasPasados`, `estadoDia`, `pantallaHistorial` en `app/app.js`).

## Cuándo se cierra un día
- El día de la app va de 01:00 a 01:00 (ver `docs/hoy.md`). Cuando llega la 01:00, el día que acaba de terminar se cierra.
- `cerrarDiasPasados()` cierra **todos** los días ya terminados que siguen abiertos. Se llama: al abrir la app (antes de dibujar), cada 15 s y al volver a la app (`vigilarLaHora`), y tras recargar con arrastrar para actualizar. Así un día se cierra casi a la hora; si la app estaba cerrada, se cierra al abrirla.
- `datos.cerradoHasta` guarda la fecha del último día cerrado; se cierran los días posteriores a esa fecha y anteriores al día de hoy. Es idempotente: no duplica días.
- **Días en que no se abre la app:** al abrirla, cada uno de esos días se cierra con todas sus tareas sin hacer (fallado), porque lo que se busca es constancia. Se calculan con la rutina tal como está en ese momento.
- La primera vez no inventa días anteriores: solo cierra los que ya tenían marcas guardadas (de la 0.3.x) y deja `cerradoHasta` en ayer.
- Protecciones: como mucho se cierra un año hacia atrás (por si el reloj del móvil se descontrola) y si el reloj va hacia atrás no se reabre ni se borra nada.
- Al cerrar se avisa con un aviso breve («Día cerrado: quedó incompleto» o «3 días cerrados»), salvo que haya una ventana abierta.

## Qué se guarda de cada día
`{ fecha, tareas: [{ id, nombre, franja, importante, hecha }], libre?: true }`: las tareas que tocaban ese día de la semana, con una copia del nombre y de si era importante, para que cambiar la rutina después no reescriba el pasado. Las marcas del día (`datos.hechas[fecha]`) se pasan aquí y se borran de `hechas`. Detalles en `docs/datos.md`.

## Estado de un día (`estadoDia`)
- `libre`: día **libre de tareas** (0.6.0; en la 0.5.x, cualquier día libre); neutro, no cuenta como fallo ni como acierto. Tiene prioridad sobre los demás estados. Ver `docs/libres.md`.
- `sinTareas`: ese día no había ninguna tarea.
- `cumplido`: todas las tareas hechas. Un día **sin trabajo** entra aquí o en `fallado` como cualquier otro.
- `fallado`: falta alguna, aunque solo sea una normal (es lo que pide la especificación: día incompleto = fallado).
- El estado **no se guarda**, se calcula desde las tareas. La racha (0.7.0, ver `docs/estadisticas.md`) se calcula aparte: un día suma si todas las **importantes** están hechas; los días `libre`, `sinTareas` y los que no tienen importantes ni suman ni rompen. Por eso cada fila del historial muestra también «importantes X de Y».

## Pantalla Historial
- Cuarta pestaña de la barra. Se organiza **por meses** (`seccionMes`): arriba el calendario del mes y debajo la lista de los días cerrados de ese mes, del más reciente al más antiguo.
- **Calendario** (0.4.1): cuadrícula de lunes a domingo. Día cumplido en negro, fallado en rojo, sin tareas en gris suave, libre de tareas con contorno gris continuo, sin trabajo programado con contorno discontinuo (solo mientras no ha llegado), hoy con contorno oscuro y los demás (futuros o anteriores al primer cierre) en gris sin marca. Los días cerrados son botones que abren el detalle. Encima, el mes con flechas: «anterior» se desactiva en el primer mes con datos y «siguiente» en el mes actual. Debajo, un resumen del mes («12 cumplidos, 6 fallados»).
- El mes que se ve (`mesVisto`) se guarda solo mientras se está en Historial: al salir y volver, arranca en el mes actual.
- **Lista**: cada día con fecha corta, «hechas de total, importantes X de Y» y su etiqueta de estado (Cumplido en negro, Fallado en rojo, Sin tareas en suave).
- Tocar un día, en el calendario o en la lista, abre una hoja con sus tareas: las hechas con marca y las que faltaron con borde rojo.
- **Leyenda** (0.5.1): bajo el calendario, una línea con el significado de cada color: Cumplido, Fallado, Libre de tareas, Sin tareas y Sin trabajo (programado); ocupa dos líneas. Hoy no lleva, se entiende solo.
- Sin días cerrados: el calendario se ve igual, con las flechas desactivadas y «Ningún día cerrado este mes».
- **Notas (0.10.0):** al final de la hoja de un día hay un campo «Nota del día» (hasta 200 caracteres, con contador) y «Guardar nota» (`bloqueNota`). Es lo único editable de un día cerrado: no cambia lo hecho ni lo fallado. Vaciar el campo y guardar borra la nota. La lista de días añade «, con nota» al detalle del día y se actualiza al guardar. El texto se guarda y se muestra siempre como valor del campo, nunca como marcado.
- **Motivo (0.11.0):** en la hoja de un día **fallado**, encima de la nota, «¿Por qué fallaste?» con siete botones (Cansancio, Enfermedad, Viaje, Trabajo, Imprevisto, Olvido, Desgana; `bloqueMotivo`). Se elige uno con un toque (se guarda al instante, con el aviso «Motivo guardado») y volver a tocarlo lo quita. La fila de la lista lo muestra («, Cansancio» tras el detalle del día) y Estadísticas cuenta los de cada año. Un día cumplido no ofrece motivo.
- No hay forma de editar lo hecho o lo fallado de un día cerrado.

## Pruebas
Con `window.__ahoraPrueba = '2026-12-25T01:01'` y `cerrarDiasPasados()` en la consola del navegador se pueden simular cierres (ver `docs/hoy.md`).

## Pendiente
La racha y las estadísticas del año ya están (0.7.0, `docs/estadisticas.md`); se llega desde la fila «Estadísticas» que hay al principio de esta pantalla. Las gráficas por franja (comparar mañana, tarde y noche) quedan como idea para más adelante.
