# DailySil: especificación

## Objetivo
App personal para el móvil que recuerda cada día las tareas de la rutina (lavarse los dientes, hacer la cama, ir a trabajar...) y **no deja avanzar a la siguiente hasta completar la anterior**. Sirve para crear hábito y, a final de año, tener un historial con gráficas de lo que se ha cumplido y lo que no.

- Usuario: solo yo, de momento.
- Dispositivo: iPhone. Se usa casi siempre en el móvil.
- Nombre: DailySil.

## Funciones imprescindibles (versión 1)
1. **Tareas diarias en cadena.** Se ve la tarea actual; la siguiente no se desbloquea hasta completar la anterior. Excepción decidida con el usuario (0.3.2): una tarea de «Después» puede marcarse como hecha sin completar la actual, para los días en que el orden real es otro; la actual sigue pendiente.
2. **Tareas por día de la semana.** Cada tarea indica en qué días aparece (por ejemplo, ir a trabajar solo de lunes a viernes).
3. **Franjas del día.** Mañana (6:00 a 14:00), tarde (14:00 a 20:00) y noche (20:00 a 01:00 como muy tarde). Cada tarea pertenece a una franja. Las 14:00 son **provisionales** (es la hora a la que sale del trabajo) y pueden cambiar; los horarios están en la lista `FRANJAS` de `app/app.js` y en el texto de ayuda `AYUDAS.tarea`.
4. **Importante o normal.** Cada tarea se marca con una de las dos. Las importantes se ven de forma muy clara y son las que "sí o sí" hay que hacer.
5. **Tareas semanales fijas.** Son tareas con un único día de la semana asignado (es la misma función que el punto 2, no necesita un tipo aparte).
6. **Orden fijo pero editable.** Yo decido el orden y puedo cambiarlo cuando mi rutina cambie.
7. **Cierre de día.** Si no se completa todo, el día queda cerrado y se marca como fallado. No se puede marcar nada de un día ya pasado (para no hacer trampa).
8. **Historial.** Se guarda cada día: qué tareas se hicieron y cuáles no.
9. **Días libres y vacaciones.** Se declaran **antes** o el mismo día (hoy, solo hasta las 12:00), nunca después. Se puede marcar un día suelto o un rango, y hay **dos tipos**:
   - **Sin trabajo** (vacaciones, días sin ir a trabajar): desaparecen las tareas «solo días de trabajo» y el resto de la rutina **cuenta como siempre**, para acierto o fallo.
   - **Libre de tareas** (un día para uno mismo): sin rutina; **no cuenta como fallo ni como acierto** y sale aparte en las gráficas.
10. **Presión visible.** Pantalla de inicio con las tareas importantes pendientes y la racha de días seguidos; los días fallados se ven en rojo en el calendario y no se pueden cambiar.

## Funciones para más adelante
- Estadísticas y gráficas anuales: **ya están** el porcentaje de cumplimiento, las rachas, las tareas que más se fallan y la comparación por mes (0.7.0). Falta la comparación por franja. **Las gráficas incluyen todas las tareas, importantes y normales**, y permiten distinguirlas entre sí; no solo salen las importantes.
- Copia de seguridad: **hecha** (0.8.0): guardar y restaurar un archivo con los datos, y borrar el historial de prueba conservando rutina y días libres.
- Tema oscuro: **hecho** (0.12.0), con elección Auto, Claro u Oscuro en Más > Apariencia.
- Animación de inicio: **hecha** (0.12.0), al abrir la app de cero (icono y nombre en el centro, luego Hoy).

## Lo que NO haremos
- Bloquear el móvil o impedir usar otras apps: iOS no lo permite.
- Avisos a horas programadas desde la propia app: una web instalada en iPhone no puede hacerlo de forma fiable.
- Marcar tareas o días ya pasados.
- Sincronizar con otros dispositivos o cuentas (los datos están solo en el móvil).

## Decisiones tomadas
| Tema | Decisión |
|------|----------|
| Tipo de app | Web app instalable (PWA), como Buschedule. Sin App Store. |
| Tecnología | HTML, CSS y JavaScript planos, sin frameworks ni compilación. |
| Datos | En el propio móvil (`localStorage`). Sin servidor, sin cuentas. |
| Idioma | Español. |
| Estilo | Referencia Bevel (`refero-styles/bevel-c0717d1a.md`). Sin emojis; iconos SVG propios. Detalles en `docs/diseno.md`. |
| Actualizaciones | Partió del sistema de Buschedule. Desde la 0.12.4 la app abre siempre de la copia guardada y las versiones nuevas llegan al subir `CACHE` en `sw.js` (ver `docs/actualizaciones.md`). |
| Presión | Sin bloqueo: pantalla de tarea única, importantes muy visibles, racha, calendario con días fallados. |
| Avisos | Ninguno: el usuario abre la app a diario (decidido el 2026-12-20, sin atajo de iPhone). |

## Decisiones del paso 3 (tomadas el 2026-12-20)
- **Tareas de otras franjas:** una tarea aparece en la pantalla Hoy cuando llega su franja. Por la mañana solo se ven las tareas de la mañana; las de tarde y noche aparecen a su hora.
- **Cierre del día:** a la 01:00 (fin de la franja de noche). A esa hora, lo no completado queda como fallado y no se puede cambiar.
- **Racha:** un día suma a la racha de días seguidos si se completan **todas las tareas importantes**, aunque se falle alguna normal. Las gráficas y el historial incluyen siempre todas las tareas, importantes y normales.

