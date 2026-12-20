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
`{ fecha, tareas: [{ id, nombre, franja, importante, hecha }] }`: las tareas que tocaban ese día de la semana, con una copia del nombre y de si era importante, para que cambiar la rutina después no reescriba el pasado. Las marcas del día (`datos.hechas[fecha]`) se pasan aquí y se borran de `hechas`. Detalles en `docs/datos.md`.

## Estado de un día (`estadoDia`)
- `sinTareas`: ese día no había ninguna tarea.
- `cumplido`: todas las tareas hechas.
- `fallado`: falta alguna, aunque solo sea una normal (es lo que pide la especificación: día incompleto = fallado).
- El estado **no se guarda**, se calcula desde las tareas. La racha (paso 7) se calculará aparte con el criterio decidido: un día suma si todas las **importantes** están hechas. Por eso cada fila del historial muestra también «importantes X de Y».

## Pantalla Historial
- Cuarta pestaña de la barra. Lista de días cerrados, del más reciente al más antiguo, con fecha, «hechas de total · importantes», y la etiqueta de estado (Cumplido en negro, Fallado en rojo, Sin tareas en suave).
- Tocar un día abre una hoja con sus tareas: las hechas con marca y las que faltaron con borde rojo.
- Sin días cerrados: mensaje «Todavía no hay días cerrados».
- No hay forma de editar un día cerrado: la pantalla es solo de lectura.

## Pruebas
Con `window.__ahoraPrueba = '2026-12-25T01:01'` y `cerrarDiasPasados()` en la consola del navegador se pueden simular cierres (ver `docs/hoy.md`).

## Pendiente
Calendario del mes con los días de color, racha y gráficas (paso 7); días libres (paso 5), que se guardarán en el día cerrado.
