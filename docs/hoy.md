# Pantalla Hoy (la cadena de tareas)

Implementada en la 0.3.0 (`pantallaHoy` y funciones cercanas en `app/app.js`). Estas son las reglas.

## El día
- El día de la app va de **01:00 a 01:00**. Entre las 00:00 y las 01:00 todavía cuenta como el día anterior (`diaLogico`). La clave del día es la fecha de ese día, `AAAA-MM-DD` (`claveDia`).
- Franjas (`FRANJAS`, con `desde` = hora de inicio): mañana desde las 6, tarde desde las 14, noche desde las 20 hasta la 01:00. De 01:00 a 06:00 no hay franja activa (`indiceFranja` devuelve -1) y no toca nada. Las 14:00 son provisionales.
- `estadoHoy()` calcula todo lo que la pantalla necesita: tarea actual, siguientes, hechas, próxima franja y recuentos.

## La cadena
- Entre las tareas del día (las que incluyen el día de la semana de hoy), solo se ven las de la **franja actual y las anteriores**. Las de franjas futuras aparecen cuando llega su hora.
- Las visibles se ordenan por franja y, dentro de ella, por `orden` (el que el usuario fija en Rutina con «Ordenar»). La primera sin hacer **de la franja en curso** es la **actual**; las demás de esa franja quedan en «Después», bloqueadas.
- **Atrasadas (0.11.2):** si al cambiar de franja queda algo sin hacer de una franja anterior (por ejemplo, abrir la app a las 15:00 con la cama de la mañana sin hacer), pasa a un apartado **«Atrasadas»**, arriba del todo, con icono de reloj y su botón «Hecha». **No bloquea**: la tarea actual es siempre la de la franja en curso y «Después» sigue a esa tarea (`estadoHoy` devuelve `atrasadas`, `actual` y `siguientes`). Las atrasadas siguen contando para el día y para las importantes pendientes, y se marcan y deshacen como cualquier otra. Si en la franja en curso no queda nada pero sí atrasadas, se ve la tarjeta «Sin más tareas por ahora». Antes de la 0.11.2 una tarea atrasada era la actual y bloqueaba la cadena.
- **Hacer las cosas en otro orden** (0.3.2): cada tarea de «Después» (y de «Atrasadas») lleva un botón «Hecha» para darla por hecha sin completar antes la actual, que sigue pendiente. Es la salida para los días en que el orden real no es el de la lista (desayunar sin lavarse los dientes, o al revés). Solo vale para tareas ya visibles: una de una franja que aún no ha llegado no se puede marcar (`completarTarea` lo comprueba por dentro: solo acepta la actual o una de `siguientes`). La cadena sigue marcando cuál toca ahora; esto solo permite saltarse el orden con un gesto deliberado.

## Qué se ve
- Cabecera con el título, la fecha del día y el «?».
- Progreso: «2 de 5 tareas» con una barra, y a la derecha cuántas **importantes** quedan («2 importantes pendientes»); al terminarlas pasa a «Importantes hechas». Cuenta todas las tareas del día, también las de franjas que aún no han llegado.
- «Atrasadas» (0.11.2): arriba de la tarjeta, las tareas sin hacer de franjas que ya pasaron.
- **«Ahora»** (0.11.3): título sobre la tarjeta de la tarea actual, para separarla de «Atrasadas» y de «Después».
- Tarjeta de la tarea actual, grande, con la franja, el nombre, **puntos de progreso de la franja** (0.11.4: relleno = hecha, grande = la de ahora, hueco = pendiente), la línea «Después: siguiente tarea» (o «Es la última de esta franja») y el botón «Hecho». Si es importante, la tarjeta es **negra** y lleva la etiqueta «Importante»; las normales son claras.
- «Después»: las siguientes de la franja en curso, bloqueadas (candado), con su botón «Hecha». «Hechas»: las completadas (marca y texto tachado).
- Mensajes cuando no hay tarea actual: «Tu rutina está vacía» (con botón a Rutina), «Hoy no tienes tareas», «Aún no toca nada», «Todo hecho por ahora» y «Día completado».