## Decisiones del paso 4 (2026-12-20)
- **Días sin abrir la app:** al abrirla de nuevo, cada día pasado se cierra con todas sus tareas sin hacer (fallado). Lo que se busca es constancia.
- **Estado del día:** cumplido (todo hecho) o fallado (falta algo, aunque sea una normal); la racha, aparte, solo mira las importantes. El historial muestra «importantes X de Y» en cada día.
- **Historial:** nueva pestaña con la lista de días cerrados y su detalle, de solo lectura.

## Decisiones del paso 5 (2026-12-20)
- **Dos tipos de día libre** (corregido el mismo día por el usuario; la 0.5.x los trataba como uno solo y neutro). «Sin trabajo» cuenta como cualquier día salvo que desaparecen las tareas «solo días de trabajo». «Libre de tareas» no tiene rutina y no cuenta como fallo ni como acierto. Si un día es de los dos tipos, gana «libre de tareas».
- **Solo hoy o el futuro**, nunca días pasados. El día de hoy, solo antes de las 12:00 (para los dos tipos).
- **Dónde:** pantalla «Días libres», dentro de «Más» (desde la 0.9.0), con dos botones rápidos para hoy (uno por tipo) y un formulario Desde/Hasta con selector de tipo para varios días.
- Fines de semana: si ninguna tarea los incluye, son días «sin tareas» (neutros), no días libres.
- Se puede **quitar** un día programado (con doble confirmación). Los que ya pasaron quedan en el historial.

## Dudas abiertas
- **Tareas de una franja ya pasada (decidido el 2026-12-20, 0.11.2):** pasan a un apartado «Atrasadas», arriba del todo, y no bloquean la cadena. La tarea actual es siempre la de la franja en curso y «Después» sigue a esa tarea. Antes (0.3.0 a 0.11.1) una atrasada era la tarea actual y bloqueaba la cadena hasta el cierre del día.
- Limitación aceptada: si cambio la hora del móvil puedo engañar a la app. No se puede evitar en una web.

## Decisiones del paso 9 (2026-12-20)
- **Barra inferior:** Hoy, Rutina, Historial y **Más**. Más reúne lo que no se usa a diario (Días libres, Copia de seguridad y Novedades); Rutina queda solo con las tareas.
- **Icono definitivo:** la cadena de tareas (hecho, el que toca, bloqueado). Ver `docs/diseno.md`.
- **Sin atajo de iPhone** para abrir la app por la mañana: el usuario la abre a diario por su cuenta.

## Decisiones de la 0.10.0 (2026-12-20)
- **Aviso de copia de seguridad** en Hoy tras un mes sin copia (o una semana de historial sin ninguna). «Luego» lo aplaza una semana.
- **Resumen semanal** los lunes: días cumplidos y fallados de la semana anterior y la tarea que más falló.
- **Estadísticas por franja del día** (mañana, tarde y noche), solo con datos de al menos dos franjas.
- **Pausar tareas:** una tarea pausada deja de tocar **desde mañana** (nunca desde hoy, para no poder quitar lo no hecho), conserva su historial y se reactiva cuando se quiera.
- **Notas en días cerrados:** hasta 200 caracteres por día. Es la única excepción a «un día cerrado no se puede modificar» y no altera lo hecho ni lo fallado.
- **Hoy se queda como cadena (decidido el 2026-12-20, 0.11.1):** se descartó una vista de lista libre porque quitaría la fricción que hace útil a la app. Para los días en que el orden real es otro, el botón «Hecha» de «Después» marca fuera de orden (ahora con texto, para que se vea) y «Deshacer», en cada tarea de «Hechas», permite corregir cualquier marca de hoy, no solo la última.
- **Estadísticas rediseñadas (0.11.0):** círculo grande con el cumplimiento del año, columnas por mes y por día de la semana, círculos por franja y una tarjeta por apartado. Nuevo dato «Importantes hechas» (días con todas las importantes hechas sobre días con alguna importante). Los gráficos usan siempre escala de 0 a 100.
- **Motivos de fallo (0.11.0):** en un día fallado se puede elegir un motivo entre siete fijos, más la nota libre. Se eligió una lista fija y no texto libre para poder contarlos en Estadísticas («Por qué fallas»). No cambia lo hecho ni lo fallado. El resumen del lunes muestra el motivo y la nota de la semana pasada.
- **Borrar o quitar el día de hoy a una tarea vale desde mañana (0.10.1):** hoy sigue contando hasta el cierre, igual que pausar. Se decidió así porque, si no, a las 23:30 se podía borrar lo que no se había hecho y el día salía cumplido. Corregir un nombre u otros cambios que no quitan la tarea de hoy siguen siendo inmediatos.
- **Revisión de seguridad y cumplimiento** (ver `docs/seguridad.md`): política de seguridad de contenido, datos depurados al cargar, almacenamiento a prueba de fallos y corrección de una contaminación de prototipos con una copia manipulada.

## Decisiones de la 0.12 (2026-12-21)
- **Modo oscuro** con elección Auto (sigue al iPhone, por defecto), Claro u Oscuro, en Más > Apariencia. La tarjeta de la tarea importante, que en claro es negra, en oscuro es gris oscuro con la etiqueta «Importante»; se descartó una tarjeta blanca (ocupaba demasiado) y un borde claro (no gustó).
- **Animación de inicio** al abrir la app de cero (icono y nombre en el centro, luego Hoy), una vez por sesión y no con «Reducir movimiento». Más **pantallas de arranque de iPhone** de un color para todos los tamaños, contra el destello al abrir.
- **La app abre de la copia guardada** (0.12.4), porque con «primero la red» la apertura era irregular según la señal. Coste aceptado: tras una actualización, la primera apertura enseña un momento la versión anterior.
- **Versión 1.0.0 en enero de 2027**, al empezar el uso real (después de borrar el historial de prueba).