## Cabecera de la tarjeta (0.5.2)
Icono y nombre de la franja a la izquierda; a la derecha, «Importante» cuando corresponde. Desde la 0.11.2 la tarjeta ya no lleva «Atrasada», porque las atrasadas tienen su propio apartado.

## Días libres (0.5.0, dos tipos desde 0.6.0)
- **Sin trabajo** (`estadoHoy().sinTrabajo`): las tareas «solo días de trabajo» no cuentan ni aparecen; se muestra la banda «Día sin trabajo» y el resto de la cadena funciona y cuenta como siempre.
- **Libre de tareas** (`estadoHoy().libre`): no hay tareas, ni progreso ni cadena; una tarjeta «Día libre de tareas» lo dice. No cuenta como fallo ni acierto.
Ver `docs/libres.md`.

## Resumen de la semana, aviso de copia y tareas en pausa (0.10.0)
- **Lunes:** `tarjetaSemana` muestra «Tu semana pasada»: siete círculos (L M X J V S D) con el estado de cada día cerrado de la semana anterior (negro cumplido, rojo fallado, contorno libre de tareas, vacío sin datos), «Cumpliste N de M días» y la tarea que más falló. Como en las estadísticas, solo cuentan los días cumplidos o fallados. Debajo, hasta tres líneas con el **motivo y la nota** de los días de esa semana que los tengan («Lunes, Cansancio, «nota…»», con la nota recortada a 70 caracteres; 0.11.0). «Entendido» la oculta (`dailysil.semana.vista` = ese lunes). No sale si la semana anterior no tiene días cumplidos ni fallados.
- **Aviso de copia:** al final de Hoy, una fila «Guarda una copia» que lleva a `#/copia` (`avisoDeCopia`). Sale con 30 días o más sin copia, o, si nunca se hizo una, cuando hay al menos 7 días de historial. «Luego» la aplaza 7 días (`dailysil.copia.aviso`). No sale con la app vacía.
- **Tareas en pausa:** una tarea con `pausadaDesde` no aparece desde esa fecha (`estaPausada`, dentro de `tareasDelDia`). Si **todas** están pausadas, Hoy muestra «Tus tareas están en pausa» con un botón a Rutina.

## Marcar y deshacer
- «Hecho» guarda **al instante** (`datos.hechas`). La tarjeta sale hacia un lado, entra la siguiente y la barra de progreso se mueve desde donde estaba. Un doble toque marca una sola tarea.
- Aparece el aviso «Tarea hecha» con el botón «Deshacer» (4,5 s), también al marcar una tarea de «Después». Funciona mientras el día sigue abierto (`deshacerTarea`).
- **Marcar fuera de orden:** cada tarea de «Después» lleva a la derecha un botón «Hecha» (píldora con marca y texto, de 48 px de alto; hasta la 0.11.0 era solo un círculo con una marca, que no se entendía). La actual sigue pendiente.
- **Deshacer cualquier tarea de hoy (0.11.1):** cada tarea de «Hechas» lleva un botón «Deshacer» que la devuelve a pendiente, sea cual sea el orden en que se marcó, mientras el día no se cierre. Es la forma de corregir un toque equivocado después de que desaparezca el aviso.

## Recarga automática
`vigilarLaHora` revisa cada 15 s, y al volver a la app, si cambió el día o la franja (por ejemplo a las 14:00 o a la 01:00) y recarga la pantalla sola. No lo hace con una ventana abierta.

## Datos
`datos.hechas` es `{ 'AAAA-MM-DD': [id, id, ...] }` con las tareas completadas cada día, en el orden en que se hicieron. Ver `docs/datos.md`. En el paso 4 estos datos pasarán al historial de días cerrados.

## Probar con otra hora
En la consola del navegador: `window.__ahoraPrueba = '2026-12-21T15:30'; render();`. Solo es para pruebas; al recargar la página se pierde y vuelve la hora real.
