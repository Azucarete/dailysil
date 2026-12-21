/* DailySil: aplicación. Versión 0.12.5 = tarjeta con imagen al compartir el enlace de la app. */
const APP_VERSION = '0.12.5'; // súbelo con cada versión nueva (junto con CACHE en sw.js)

/* Novedades que se muestran al actualizar y en la pantalla «Novedades». TODA versión añade su entrada. */
const NOVEDADES = {
  '0.12.5': [
    'Al compartir el enlace de la app (por WhatsApp, Telegram...) ahora sale una tarjeta con su nombre y dos pantallas, en vez de solo texto. La app en sí no cambia.',
  ],
  '0.12.4': [
    'La app abre ahora al instante, desde lo que ya tiene guardado en el móvil, sin depender de la señal. Así la apertura y la animación de inicio son siempre igual de fluidas. Las versiones nuevas se siguen descargando solas y la app se recarga una vez para estrenarlas.',
  ],
  '0.12.3': [
    'Animación de inicio arreglada: ya no sale primero un cuadrado vacío ni el nombre va por detrás del icono. El icono está ahora dibujado dentro de la página, así que aparece a la vez que el texto, como un solo bloque.',
  ],
  '0.12.2': [
    'Sin destello blanco al abrir: el iPhone enseña ahora una pantalla del color de la app (clara u oscura) mientras carga, para todos los modelos de iPhone. Para verla hay que quitar la app de la pantalla de inicio y volver a añadirla.',
    'La tarjeta de la tarea importante en modo oscuro ya no lleva borde: queda en gris oscuro, con la etiqueta «Importante».',
  ],
  '0.12.1': [
    'Animación de inicio más limpia: el icono y el nombre salen siempre a la vez, y se reduce el destello blanco al abrir la app con el modo oscuro.',
    'En modo oscuro, la tarjeta de la tarea importante ya no es blanca: es gris oscuro, con la etiqueta «Importante», para que destaque sin ocupar tanta pantalla.',
  ],
  '0.12.0': [
    'Modo oscuro: en Más, el bloque «Apariencia» te deja elegir Auto (sigue al iPhone), Claro u Oscuro.',
    'Al abrir la app de cero sale una pequeña animación con el icono y el nombre antes de mostrar Hoy. No sale si tienes activado «Reducir movimiento» en el iPhone.',
  ],
  '0.11.4': [
    'La tarjeta de la tarea de ahora tiene menos hueco vacío: unos puntitos te dicen en qué tarea de la franja vas (relleno = hecha, grande = la de ahora) y debajo ves cuál es la siguiente.',
  ],
  '0.11.3': [
    'En Hoy, la tarea de la franja en curso lleva ahora el título «Ahora», para distinguirla bien de «Atrasadas» y de «Después».',
    'Quité el punto medio (·) que separaba palabras en varios textos de la app (resumen del lunes, Historial, calendario y Estadísticas) y lo cambié por comas y dos puntos.',
  ],
  '0.11.2': [
    'Cuando cambia la franja, lo que te quedó sin hacer de la anterior pasa a un apartado «Atrasadas» arriba del todo. Ya no te bloquea: la tarea grande es siempre la de la franja en curso, y «Después» sigue a esa tarea.',
    'Puedes marcar las atrasadas con su botón «Hecha» cuando quieras. Siguen contando para el día y las importantes siguen sumando como pendientes.',
  ],
  '0.11.1': [
    'Las tareas de «Después» tienen ahora un botón «Hecha» con texto, para que se vea claro que puedes marcarlas sin esperar su turno.',
    'Las tareas de «Hechas» tienen un botón «Deshacer»: si te equivocas al pulsar, puedes desmarcar cualquiera de hoy, no solo la última.',
  ],
  '0.11.0': [
    'Estadísticas rediseñadas: un círculo grande con tu cumplimiento del año, columnas por mes y por día de la semana, círculos para mañana, tarde y noche, y cada apartado en su propia tarjeta.',
    'Nuevo dato: «Importantes hechas», el porcentaje de días en que hiciste todas las importantes, aunque fallaras alguna normal.',
    'Motivos de fallo: en un día fallado del Historial puedes elegir por qué fallaste (cansancio, viaje, enfermedad...). En Estadísticas, «Por qué fallas» cuenta los motivos del año.',
    'El resumen de los lunes muestra ahora el motivo y la nota de los días de la semana pasada.',
  ],
  '0.10.2': [
    'Más cuidado al actualizar: si llega una versión nueva mientras escribes (una nota, el nombre de una tarea) o tienes una ventana abierta, la app espera a que termines antes de recargarse. Antes podía perderse una nota a medias.',
  ],
  '0.10.1': [
    'Si borras una tarea, o le quitas el día de hoy, el cambio vale desde mañana: hoy sigue contando hasta que cierre el día. Así no se puede quitar lo que no se hizo.',
    'Al borrar una tarea que toca hoy, la lista de Rutina ya no la muestra, pero Hoy la mantiene hasta el cierre.',
  ],
  '0.10.0': [
    'Aviso de copia de seguridad: si pasa un mes sin guardar una copia, Hoy te lo recuerda. «Luego» lo aplaza una semana.',
    'Los lunes, Hoy muestra un resumen de la semana anterior: qué días cumpliste, cuáles fallaste y la tarea que más fallaste.',
    'Estadísticas por franja del día: cuánto cumples por la mañana, por la tarde y por la noche.',
    'Pausar una tarea: en su ficha, «Pausar tarea» la quita de Hoy desde mañana sin perder su historial. La reactivas cuando quieras.',
    'Notas en días cerrados: en el detalle de un día puedes escribir una nota (por ejemplo, «estuve enfermo»). La nota no cambia lo hecho ni lo fallado.',
    'Más seguridad: la app solo carga lo suyo, avisa si el móvil no deja guardar y se protege de datos dañados. Un archivo de copia con datos manipulados ya no puede alterar el funcionamiento de la app.',
  ],
  '0.9.1': [
    'La leyenda del calendario del Historial se reparte siempre igual: Cumplido, Fallado y Libre de tareas arriba; Sin tareas y Sin trabajo abajo.',
  ],
  '0.9.0': [
    'Nuevo botón «Más» en la barra inferior. Dentro están Días libres, Copia de seguridad y Novedades, así Rutina se queda solo con tus tareas.',
    'En Días libres, «Hoy» tiene ahora dos botones: uno para un día sin trabajo y otro para un día libre de tareas. Los varios días se eligen debajo.',
    'Las franjas de Rutina se pliegan y despliegan con una animación más suave, y ya no aparece un recuadro oscuro al tocarlas.',
    'Todo se llama igual en cada sitio («Libre de tareas»), y las ayudas «?» están al día.',
    'Nuevo icono de la app, con la cadena de tareas. En el iPhone no cambia solo: para verlo hay que quitar la app de la pantalla de inicio y volver a añadirla desde Safari. Antes, guarda una copia en Más, Copia de seguridad.',
  ],
  '0.8.0': [
    'Nueva pantalla Copia de seguridad, en Rutina: guarda un archivo con tu rutina, tu historial y tus días libres, y restáuralo cuando quieras.',
    'En el iPhone se abre el menú de compartir: elige «Guardar en Archivos». Antes de restaurar, la app te enseña qué contiene la copia.',
    'También puedes borrar el historial de prueba para empezar de cero sin perder tu rutina ni tus días libres por venir.',
  ],
  '0.7.0': [
    'Nueva pantalla de Estadísticas, dentro de Historial: tu racha actual, tu mejor racha y el cumplimiento del año.',
    'Verás el porcentaje de tareas hechas mes a mes y las tareas que más fallas, con flechas para cambiar de año.',
    'En Hoy aparece tu racha de días seguidos. La racha cuenta los días en que haces todas las tareas importantes; los días libres no la rompen ni la suman.',
  ],
  '0.6.0': [
    'Los días libres ahora son de dos tipos. «Sin trabajo» es para vacaciones o días en que no vas a trabajar: las tareas de solo días de trabajo desaparecen y el resto de tu rutina cuenta como siempre, para acierto o fallo.',
    '«Libre de tareas» es para los días en que prefieres dedicarte el día sin rutina: no aparece ninguna tarea y el día no cuenta como fallo ni como acierto.',
    'Los días libres que ya habías programado pasan a ser «Sin trabajo». En el calendario, los días sin trabajo programados se ven con contorno discontinuo y los libres de tareas con contorno continuo.',
  ],
  '0.5.2': [
    'Cada franja del día tiene ahora un pequeño icono gris: un sol para la mañana, un sol bajo para la tarde y una luna para la noche. Se ven en Rutina y en la tarjeta de Hoy, para reconocer la franja de un vistazo.',
    'Si te queda una tarea de una franja anterior, la tarjeta de Hoy la marca ahora con una etiqueta «Atrasada», en lugar de añadir texto junto al nombre de la franja.',
    'El icono de los días libres pasa a ser una sombrilla, para no confundirlo con el sol de la mañana.',
  ],
  '0.5.1': [
    'El día de hoy solo se puede declarar libre hasta las 12:00. Pasada esa hora, solo se pueden declarar días futuros. Así no se puede usar para tapar un día que ya va mal.',
    'El calendario del Historial tiene ahora una pequeña leyenda con el significado de cada color: cumplido, fallado, libre y sin tareas.',
  ],
  '0.5.0': [
    'Nueva pantalla «Días libres», dentro de Rutina: declara un día suelto o unas vacaciones enteras. Solo se puede para hoy o para días que aún no han llegado, nunca para días pasados.',
    'Un día libre no cuenta como fallo ni como acierto. Las tareas marcadas como «solo días de trabajo» desaparecen ese día; las demás siguen ahí por si quieres hacerlas.',
    'En Historial, los días libres se ven con contorno gris en el calendario, también los que aún no han llegado.',
  ],
  '0.4.1': [
    'Historial tiene ahora un calendario del mes: los días cumplidos en negro, los fallados en rojo y hoy con contorno, para ver de un vistazo cómo llevas el mes.',
    'Con las flechas cambias de mes y, tocando un día, ves qué tareas hiciste. Debajo, la lista de los días de ese mes.',
  ],
  '0.4.0': [
    'Cada día se cierra a la 01:00: lo que hiciste queda guardado y ya no se puede cambiar.',
    'Nueva pestaña Historial: ves todos los días cerrados, del más reciente al más antiguo, como cumplidos o fallados. Toca uno para ver qué tareas hiciste y cuáles no.',
    'Si un día no abres la app, al abrirla de nuevo ese día se cierra con todas sus tareas sin hacer.',
  ],
  '0.3.2': [
    'En Hoy, cada tarea de «Después» tiene ahora un círculo con una marca: púlsalo para darla por hecha aunque no hayas completado antes la actual (por ejemplo, lavarte los dientes sin haber desayunado).',
    'La tarea actual sigue pendiente, y «Deshacer» también funciona con estas marcas.',
  ],
  '0.3.1': [
    'Ya puedes cambiar el orden de tu rutina: en Rutina pulsa «Ordenar» y mueve cada tarea hacia arriba o hacia abajo con las flechas.',
    'Ese orden es el que verás en Hoy.',
    'En Hoy, la barra pequeña que aparece al bajar muestra también la fecha.',
  ],
  '0.3.0': [
    'Nueva pantalla Hoy: ves la tarea que toca y la haces con «Hecho». La siguiente se desbloquea al completar la anterior.',
    'Las tareas de la tarde y de la noche aparecen cuando llega su franja. Las importantes se ven en negro.',
    'Una barra muestra cuántas llevas hechas y cuántas importantes te quedan. Si te equivocas, puedes pulsar «Deshacer».',
    'El día se cierra a la 01:00.',
    'Arreglado: el halo que rodea una tarea recién guardada en Rutina ya no se corta por los bordes.',
  ],
  '0.2.9': [
    'La barra de título que aparece al bajar ahora sale siempre, también mientras la pantalla sigue deslizándose.',
    'Arrastrar para actualizar funciona más fácil: ya no hace falta estar exactamente arriba al tocar, y pide un arrastre más corto.',
  ],
  '0.2.8': [
    'Al bajar por una pantalla, el título se queda arriba en una barra fina, con su botón «?» pequeño.',
  ],
  '0.2.7': [
    'Novedades ahora es una pantalla propia de la barra inferior, con una tarjeta por versión, en lugar de una ventana.',
  ],
  '0.2.6': [
    'Las ventanas de ayuda y de novedades ya no muestran barra de desplazamiento.',
  ],
  '0.2.5': [
    'En Rutina, Mañana, Tarde y Noche se pueden plegar y desplegar tocando su título. La app recuerda cómo las dejas.',
    'El botón «Novedades» pasa a la barra inferior, junto a Hoy y Rutina.',
    'En las ventanas, el título y el botón «Cerrar» quedan fijos; solo se desplaza el texto.',
  ],
  '0.2.4': [
    'Nuevo botón «Novedades» al pie de las pantallas para volver a ver los cambios cuando quieras.',
  ],
  '0.2.3': [
    'Con una ventana abierta (novedades o ayuda), la pantalla de detrás ya no se mueve.',
  ],
  '0.2.2': [
    'La mañana ahora va de 6:00 a 14:00 y la tarde de 14:00 a 20:00.',
  ],
  '0.2.1': [
    'Nuevo botón «?» en cada pantalla con la explicación de lo que puedes hacer.',
    'Al guardar o borrar una tarea aparece un aviso breve, y la tarea guardada se resalta.',
    'Arrastra la pantalla hacia abajo desde arriba del todo para actualizar y buscar una versión nueva.',
    'Animaciones más suaves al cambiar de pantalla.',
    'Las tareas de la lista muestran sus días como una fila de letras y una etiqueta discreta para «Solo trabajo».',
  ],
  '0.2.0': [
    'Ya puedes crear, editar y borrar las tareas de tu rutina, con su franja, sus días y si son importantes.',
    'Cuando la app se actualice verás este aviso con las novedades.',
  ],
};

const CLAVE_DATOS = 'dailysil.datos.v1';
const CLAVE_VERSION_VISTA = 'dailysil.version.vista';
const FECHA_CLAVE = /^\d{4}-\d{2}-\d{2}$/;
const CLAVE_AVISO_COPIA = 'dailysil.copia.aviso';    // hasta qué día se oculta el aviso de copia (se aplaza con «Luego»)
const CLAVE_SEMANA_VISTA = 'dailysil.semana.vista';  // lunes cuyo resumen semanal ya se cerró
const DIAS_AVISO_COPIA = 30;   // sin copia desde hace tanto, Hoy lo recuerda
const DIAS_PRIMER_AVISO = 7;   // si nunca se ha hecho copia: cuando ya hay una semana de historial
const LIMITE_NOTA = 200; // caracteres como máximo en la nota de un día cerrado
/* Motivos entre los que se puede elegir al abrir un día fallado. El id es lo que se guarda en el día (`motivo`). */
const MOTIVOS = [
  { id: 'cansancio', nombre: 'Cansancio' }, { id: 'enfermedad', nombre: 'Enfermedad' }, { id: 'viaje', nombre: 'Viaje' },
  { id: 'trabajo', nombre: 'Trabajo' }, { id: 'imprevisto', nombre: 'Imprevisto' }, { id: 'olvido', nombre: 'Olvido' },
  { id: 'desgana', nombre: 'Desgana' },
];
function nombreMotivo(id) { const m = MOTIVOS.find((x) => x.id === id); return m ? m.nombre : null; }

/* localStorage puede fallar (almacenamiento bloqueado o lleno): estas dos nunca lanzan error. */
function leerLocal(clave) {
  try { return localStorage.getItem(clave); } catch (e) { return null; }
}
function escribirLocal(clave, valor) {
  try { localStorage.setItem(clave, valor); return true; } catch (e) { return false; }
}

const FRANJAS = [ // «desde» = hora en que empieza la franja
  { id: 'manana', nombre: 'Mañana', horas: '6:00 a 14:00', desde: 6 }, // 14:00 es provisional (hora de salir del trabajo)
  { id: 'tarde', nombre: 'Tarde', horas: '14:00 a 20:00', desde: 14 },
  { id: 'noche', nombre: 'Noche', horas: '20:00 a 01:00', desde: 20 },
];
const INICIO_DIA = 1; // el «día» de la app va de 01:00 a 01:00: a las 00:30 todavía es el día anterior
/* id = número de día de JavaScript (0 = domingo). Se muestran de lunes a domingo. */
const DIAS = [
  { id: 1, corto: 'L', nombre: 'Lunes' }, { id: 2, corto: 'M', nombre: 'Martes' },
  { id: 3, corto: 'X', nombre: 'Miércoles' }, { id: 4, corto: 'J', nombre: 'Jueves' },
  { id: 5, corto: 'V', nombre: 'Viernes' }, { id: 6, corto: 'S', nombre: 'Sábado' },
  { id: 0, corto: 'D', nombre: 'Domingo' },
];

/* Iconos propios (trazo 1,8 en rejilla de 24). Es marcado estático: la única excepción a "sin innerHTML". */
const ICONOS = {
  hoy: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
  rutina: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  atras: '<path d="M15 5l-7 7 7 7"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  novedades: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
  refrescar: '<path d="M20 12a8 8 0 1 1-2.5-5.8"/><path d="M20 4v5h-5"/>',
  deshacer: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  candado: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  historial: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  cerrar: '<path d="M7 7l10 10M17 7L7 17"/>',
  adelante: '<path d="M9 5l7 7-7 7"/>',
  copia: '<path d="M12 4v10"/><path d="M8 10.5l4 4 4-4"/><path d="M5 19h14"/>',
  subir: '<path d="M12 14V4"/><path d="M8 7.5l4-4 4 4"/><path d="M5 19h14"/>',
  mas3: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
  racha: '<path d="M12 3c.6 3.2 5 4.8 5 9.5a5 5 0 0 1-10 0c0-1.9.9-3.1 2-4.1.1 1.8.9 2.6 1.8 2.6C10.4 8 11 5.6 12 3z"/>',
  libre: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0"/>',
  sinTrabajo: '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3 13.5h18"/>',
  manana: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  tarde: '<path d="M7.5 17a4.5 4.5 0 0 1 9 0"/><path d="M3 17h18M12 8.5v2M6.3 11.3l1.4 1.4M17.7 11.3l-1.4 1.4"/>',
  noche: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  arriba: '<path d="M6 15l6-6 6 6"/>',
  ordenar: '<path d="M8 20V4M8 4L4.5 7.5M8 4l3.5 3.5"/><path d="M16 4v16M16 20l-3.5-3.5M16 20l3.5-3.5"/>',
};

/* Textos del botón «?» de cada pantalla. */
const AYUDAS = {
  hoy: {
    titulo: 'Hoy',
    parrafos: [
      'Aquí ves la tarea que toca ahora. Cuando la hagas, pulsa «Hecho» y se desbloquea la siguiente.',
      'Las tareas de la tarde y de la noche aparecen cuando llega su franja. Si al cambiar de franja te queda algo sin hacer de la anterior, pasa a «Atrasadas», arriba del todo: no te bloquea, y la tarea grande es siempre la de la franja en curso.',
      'Las importantes se ven en negro y con su etiqueta. Si te equivocas, tienes unos segundos para pulsar «Deshacer» en el aviso, y después puedes desmarcar cualquier tarea de la lista «Hechas» con su botón «Deshacer» mientras el día siga abierto.',
      'Si un día haces las cosas en otro orden, pulsa «Hecha» junto a una tarea de «Después» o de «Atrasadas» para darla por hecha sin completar antes la actual. La actual sigue pendiente.',
      'Cuando llevas días seguidos, arriba verás tu racha: los días seguidos en que has hecho todas las tareas importantes.',
      'Los lunes aparece una tarjeta con tu semana anterior: qué días cumpliste, cuáles fallaste y la tarea que más fallaste. «Entendido» la oculta hasta el lunes siguiente.',
      'Si pasa un mes sin guardar una copia de seguridad, abajo del todo verás un recordatorio. «Luego» lo aplaza una semana.',
      'El día se cierra a la 01:00.',
      'Si hoy es un día sin trabajo, lo verás indicado arriba: las tareas «solo días de trabajo» no aparecen y el resto cuenta como siempre. Si es un día libre de tareas, no hay rutina y no cuenta como fallo ni como acierto.',
    ],
  },
  rutina: {
    titulo: 'Rutina',
    parrafos: [
      'Aquí construyes tu rutina: las tareas que se repiten cada semana.',
      'Pulsa «Añadir tarea» y elige su franja del día, los días en que toca y si es importante. Toca una tarea de la lista para editarla o borrarla. Si la borras, o le quitas el día de hoy, el cambio vale desde mañana: hoy sigue contando.',
      'Toca el título de una franja (Mañana, Tarde o Noche) para plegarla o desplegarla; la app recuerda cómo la dejas.',
      'Pulsa «Ordenar» para mover las tareas con las flechas, hacia arriba o hacia abajo dentro de su franja, y «Listo» al terminar. Ese es el orden en que las verás en Hoy. Para pasar una tarea a otra franja, edítala.',
      'Si una tarea deja de tocarte, ábrela y activa «Pausar tarea»: desaparece de Hoy desde mañana sin perder su historial, y la reactivas cuando quieras.',
      'Los días libres, la copia de seguridad y las novedades están en «Más».',
    ],
  },
  libres: {
    titulo: 'Días libres',
    parrafos: [
      'Hay dos tipos de día. «Sin trabajo» es para vacaciones o días en que no vas a trabajar: las tareas marcadas como «solo días de trabajo» desaparecen y el resto de tu rutina cuenta como cualquier otro día, para acierto o fallo.',
      '«Libre de tareas» es para un día que quieres dedicarte a ti, sin rutina: no aparece ninguna tarea y el día no cuenta como fallo ni como acierto, ni rompe tu racha.',
      'Para hoy, pulsa «Hoy: sin trabajo» o «Hoy: libre de tareas». Para varios días, elige el tipo, desde qué día y hasta cuál, y pulsa «Añadir días libres». Si un día tiene los dos tipos, gana «Libre de tareas».',
      'Solo puedes declarar el día de hoy (hasta las 12:00) o días que aún no han llegado, nunca días pasados. Así no se puede usar para tapar un día fallado.',
      'Puedes quitar un día programado con «Quitar» (se pulsa dos veces para confirmar). Los que ya han pasado quedan guardados en el Historial.',
    ],
  },
  historial: {
    titulo: 'Historial',
    parrafos: [
      'Arriba tienes el calendario del mes: un día en negro es un día cumplido, en rojo un día fallado, y el contorno marca hoy. Con las flechas cambias de mes.',
      'La fila «Estadísticas», arriba, te lleva a tu racha y al cumplimiento del año.',
      'Debajo, la lista de los días cerrados de ese mes, del más reciente al más antiguo. Toca un día, en el calendario o en la lista, para ver qué tareas hiciste y cuáles no.',
      'Un día se cierra a la 01:00. Si lo has hecho todo, queda como cumplido; si falta algo, como fallado. Un día cerrado no se puede cambiar.',
      'Eso sí, dentro de un día cerrado puedes escribir una nota (por ejemplo, «estuve enfermo»), y en un día fallado elegir un motivo (cansancio, viaje, enfermedad...). Ni la nota ni el motivo cambian lo hecho ni lo fallado, y los días con nota o motivo lo indican en la lista. Los motivos se cuentan en Estadísticas.',
      'Un día libre de tareas se ve con contorno gris continuo y no cuenta como fallo ni como acierto. Un día sin ninguna tarea (por ejemplo un domingo en que no tienes nada) sale en gris suave y tampoco cuenta. Un día sin trabajo cuenta como cualquier otro; se ve con contorno discontinuo solo mientras no ha llegado.',
      'Debajo del calendario tienes una leyenda con el significado de cada color.',
      'Si un día no abres la app, al abrirla de nuevo ese día se cierra con todas sus tareas sin hacer.',
      'Fíjate en las importantes: aunque el día salga como fallado, aquí ves si las importantes estaban hechas.',
    ],
  },
  estadisticas: {
    titulo: 'Estadísticas',
    parrafos: [
      'La racha cuenta los días seguidos en que has hecho todas las tareas importantes. Un día en que falta alguna importante la corta.',
      'Los días libres de tareas, los días sin tareas y los días sin ninguna tarea importante ni la cortan ni la suman. Los días sin trabajo cuentan como cualquier otro.',
      'El día de hoy suma a la racha en cuanto haces todas sus importantes. Si no llegas, no suma, y a la 01:00 el día se cierra y la corta.',
      'El cumplimiento es el porcentaje de tareas hechas sobre las que te tocaban, importantes y normales. No cuentan los días libres de tareas ni los días sin tareas.',
      'El círculo grande es el cumplimiento del año. «Importantes hechas» es el porcentaje de días en que hiciste todas las importantes, aunque fallaras alguna normal.',
      'Las columnas por mes y por día de la semana te dejan ver cuándo rindes mejor; la más baja sale en rojo. Por franja del día compara la mañana, la tarde y la noche, y solo aparece cuando hay datos de al menos dos franjas.',
      'Las tareas que más fallas se cuentan por días cerrados. «Por qué fallas» cuenta los motivos que has anotado en los días fallados. Con las flechas cambias de año.',
    ],
  },
  copia: {
    titulo: 'Copia de seguridad',
    parrafos: [
      'Guardar copia crea un archivo con tu rutina, tu historial y tus días libres. En el iPhone se abre el menú de compartir: elige «Guardar en Archivos».',
      'Haz una copia de vez en cuando. Si el navegador borra los datos de la app o cambias de móvil, con la copia lo recuperas todo.',
      'Restaurar copia lee un archivo guardado y reemplaza lo que tienes ahora por su contenido. Antes te enseña qué contiene, y no cambia nada hasta que confirmas.',
      'Cuando pasa un mes sin copia, Hoy te lo recuerda.',
      'Los días entre la fecha de la copia y hoy se cierran como no hechos, igual que cuando no abres la app.',
      'Borrar historial elimina los días cerrados y las marcas de hoy, pero mantiene tu rutina y tus días libres por venir. Sirve para empezar de cero tras las pruebas.',
    ],
  },
  mas: {
    titulo: 'Más',
    parrafos: [
      'Aquí están las secciones que no necesitas cada día.',
      'Días libres: declara vacaciones, días sin trabajo o días libres de tareas.',
      'Copia de seguridad: guarda y restaura tus datos, y borra el historial de prueba.',
      'Novedades: los cambios de cada versión de DailySil.',
      'Apariencia: elige Claro, Oscuro o Auto, que sigue al iPhone.',
    ],
  },
  novedades: {
    titulo: 'Novedades',
    parrafos: [
      'Aquí ves los cambios de cada versión de DailySil, de la más reciente a la más antigua.',
      'Cuando la app se actualice, te lo avisará con una ventana y los cambios nuevos aparecerán arriba del todo.',
    ],
  },
  tarea: {
    titulo: 'Datos de la tarea',
    parrafos: [
      'Franja: cuándo del día se hace. Mañana va de 6:00 a 14:00, tarde de 14:00 a 20:00 y noche de 20:00 a 01:00.',
      'Días: en qué días de la semana te toca. Para una tarea semanal, marca un solo día.',
      'Importante: las tareas importantes son las que sí o sí hay que hacer, y se destacan en la app.',
      'Solo días de trabajo: la tarea desaparece en los días sin trabajo (vacaciones incluidas).',
      'Pausar tarea (al editar): deja de aparecer en Hoy desde mañana, sin perder su historial. Al reactivarla vuelve a tocar.',
    ],
  },
};

/* ---------- Utilidades ---------- */

/* Crea un elemento. El texto siempre se inserta con textContent (append de cadenas), nunca con innerHTML.
   Los atributos que empiezan por "on" son eventos. Los valores aria deben pasarse como texto ('true'/'false'). */
function h(etiqueta, atributos, ...hijos) {
  const el = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(atributos || {})) {
    if (valor === null || valor === undefined || valor === false) continue;
    if (clave.startsWith('on')) el.addEventListener(clave.slice(2), valor);
    else el.setAttribute(clave, valor === true ? '' : valor);
  }
  for (const hijo of hijos.flat()) {
    if (hijo !== null && hijo !== undefined && hijo !== false) el.append(hijo);
  }
  return el;
}

function icono(nombre) {
  const span = h('span', { class: 'icono', 'aria-hidden': 'true' });
  span.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONOS[nombre] + '</svg>';
  return span;
}

/* Icono pequeño y gris de una franja: sol (mañana), sol bajo (tarde) o luna (noche). */
function iconoFranja(id) {
  const ic = icono(id);
  ic.classList.add('franja-ic');
  return ic;
}

function nuevoId() {
  return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 't' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function compararVersiones(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  return 0;
}

/* ---------- Datos (ver docs/datos.md) ---------- */

/* hechas: { 'AAAA-MM-DD': [id de tarea, ...] } con las tareas completadas del día que sigue abierto, en el orden en que se hicieron.
   historial: días ya cerrados, del más antiguo al más nuevo: { fecha, tareas: [{ id, nombre, franja, importante, hecha }] }.
   cerradoHasta: fecha del último día cerrado (null hasta el primer cierre).
   libres: días libres y vacaciones declarados, como rangos { desde, hasta, tipo } (ambos días incluidos; tipo 'trabajo' = sin trabajo,
   'tareas' = libre de tareas). Ver docs/datos.md. */
function datosVacios() { return { version: 1, tareas: [], hechas: {}, historial: [], cerradoHasta: null, libres: [] }; }

/* Deja solo los rangos con forma válida y les pone tipo (los anteriores a 0.6.0 no lo tenían: pasan a «sin trabajo»). */
function normalizarRangosLibres(lista) {
  return Array.isArray(lista)
    ? lista.filter((r) => r && /^\d{4}-\d{2}-\d{2}$/.test(r.desde) && /^\d{4}-\d{2}-\d{2}$/.test(r.hasta) && r.desde <= r.hasta)
      .map((r) => ({ desde: r.desde, hasta: r.hasta, tipo: r.tipo === 'tareas' ? 'tareas' : 'trabajo' }))
    : [];
}

/* Deja los datos con la forma esperada: lo que no cuadra se descarta (y devuelve true para guardar antes una copia en bruto).
   Así un dato roto, venga de donde venga, no puede dejar la app en blanco. No inventa ni borra nada que esté bien. */
function depurarDatos(d) {
  let cambiado = false;
  const texto = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
  const ids = new Set(), tareas = [];
  for (const t of d.tareas) {
    if (!t || typeof t !== 'object' || !texto(t.id, 80) || ids.has(t.id) || !texto(t.nombre, 120)
      || !FRANJAS.some((f) => f.id === t.franja) || !Array.isArray(t.dias)) { cambiado = true; continue; }
    ids.add(t.id);
    t.dias = t.dias.filter((n) => Number.isInteger(n) && n >= 0 && n <= 6);
    if (!Number.isFinite(t.orden)) t.orden = tareas.length + 1;
    t.importante = t.importante === true;
    t.soloTrabajo = t.soloTrabajo === true;
    for (const campo of ['pausadaDesde', 'eliminadaDesde', 'conservaHoy']) {
      if (t[campo] !== undefined && !(typeof t[campo] === 'string' && FECHA_CLAVE.test(t[campo]))) delete t[campo];
    }
    tareas.push(t);
  }
  d.tareas = tareas;
  // Migración 0.3.0: los datos anteriores no tenían «hechas»; se añade vacío sin tocar nada más.
  const hechas = {};
  if (d.hechas && typeof d.hechas === 'object' && !Array.isArray(d.hechas)) {
    for (const [k, v] of Object.entries(d.hechas)) {
      if (FECHA_CLAVE.test(k) && Array.isArray(v)) hechas[k] = v.filter((x) => typeof x === 'string'); else cambiado = true;
    }
  }
  d.hechas = hechas;
  // Migración 0.4.0: igual, el historial y la fecha del último cierre.
  const fechas = new Set(), historial = [];
  for (const dia of Array.isArray(d.historial) ? d.historial : []) {
    if (!dia || typeof dia !== 'object' || !FECHA_CLAVE.test(dia.fecha) || fechas.has(dia.fecha) || !Array.isArray(dia.tareas)) { cambiado = true; continue; }
    fechas.add(dia.fecha);
    dia.tareas = dia.tareas.filter((x) => {
      const bien = x && typeof x === 'object' && texto(x.id, 80) && typeof x.nombre === 'string' && typeof x.importante === 'boolean' && typeof x.hecha === 'boolean';
      if (!bien) cambiado = true;
      return bien;
    });
    dia.tareas.forEach((x) => { if (!FRANJAS.some((f) => f.id === x.franja)) x.franja = 'manana'; });
    if (typeof dia.nota === 'string' && dia.nota.trim()) dia.nota = dia.nota.trim().slice(0, LIMITE_NOTA); else delete dia.nota;
    if (typeof dia.motivo !== 'string' || !nombreMotivo(dia.motivo)) delete dia.motivo;
    historial.push(dia);
  }
  historial.sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  d.historial = historial;
  if (!(typeof d.cerradoHasta === 'string' && FECHA_CLAVE.test(d.cerradoHasta))) d.cerradoHasta = null;
  // Migraciones 0.5.0 y 0.6.0: la lista de días libres, con su tipo (los anteriores pasan a «sin trabajo»).
  d.libres = normalizarRangosLibres(d.libres);
  return cambiado;
}

function cargarDatos() {
  const texto = leerLocal(CLAVE_DATOS);
  if (!texto) return datosVacios();
  try {
    const d = JSON.parse(texto);
    if (d && typeof d === 'object' && Array.isArray(d.tareas)) {
      if (depurarDatos(d)) escribirLocal(CLAVE_DATOS + '.corrupto', texto); // algo no cuadraba: queda una copia en bruto
      return d;
    }
  } catch (e) { /* se trata abajo */ }
  // Datos ilegibles: se conserva una copia para poder recuperarlos y se empieza de cero.
  escribirLocal(CLAVE_DATOS + '.corrupto', texto);
  return datosVacios();
}

let datos = cargarDatos();

/* Guarda y devuelve true; si el móvil no deja (sin espacio o almacenamiento bloqueado) lo avisa con un mensaje en rojo. */
let ultimoFalloGuardado = 0;
function guardarDatos() {
  if (escribirLocal(CLAVE_DATOS, JSON.stringify(datos))) return true;
  const ahoraMs = Date.now();
  if (ahoraMs - ultimoFalloGuardado > 5000) {
    ultimoFalloGuardado = ahoraMs;
    mostrarToast('No se ha podido guardar: el móvil no deja o no tiene espacio.', null, true);
  }
  return false;
}

/* Preferencias de la interfaz (no son datos del usuario): por ahora, qué franjas están plegadas en Rutina. */
const CLAVE_UI = 'dailysil.ui.v1';

function cargarUI() {
  try {
    const u = JSON.parse(leerLocal(CLAVE_UI));
    if (u && Array.isArray(u.franjasCerradas)) return u;
  } catch (e) { /* se usan los valores por defecto */ }
  return { franjasCerradas: [] };
}

function guardarUI(ui) { escribirLocal(CLAVE_UI, JSON.stringify(ui)); }

/* Una tarea pausada deja de tocar desde el día «pausadaDesde» (el siguiente al que se pausó, para no poder quitar hoy lo que no se ha hecho). */
function estaPausada(t, clave) { return !!t.pausadaDesde && clave >= t.pausadaDesde; }

/* Una tarea borrada sigue en los datos hasta que cierra el día en que se borró (eliminadaDesde = el día siguiente): hoy aún cuenta,
   pero la rutina ya no la enseña. Lo mismo con quitarle el día de hoy: conservaHoy = hoy la mantiene en el cierre de hoy. */
function estaEliminada(t, clave) { return !!t.eliminadaDesde && clave >= t.eliminadaDesde; }
function claveHoy() { return claveDia(diaLogico(ahora())); }

function tareasDeFranja(franja) {
  return datos.tareas
    .filter((t) => t.franja === franja && !t.eliminadaDesde)
    .sort((a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre, 'es'));
}

function siguienteOrden(franja) {
  return datos.tareas.filter((t) => t.franja === franja).reduce((m, t) => Math.max(m, t.orden), 0) + 1;
}

/* Devuelve { error } si falta algo, o { id } de la tarea guardada. */
function guardarTarea(id, borrador) {
  const nombre = borrador.nombre.trim().slice(0, 60);
  if (!nombre) return { error: 'Escribe un nombre para la tarea.' };
  if (borrador.dias.size === 0) return { error: 'Elige al menos un día de la semana.' };
  const dias = DIAS.map((d) => d.id).filter((d) => borrador.dias.has(d));
  const campos = { nombre, franja: borrador.franja, dias, importante: borrador.importante, soloTrabajo: borrador.soloTrabajo };
  let idGuardada = id, sigueHoy = false;
  if (id) {
    const tarea = datos.tareas.find((t) => t.id === id);
    const hoy = claveHoy();
    const tocabaHoy = tareasDelDia(hoy).some((t) => t.id === id);
    if (tarea.franja !== campos.franja) tarea.orden = siguienteOrden(campos.franja);
    Object.assign(tarea, campos);
    if (borrador.pausada) { if (!tarea.pausadaDesde) tarea.pausadaDesde = sumarDias(hoy, 1); }
    else delete tarea.pausadaDesde;
    // Si el cambio la quitaría de hoy, hoy sigue contando: así no se puede quitar lo que no se ha hecho.
    if (tocabaHoy && !tareasDelDia(hoy).some((t) => t.id === id)) { tarea.conservaHoy = hoy; sigueHoy = true; }
  } else {
    idGuardada = nuevoId();
    datos.tareas.push({ id: idGuardada, orden: siguienteOrden(campos.franja), ...campos });
  }
  guardarDatos();
  return { id: idGuardada, sigueHoy };
}

/* Sube (-1) o baja (+1) una tarea dentro de su franja y guarda. Renumera la franja entera, así nunca quedan empates.
   Devuelve false si ya está en el extremo. */
function moverTarea(id, delta) {
  const tarea = datos.tareas.find((t) => t.id === id);
  if (!tarea) return false;
  const lista = tareasDeFranja(tarea.franja);
  const i = lista.findIndex((t) => t.id === id), j = i + delta;
  if (i < 0 || j < 0 || j >= lista.length) return false;
  [lista[i], lista[j]] = [lista[j], lista[i]];
  lista.forEach((t, k) => { t.orden = k + 1; });
  guardarDatos();
  return true;
}

/* Borra una tarea. Si hoy le tocaba, no se borra del todo hasta mañana (hoy sigue contando) y devuelve true. */
function borrarTarea(id) {
  const tarea = datos.tareas.find((t) => t.id === id);
  if (!tarea) return false;
  const hoy = claveHoy();
  const desdeManana = tareasDelDia(hoy).some((t) => t.id === id);
  if (desdeManana) tarea.eliminadaDesde = sumarDias(hoy, 1);
  else datos.tareas = datos.tareas.filter((t) => t.id !== id);
  guardarDatos();
  return desdeManana;
}

/* ---------- Textos ---------- */

function textoDias(dias) {
  if (dias.length === 7) return 'Todos los días';
  const laborables = [1, 2, 3, 4, 5];
  if (dias.length === 5 && laborables.every((d) => dias.includes(d))) return 'De lunes a viernes';
  return DIAS.filter((d) => dias.includes(d.id)).map((d) => d.nombre.slice(0, 3)).join(', ');
}

function textoFecha() {
  const t = diaLogico(ahora()).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/* ---------- El día y sus franjas ---------- */

/* Hora actual. Solo para pruebas se puede forzar escribiendo window.__ahoraPrueba = '2026-12-21T15:30' en la consola. */
function ahora() { return window.__ahoraPrueba ? new Date(window.__ahoraPrueba) : new Date(); }

/* Fecha del «día» de la app: entre las 00:00 y las 01:00 todavía cuenta como el día anterior. */
function diaLogico(f) {
  const d = new Date(f);
  if (d.getHours() < INICIO_DIA) d.setDate(d.getDate() - 1);
  return d;
}

function claveDia(f) {
  const dos = (n) => String(n).padStart(2, '0');
  return f.getFullYear() + '-' + dos(f.getMonth() + 1) + '-' + dos(f.getDate());
}

/* Posición de la franja en la que estamos: 0 mañana, 1 tarde, 2 noche, o -1 de 01:00 a 06:00 (todavía no empieza ninguna). */
function indiceFranja(f) {
  const hora = f.getHours();
  if (hora < INICIO_DIA) return FRANJAS.length - 1;
  let indice = -1;
  FRANJAS.forEach((fr, i) => { if (hora >= fr.desde) indice = i; });
  return indice;
}

/* Dos tipos de día libre (rangos { desde, hasta, tipo } de claves AAAA-MM-DD, ambos días incluidos):
   - 'trabajo' («Sin trabajo»): desaparecen las tareas «solo días de trabajo»; el resto de la rutina cuenta como siempre.
   - 'tareas' («Libre de tareas»): no hay rutina ese día y no cuenta como fallo ni como acierto. */
const TIPOS_LIBRE = [
  { id: 'trabajo', nombre: 'Sin trabajo', corto: 'sin trabajo', pista: 'Las tareas de trabajo no aparecen. El resto de tu rutina cuenta como siempre.',
    uno: 'Día sin trabajo añadido', varios: 'Días sin trabajo añadidos' },
  { id: 'tareas', nombre: 'Libre de tareas', corto: 'libre de tareas', pista: 'No hay rutina ese día y no cuenta como fallo ni como acierto.',
    uno: 'Día libre de tareas añadido', varios: 'Días libres de tareas añadidos' },
];

/* Tipo de un día: 'tareas', 'trabajo' o null. Si lo tiene de los dos, gana «libre de tareas». */
function tipoDia(clave) {
  let tipo = null;
  for (const r of datos.libres) {
    if (clave < r.desde || clave > r.hasta) continue;
    if (r.tipo === 'tareas') return 'tareas';
    tipo = 'trabajo';
  }
  return tipo;
}

/* Las tareas que tocan un día: las de su día de la semana; sin las «solo días de trabajo» si es un día sin trabajo, y ninguna si es libre de tareas. */
function tareasDelDia(clave) {
  const diaSemana = fechaDeClave(clave).getDay();
  const tipo = tipoDia(clave);
  if (tipo === 'tareas') return [];
  const posicion = (t) => FRANJAS.findIndex((x) => x.id === t.franja);
  const toca = (t) => t.dias.includes(diaSemana) && !(tipo === 'trabajo' && t.soloTrabajo) && !estaPausada(t, clave);
  return datos.tareas
    .filter((t) => !estaEliminada(t, clave) && (toca(t) || t.conservaHoy === clave))
    .sort((a, b) => posicion(a) - posicion(b) || a.orden - b.orden || a.nombre.localeCompare(b.nombre, 'es'));
}

/* Todo lo que la pantalla Hoy necesita saber ahora mismo. */
function estadoHoy() {
  const f = ahora();
  const dia = diaLogico(f);
  const clave = claveDia(dia);
  const franja = indiceFranja(f);
  const posicion = (t) => FRANJAS.findIndex((x) => x.id === t.franja);
  const deHoy = tareasDelDia(clave);
  const tipo = tipoDia(clave);
  const ids = datos.hechas[clave] || [];
  const hecha = (t) => ids.includes(t.id);
  // Solo se ven las tareas de la franja actual y de las anteriores; las demás aparecen cuando llega su hora.
  // Las de franjas ya pasadas que quedaron sin hacer son «atrasadas»: van aparte y no bloquean la cadena de la franja en curso.
  const visibles = deHoy.filter((t) => posicion(t) <= franja);
  const atrasadas = visibles.filter((t) => posicion(t) < franja && !hecha(t));
  const pendientes = visibles.filter((t) => posicion(t) === franja && !hecha(t));
  const indiceProxima = FRANJAS.findIndex((x, i) => i > franja && deHoy.some((t) => posicion(t) === i));
  return {
    clave, franja, visibles, ids, libre: tipo === 'tareas', sinTrabajo: tipo === 'trabajo',
    atrasadas,
    actual: pendientes[0] || null,
    siguientes: pendientes.slice(1),
    hechas: visibles.filter(hecha),
    proxima: indiceProxima >= 0 ? FRANJAS[indiceProxima] : null,
    total: deHoy.length,
    totalHechas: deHoy.filter(hecha).length,
    importantesPendientes: deHoy.filter((t) => t.importante && !hecha(t)).length,
    hayImportantes: deHoy.some((t) => t.importante),
  };
}

/* ---------- Cierre de días e historial (ver docs/historial.md) ---------- */

function fechaDeClave(clave) { const [a, m, d] = clave.split('-').map(Number); return new Date(a, m - 1, d, 12); } // a mediodía: sin líos de cambio de hora
function sumarDias(clave, n) { const f = fechaDeClave(clave); f.setDate(f.getDate() + n); return claveDia(f); }

/* Guarda en el historial cómo quedó un día (tareas que tocaban y cuáles se hicieron) y lo quita de los días abiertos.
   Usa la rutina tal como está al cerrar: por eso el día se cierra en cuanto llega la 01:00 y no mucho después. */
function cerrarDia(clave) {
  if (datos.historial.some((d) => d.fecha === clave)) return;
  const ids = datos.hechas[clave] || [];
  const tareas = tareasDelDia(clave)
    .map((t) => ({ id: t.id, nombre: t.nombre, franja: t.franja, importante: t.importante, hecha: ids.includes(t.id) }));
  const dia = { fecha: clave, tareas };
  // Se guarda: el estado de un día cerrado no depende de lo que pase después.
  const tipo = tipoDia(clave);
  if (tipo === 'tareas') dia.libre = true; // neutro: ni fallo ni acierto
  else if (tipo === 'trabajo') dia.sinTrabajo = true; // solo informativo: el día cuenta con normalidad
  datos.historial.push(dia);
  delete datos.hechas[clave];
}

/* Cierra todos los días que ya terminaron y siguen abiertos (el de ayer, y los de antes si no se abrió la app).
   Devuelve cuántos ha cerrado. La primera vez no inventa días anteriores: solo cierra los que tienen marcas guardadas. */
function cerrarDiasPasados() {
  const hoy = claveDia(diaLogico(ahora()));
  let desde;
  if (datos.cerradoHasta) {
    desde = sumarDias(datos.cerradoHasta, 1);
  } else {
    const claves = Object.keys(datos.hechas).sort();
    desde = claves.length ? claves[0] : hoy;
  }
  const limite = sumarDias(hoy, -366); // por si el reloj del móvil se descontrola: como mucho un año atrás
  if (desde < limite) desde = limite;
  let cerrados = 0;
  for (let clave = desde; clave < hoy; clave = sumarDias(clave, 1)) { cerrarDia(clave); cerrados++; }
  // Los días libres que ya terminaron no hacen falta: quedaron guardados en el historial de cada día.
  const vigentes = datos.libres.filter((r) => r.hasta >= hoy);
  const podados = vigentes.length !== datos.libres.length;
  if (podados) datos.libres = vigentes;
  // Las tareas borradas y los avisos «hoy sigue contando» de días ya cerrados ya no hacen falta.
  const antes = datos.tareas.length;
  datos.tareas = datos.tareas.filter((t) => !(t.eliminadaDesde && t.eliminadaDesde <= hoy));
  let limpiado = datos.tareas.length !== antes;
  for (const t of datos.tareas) if (t.conservaHoy && t.conservaHoy < hoy) { delete t.conservaHoy; limpiado = true; }
  if (cerrados > 0 || !datos.cerradoHasta || podados || limpiado) {
    datos.cerradoHasta = sumarDias(hoy, -1);
    guardarDatos();
  }
  return cerrados;
}

/* Estado de un día cerrado: libre, sin tareas, cumplido (todo hecho) o fallado (falta algo). */
function estadoDia(dia) {
  if (dia.libre) return 'libre';
  if (dia.tareas.length === 0) return 'sinTareas';
  return dia.tareas.every((t) => t.hecha) ? 'cumplido' : 'fallado';
}

function resumenDia(dia) {
  const importantes = dia.tareas.filter((t) => t.importante);
  return {
    total: dia.tareas.length, hechas: dia.tareas.filter((t) => t.hecha).length,
    importantes: importantes.length, importantesHechas: importantes.filter((t) => t.hecha).length,
  };
}

/* Avisa tras cerrar días al abrir la app o al llegar la 01:00 con ella abierta. */
function avisarCierre(cerrados) {
  if (!cerrados || hojaAbierta) return;
  const ultimo = datos.historial[datos.historial.length - 1];
  mostrarToast(cerrados === 1
    ? 'Día cerrado: ' + (estadoDia(ultimo) === 'fallado' ? 'quedó incompleto' : estadoDia(ultimo) === 'cumplido' ? 'cumplido' : estadoDia(ultimo) === 'libre' ? 'libre de tareas' : 'sin tareas')
    : cerrados + ' días cerrados');
}

/* ---------- Piezas de pantalla ---------- */

/* Título de pantalla con, a la derecha, el botón «?» que abre la ayuda. */
let cabeceraActual = null; // título y ayuda de la pantalla visible, para la barra de título compacto

function cabecera(titulo, subtitulo, ayuda) {
  cabeceraActual = { titulo, subtitulo, ayuda };
  return h('header', { class: 'cabecera' },
    h('div', { class: 'cabecera-fila' }, h('h1', null, titulo), ayuda ? botonAyuda(ayuda) : null),
    subtitulo ? h('p', { class: 'texto' }, subtitulo) : null
  );
}

function botonAyuda(ayuda, pequeno) {
  return h('button', {
    type: 'button', class: 'ayuda' + (pequeno ? ' pequeno' : ''), 'aria-label': 'Ayuda sobre esta pantalla',
    onclick: () => abrirHoja({ titulo: ayuda.titulo, contenido: ayuda.parrafos.map((p) => h('p', { class: 'parrafo' }, p)), textoBoton: 'Entendido' }),
  }, h('span', { 'aria-hidden': 'true' }, '?'));
}

/* Hoja que sube desde abajo y tapa lo que haya detrás. Se cierra con el botón, tocando fuera o con Escape. */
let hojaAbierta = null;

function abrirHoja({ titulo, subtitulo, contenido, textoBoton, alCerrar }) {
  if (hojaAbierta) return;
  const anterior = document.activeElement;
  const posicion = window.scrollY;
  const alTeclear = (e) => { if (e.key === 'Escape') cerrar(); };
  const cerrar = () => {
    if (hojaAbierta !== velo) return;
    hojaAbierta = null;
    document.removeEventListener('keydown', alTeclear);
    velo.classList.add('saliendo');
    setTimeout(() => {
      velo.remove();
      // Se libera el fondo y se vuelve a la misma posición en que estaba.
      document.body.classList.remove('bloqueado');
      document.body.style.top = '';
      window.scrollTo(0, posicion);
      if (anterior && anterior.focus) anterior.focus();
      if (alCerrar) alCerrar();
      recargarSiPendiente();
    }, 220);
  };
  const boton = h('button', { type: 'button', class: 'boton', onclick: cerrar }, textoBoton || 'Cerrar');
  const velo = h('div', { class: 'velo', onclick: (e) => { if (e.target === velo) cerrar(); } },
    h('div', { class: 'dialogo', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'titulo-hoja' },
      h('h2', { id: 'titulo-hoja' }, titulo),
      subtitulo ? h('p', { class: 'texto' }, subtitulo) : null,
      h('div', { class: 'dialogo-cuerpo' }, contenido), // lo único que se desplaza
      boton // siempre visible abajo

    )
  );
  // Mientras hay una hoja abierta, la pantalla de detrás no se mueve (ni con el dedo ni con el rebote).
  velo.addEventListener('touchmove', (e) => { if (!e.target.closest('.dialogo')) e.preventDefault(); }, { passive: false });
  document.body.style.top = -posicion + 'px';
  document.body.classList.add('bloqueado');
  hojaAbierta = velo;
  document.body.append(velo);
  document.addEventListener('keydown', alTeclear);
  boton.focus({ preventScroll: true }); // sin esto, una hoja larga se abriría ya desplazada hasta el botón
}

/* Aviso breve con una marca que se dibuja. Desaparece solo. */
let toastActual = null;

/* «accion» (opcional) = { texto, alPulsar }: añade un botón al aviso, que dura más tiempo. «esError»: aviso en rojo, para fallos. */
function mostrarToast(texto, accion, esError) {
  if (toastActual) toastActual.remove();
  const t = h('div', { class: 'toast' + (accion ? ' con-accion' : '') + (esError ? ' error' : ''), role: esError ? 'alert' : 'status' },
    icono(esError ? 'cerrar' : 'ok'), h('span', { class: 'toast-texto' }, texto));
  if (accion) {
    t.append(h('button', {
      type: 'button', class: 'toast-accion',
      onclick: () => { t.remove(); if (toastActual === t) toastActual = null; accion.alPulsar(); },
    }, accion.texto));
  }
  toastActual = t;
  document.body.append(t);
  setTimeout(() => {
    t.classList.add('saliendo');
    setTimeout(() => { t.remove(); if (toastActual === t) toastActual = null; }, 250);
  }, accion ? 4500 : esError ? 5000 : 2200);
}

/* Aviso (con su botón opcional) y tarea a resaltar que se muestran en la pantalla a la que se navega tras una acción. */
let avisoPendiente = null;

function pie() { return h('p', { class: 'pie' }, 'Versión ' + APP_VERSION); }

function barra(activa) {
  const pestana = (ruta, nombre, ic) => h('a', {
    href: '#/' + ruta, class: 'pestana', 'aria-current': activa === ruta ? 'page' : null,
  }, icono(ic), h('span', null, nombre));
  return h('nav', { class: 'barra', 'aria-label': 'Secciones' },
    pestana('hoy', 'Hoy', 'hoy'), pestana('rutina', 'Rutina', 'rutina'),
    pestana('historial', 'Historial', 'historial'), pestana('mas', 'Más', 'mas3'));
}

/* Grupo de botones del que solo se elige uno. */
function grupoSegmentado(etiqueta, opciones, valorInicial, alCambiar) {
  const botones = [];
  const marcar = (valor) => botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.valor === valor)));
  for (const o of opciones) {
    botones.push(h('button', {
      type: 'button', class: 'seg', 'data-valor': o.valor,
      onclick: () => { alCambiar(o.valor); marcar(o.valor); },
    }, o.texto));
  }
  marcar(valorInicial);
  return h('div', { class: 'segmentado', role: 'group', 'aria-label': etiqueta }, botones);
}

/* Interruptor de sí o no. */
function interruptor(texto, ayuda, valorInicial, alCambiar) {
  let valor = valorInicial;
  const boton = h('button', {
    type: 'button', class: 'interruptor', role: 'switch',
    onclick: () => { valor = !valor; boton.setAttribute('aria-checked', String(valor)); alCambiar(valor); },
  }, h('span', { class: 'interruptor-texto' }, h('strong', null, texto), h('small', null, ayuda)), h('span', { class: 'palanca', 'aria-hidden': 'true' }));
  boton.setAttribute('aria-checked', String(valor));
  return boton;
}

/* ---------- Pantallas ---------- */

/* Pantalla Hoy: la cadena de tareas. Solo se puede hacer la actual; las demás esperan. Ver docs/hoy.md. */
let firmaHoy = '';        // «día|franja» de lo que se está mostrando; si cambia, la pantalla se recarga sola
let completando = false;  // evita que un doble toque en «Hecho» marque dos tareas
let animarCambio = false; // la próxima pantalla Hoy se dibuja con la animación de «tarea hecha / deshecha»
let progresoPrevio = 0;   // para que la barra de progreso se mueva desde donde estaba
let idActualMostrada = null; // tarea actual que se dibujó la última vez

function pantallaHoy() {
  const e = estadoHoy();
  firmaHoy = e.clave + '|' + e.franja;
  const animar = animarCambio;
  animarCambio = false;
  // La tarjeta solo entra con animación si la tarea actual ha cambiado (marcar una de «Después» no la cambia).
  const tarjetaNueva = animar && !!e.actual && e.actual.id !== idActualMostrada;
  idActualMostrada = e.actual ? e.actual.id : null;
  const partes = [cabecera('Hoy', textoFecha(), AYUDAS.hoy)];
  const racha = calcularRacha(e);
  if (racha.actual > 0) partes.push(filaRacha(racha.actual));
  const semana = tarjetaSemana();
  if (semana) partes.push(semana);
  if (e.sinTrabajo) partes.push(bandaSinTrabajo());
  if (e.total > 0) partes.push(progresoDelDia(e, animar));
  if (e.libre) {
    partes.push(tarjetaMensaje('Día libre de tareas', 'Hoy no tienes rutina. No cuenta como fallo ni como acierto.'));
  } else if (datos.tareas.length === 0) {
    partes.push(tarjetaMensaje('Tu rutina está vacía', 'Añade tus tareas y aquí verás la cadena de cada día.',
      h('a', { class: 'boton', href: '#/rutina' }, 'Crear mi rutina')));
  } else if (datos.tareas.every((x) => estaPausada(x, e.clave))) {
    partes.push(tarjetaMensaje('Tus tareas están en pausa', 'Reactívalas en Rutina cuando quieras volver a la cadena.',
      h('a', { class: 'boton', href: '#/rutina' }, 'Ir a Rutina')));
  } else if (e.total === 0) {
    partes.push(tarjetaMensaje('Hoy no tienes tareas', e.sinTrabajo ? 'Es un día sin trabajo y no te queda ninguna tarea que no sea solo de días de trabajo.' : 'Ninguna tarea de tu rutina toca este día.'));
  } else if (e.actual) {
    if (e.atrasadas.length) partes.push(grupoDeFilas('Atrasadas', e.atrasadas, 'atrasada', e.clave));
    partes.push(h('section', { class: 'grupo' }, h('h3', { class: 'grupo-titulo' }, 'Ahora'), tarjetaActual(e, tarjetaNueva)));
    if (e.siguientes.length) partes.push(grupoDeFilas('Después', e.siguientes, 'bloqueada', e.clave));
  } else if (e.atrasadas.length) {
    partes.push(grupoDeFilas('Atrasadas', e.atrasadas, 'atrasada', e.clave));
    partes.push(tarjetaMensaje('Sin más tareas por ahora', 'Te quedan las atrasadas de arriba.' + (e.proxima ? ' ' + textoProxima(e.proxima) : '')));
  } else if (e.visibles.length === 0) {
    partes.push(tarjetaMensaje('Aún no toca nada', textoProxima(e.proxima)));
  } else if (e.proxima) {
    partes.push(tarjetaMensaje('Todo hecho por ahora', textoProxima(e.proxima), null, true));
  } else {
    partes.push(tarjetaMensaje('Día completado', 'Has hecho todas las tareas de hoy.', null, true));
  }
  if (e.hechas.length) partes.push(grupoDeFilas('Hechas', e.hechas, 'hecha', e.clave));
  const copia = avisoCopia();
  if (copia) partes.push(copia);
  partes.push(pie());
  const main = h('main', animar ? { class: 'sin-entrada' } : null, partes);
  return main;
}

/* ---------- Resumen semanal y aviso de copia (ver docs/hoy.md) ---------- */

function diasEntre(a, b) { return Math.round((fechaDeClave(b) - fechaDeClave(a)) / 86400000); }

/* Cómo fue la semana que empieza en «lunes» (de lunes a domingo), a partir de los días ya cerrados. Como en las estadísticas,
   solo cuentan los días cumplidos o fallados. «dias» lleva el estado de cada día (null si no está en el historial). */
function resumenSemana(lunes) {
  const porFecha = new Map(datos.historial.map((d) => [d.fecha, d]));
  const fallos = new Map(); // Map y no un objeto: el id de una tarea es un texto cualquiera
  const dias = [], anotados = [];
  let cumplidos = 0, fallados = 0;
  for (let i = 0; i < 7; i++) {
    const dia = porFecha.get(sumarDias(lunes, i));
    const estado = dia ? estadoDia(dia) : null;
    dias.push(estado);
    if (estado !== 'cumplido' && estado !== 'fallado') continue;
    if (estado === 'cumplido') cumplidos++; else fallados++;
    if (dia.motivo || dia.nota) anotados.push({ fecha: dia.fecha, motivo: dia.motivo ? nombreMotivo(dia.motivo) : null, nota: dia.nota || null });
    dia.tareas.filter((x) => !x.hecha).forEach((x) => {
      const f = fallos.get(x.id) || { nombre: x.nombre, fallos: 0 };
      f.nombre = x.nombre; f.fallos++;
      fallos.set(x.id, f);
    });
  }
  const peor = [...fallos.values()].sort((a, b) => b.fallos - a.fallos || a.nombre.localeCompare(b.nombre, 'es'))[0] || null;
  return { dias, cumplidos, fallados, peor, anotados };
}

/* Los lunes: tarjeta con la semana anterior. Se cierra con «Entendido» y no vuelve hasta el lunes siguiente. */
function tarjetaSemana() {
  const f = diaLogico(ahora());
  if (f.getDay() !== 1) return null;
  const hoy = claveDia(f);
  if (leerLocal(CLAVE_SEMANA_VISTA) === hoy) return null;
  const r = resumenSemana(sumarDias(hoy, -7));
  const total = r.cumplidos + r.fallados;
  if (total === 0) return null;
  const tarjeta = h('section', { class: 'tarjeta-semana', 'aria-label': 'Resumen de la semana pasada' },
    h('div', { class: 'semana-cab' },
      h('strong', null, 'Tu semana pasada'),
      h('button', {
        type: 'button', class: 'semana-cerrar',
        onclick: () => {
          escribirLocal(CLAVE_SEMANA_VISTA, hoy);
          tarjeta.classList.add('saliendo');
          setTimeout(() => tarjeta.remove(), 220);
        },
      }, 'Entendido')),
    h('div', { class: 'semana-dias', 'aria-hidden': 'true' },
      DIAS.map((d, i) => h('span', { class: 'semana-dia ' + (r.dias[i] || 'nada') }, d.corto))),
    h('p', { class: 'semana-texto' }, 'Cumpliste ' + r.cumplidos + ' de ' + plural(total, 'día', 'días')),
    r.peor ? h('p', { class: 'texto semana-peor' }, 'La que más fallaste: ', h('strong', null, r.peor.nombre), ' (' + plural(r.peor.fallos, 'día', 'días') + ')') : null,
    r.anotados.slice(0, 3).map((a) => {
      const corta = a.nota && a.nota.length > 70 ? a.nota.slice(0, 70).trimEnd() + '…' : a.nota;
      const resto = [a.motivo, corta ? '«' + corta + '»' : null].filter(Boolean).join(', ');
      return h('p', { class: 'texto semana-anota' }, h('strong', null, DIAS.find((d) => d.id === fechaDeClave(a.fecha).getDay()).nombre), ': ' + resto);
    }));
  return tarjeta;
}

/* Si toca, devuelve { dias } (días desde la última copia; null si nunca se hizo una). Toca pasado un mes sin copia, o con una
   semana de historial y ninguna copia, salvo que se haya aplazado con «Luego». */
function avisoDeCopia() {
  if (datos.tareas.length === 0 && datos.historial.length === 0) return null;
  const hoy = claveDia(diaLogico(ahora()));
  const hasta = leerLocal(CLAVE_AVISO_COPIA);
  if (hasta && FECHA_CLAVE.test(hasta) && hoy < hasta) return null;
  const ultima = ultimaCopia();
  if (ultima) { const d = diasEntre(ultima, hoy); return d >= DIAS_AVISO_COPIA ? { dias: d } : null; }
  return datos.historial.length >= DIAS_PRIMER_AVISO ? { dias: null } : null;
}

/* Fila discreta al final de Hoy que lleva a la copia de seguridad. «Luego» la aplaza siete días. */
function avisoCopia() {
  const a = avisoDeCopia();
  if (!a) return null;
  const texto = a.dias === null ? 'Aún no has guardado ninguna copia de tus datos.' : 'Hace ' + plural(a.dias, 'día', 'días') + ' que no guardas una copia.';
  const caja = h('div', { class: 'aviso-copia' },
    h('a', { class: 'aviso-copia-enlace', href: '#/copia' }, icono('copia'),
      h('span', null, h('strong', null, 'Guarda una copia'), h('small', null, texto))),
    h('button', {
      type: 'button', class: 'aviso-copia-luego',
      onclick: () => {
        escribirLocal(CLAVE_AVISO_COPIA, sumarDias(claveDia(diaLogico(ahora())), 7));
        caja.classList.add('saliendo');
        setTimeout(() => caja.remove(), 220);
        mostrarToast('Te lo recuerdo en 7 días');
      },
    }, 'Luego'));
  return caja;
}

/* Aviso de que hoy es un día sin trabajo (la rutina cuenta como siempre, salvo las tareas de trabajo). */
function bandaSinTrabajo() {
  return h('div', { class: 'banda-libre' }, icono('sinTrabajo'),
    h('span', null, h('strong', null, 'Día sin trabajo'), h('small', null, 'Las tareas de trabajo no aparecen hoy.')));
}

function textoProxima(franja) {
  return 'Las tareas de la ' + franja.nombre.toLowerCase() + ' aparecen a las ' + franja.desde + ':00.';
}

/* «2 de 5 tareas» con una barra, y cuántas importantes quedan. */
function progresoDelDia(e, animar) {
  const fraccion = e.totalHechas / e.total;
  const relleno = h('span', { class: 'progreso-relleno' });
  relleno.style.transform = 'scaleX(' + (animar ? progresoPrevio : fraccion) + ')';
  if (animar) requestAnimationFrame(() => requestAnimationFrame(() => { relleno.style.transform = 'scaleX(' + fraccion + ')'; }));
  progresoPrevio = fraccion;
  let importantes = null;
  if (e.importantesPendientes > 0) {
    importantes = h('span', { class: 'etiqueta' },
      e.importantesPendientes + (e.importantesPendientes === 1 ? ' importante pendiente' : ' importantes pendientes'));
  } else if (e.hayImportantes) {
    importantes = h('span', { class: 'etiqueta suave' }, 'Importantes hechas');
  }
  return h('section', { class: 'progreso' },
    h('div', { class: 'progreso-fila' },
      h('span', { class: 'progreso-texto' }, h('strong', null, e.totalHechas + ' de ' + e.total), ' ' + (e.total === 1 ? 'tarea' : 'tareas')),
      importantes),
    h('div', {
      class: 'progreso-pista', role: 'progressbar', 'aria-label': 'Tareas de hoy',
      'aria-valuemin': '0', 'aria-valuemax': String(e.total), 'aria-valuenow': String(e.totalHechas),
    }, relleno));
}

/* La tarea que toca ahora, grande. Las importantes van en negro. */
function tarjetaActual(e, animar) {
  const t = e.actual;
  const franja = FRANJAS.find((f) => f.id === t.franja);
  // Las tareas de esta franja: un punto por cada una (lleno = hecha, grande = la de ahora, hueco = pendiente).
  const deFranja = e.visibles.filter((x) => x.franja === t.franja);
  const hechasFranja = deFranja.filter((x) => e.ids.includes(x.id)).length;
  const textoPuestos = 'Tarea ' + (hechasFranja + 1) + ' de ' + deFranja.length;
  const siguiente = e.siguientes[0];
  const tarjeta = h('section', { class: 'tarjeta-actual' + (t.importante ? ' importante' : '') + (animar ? ' entra-lado' : '') },
    h('div', { class: 'actual-cab' },
      h('span', { class: 'actual-franja' }, iconoFranja(franja.id), franja.nombre),
      t.importante ? h('span', { class: 'actual-etiquetas' }, h('span', { class: 'etiqueta claro' }, 'Importante')) : null),
    h('h2', { class: 'actual-nombre' }, t.nombre),
    h('div', { class: 'actual-pie' },
      h('span', { class: 'puntos', role: 'img', 'aria-label': textoPuestos + ' de esta franja' },
        deFranja.map((x) => h('span', { class: 'punto' + (e.ids.includes(x.id) ? ' hecho' : x.id === t.id ? ' ahora' : '') }))),
      h('span', { class: 'actual-siguiente' }, siguiente ? 'Después: ' + siguiente.nombre : 'Es la última de esta franja')),
    h('button', { type: 'button', class: 'boton', onclick: () => completarTarea(t.id, tarjeta) }, icono('ok'), 'Hecho'));
  return tarjeta;
}

/* Mensaje cuando no hay tarea que hacer. Con «sello» lleva una marca que se dibuja. */
function tarjetaMensaje(titulo, texto, accion, sello) {
  return h('section', { class: 'tarjeta-mensaje' },
    sello ? h('span', { class: 'sello' }, icono('ok')) : null,
    h('h2', null, titulo),
    h('p', { class: 'texto' }, texto),
    accion);
}

/* Filas: «Atrasadas» (de una franja ya pasada, con reloj y botón «Hecha»), «Después» (bloqueadas, con candado y un botón «Hecha» para darlas por hechas sin esperar a su turno)
   y «Hechas» (con la marca y un botón «Deshacer» por si el toque fue un error). «clave» = el día abierto. */
function grupoDeFilas(titulo, tareas, tipo, clave) {
  const fila = (t) => {
    const div = h('div', { class: 'fila ' + tipo },
      icono(tipo === 'hecha' ? 'ok' : tipo === 'atrasada' ? 'reloj' : 'candado'),
      h('span', { class: 'fila-texto' },
        h('span', { class: 'fila-nombre' }, t.nombre),
        t.importante ? h('span', { class: 'etiqueta' + (tipo === 'hecha' ? ' suave' : '') }, 'Importante') : null),
      tipo !== 'hecha' ? h('button', {
        type: 'button', class: 'fila-hecha', 'aria-label': 'Marcar «' + t.nombre + '» como hecha',
        onclick: () => completarTarea(t.id, div),
      }, icono('ok'), 'Hecha') : h('button', {
        type: 'button', class: 'fila-hecha deshacer', 'aria-label': 'Deshacer «' + t.nombre + '»: vuelve a estar pendiente',
        onclick: () => {
          div.classList.add('saliendo');
          div.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          setTimeout(() => deshacerTarea(clave, t.id), 200);
        },
      }, icono('deshacer'), 'Deshacer'));
    return h('li', null, div);
  };
  return h('section', { class: 'grupo' },
    h('h3', { class: 'grupo-titulo' }, titulo),
    h('ul', { class: 'lista' }, tareas.map(fila)));
}

/* Marca una tarea como hecha: se guarda al instante y el elemento sale antes de redibujar la pantalla.
   Puede ser la actual (su tarjeta) o una de «Después» (su fila), para los días en que el orden real es otro:
   la actual, si no era ella, sigue pendiente. Nunca una tarea de una franja que aún no ha llegado. */
function completarTarea(id, elemento) {
  if (completando) return;
  const e = estadoHoy();
  const tarea = e.actual && e.actual.id === id ? e.actual : e.siguientes.concat(e.atrasadas).find((t) => t.id === id);
  if (!tarea) return;
  completando = true;
  if (!datos.hechas[e.clave]) datos.hechas[e.clave] = [];
  datos.hechas[e.clave].push(id);
  guardarDatos();
  elemento.classList.add('saliendo');
  elemento.querySelectorAll('button').forEach((b) => { b.disabled = true; });
  setTimeout(() => {
    completando = false;
    animarCambio = true;
    avisoPendiente = {
      texto: 'Tarea hecha',
      accion: { texto: 'Deshacer', alPulsar: () => deshacerTarea(e.clave, id) },
    };
    render();
  }, 260);
}

/* Deshace una tarea hecha (la última o cualquier otra de hoy), y solo mientras el día sigue abierto. */
function deshacerTarea(clave, id) {
  const lista = datos.hechas[clave] || [];
  const i = lista.indexOf(id);
  if (i < 0 || estadoHoy().clave !== clave) return;
  lista.splice(i, 1);
  guardarDatos();
  animarCambio = true;
  avisoPendiente = { texto: 'La tarea vuelve a estar pendiente' };
  render();
}

/* Recarga Hoy cuando cambia la franja o el día (por ejemplo a las 14:00 o a la 01:00) sin tener que tocar nada. */
function vigilarLaHora() {
  const revisar = () => {
    if (completando) return;
    // A la 01:00 el día termina: se cierra y, si no hay nada abierto encima, se redibuja la pantalla.
    const cerrados = cerrarDiasPasados();
    const libre = !hayFormularioAbierto();
    if (cerrados) { if (libre) render(); avisarCierre(cerrados); return; }
    if (!firmaHoy || hojaAbierta) return;
    const e = estadoHoy();
    if (e.clave + '|' + e.franja !== firmaHoy) render();
  };
  setInterval(revisar, 15000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisar(); });
}

let ordenando = false;     // modo «Ordenar» de Rutina: las filas muestran flechas y no abren la edición
let ordenCambiado = false; // se movió alguna tarea en este modo (para avisar al salir)

/* conMover: la franja tiene más de una tarea, así que cada fila lleva sus flechas (solo visibles en modo Ordenar). */
function filaTarea(t, conMover) {
  const resaltar = avisoPendiente && avisoPendiente.resaltar === t.id;
  const hoyClave = claveDia(diaLogico(ahora()));
  const pausa = !t.pausadaDesde ? null : hoyClave >= t.pausadaDesde ? 'Pausada' : 'Pausa desde mañana';
  const li = h('li', { class: conMover ? 'con-mover' : null }, h('a', {
    class: 'fila' + (resaltar ? ' resaltada' : '') + (pausa === 'Pausada' ? ' pausada' : ''), href: '#/rutina/' + encodeURIComponent(t.id),
    onclick: (e) => { if (ordenando) e.preventDefault(); },
  },
    h('span', { class: 'fila-texto' },
      h('strong', null, t.nombre),
      h('span', { class: 'fila-dias', role: 'img', 'aria-label': textoDias(t.dias) },
        DIAS.map((d) => h('span', { class: t.dias.includes(d.id) ? 'activo' : null, 'aria-hidden': 'true' }, d.corto)))
    ),
    h('span', { class: 'etiquetas' },
      t.importante ? h('span', { class: 'etiqueta' }, 'Importante') : null,
      t.soloTrabajo ? h('span', { class: 'etiqueta suave' }, 'Solo trabajo') : null,
      pausa ? h('span', { class: 'etiqueta suave' }, pausa) : null
    )
  ));
  if (conMover) {
    const boton = (delta, ic, texto) => h('button', {
      type: 'button', class: 'mover-boton', 'aria-label': texto + ' «' + t.nombre + '»',
      onclick: (e) => moverFila(li, t.id, delta, e.currentTarget),
    }, icono(ic));
    li.append(h('div', { class: 'mover' }, boton(-1, 'arriba', 'Subir'), boton(1, 'chevron', 'Bajar')));
  }
  return li;
}

/* Deshabilita «subir» en la primera fila y «bajar» en la última. */
function actualizarFlechas(ul) {
  const filas = [...ul.children];
  filas.forEach((li, k) => {
    const [subir, bajar] = li.querySelectorAll('.mover-boton');
    if (subir) subir.disabled = k === 0;
    if (bajar) bajar.disabled = k === filas.length - 1;
  });
}

/* Mueve la fila en pantalla con una animación (cada fila se desliza desde su sitio anterior) y guarda el nuevo orden. */
function moverFila(li, id, delta, pulsado) {
  const vecina = delta < 0 ? li.previousElementSibling : li.nextElementSibling;
  if (!vecina || !moverTarea(id, delta)) return;
  ordenCambiado = true;
  const ul = li.parentElement;
  const antes = [li.getBoundingClientRect().top, vecina.getBoundingClientRect().top];
  if (delta < 0) ul.insertBefore(li, vecina); else ul.insertBefore(vecina, li);
  const despues = [li.getBoundingClientRect().top, vecina.getBoundingClientRect().top];
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && li.animate) {
    const opciones = { duration: 260, easing: 'cubic-bezier(.2, .8, .2, 1)' };
    li.animate([{ transform: 'translateY(' + (antes[0] - despues[0]) + 'px)' }, { transform: 'none' }], opciones);
    vecina.animate([{ transform: 'translateY(' + (antes[1] - despues[1]) + 'px)' }, { transform: 'none' }], opciones);
  }
  actualizarFlechas(ul);
  // Mover el elemento en el documento le quita el foco: se devuelve al mismo botón, o al otro si ya no puede usarse.
  const botones = li.querySelectorAll('.mover-boton');
  (pulsado.disabled ? [...botones].find((b) => !b.disabled) : pulsado)?.focus({ preventScroll: true });
}

/* Franja que se pliega y despliega con una animación suave. Recuerda cómo la dejó el usuario. */
function franjaDesplegable(franja, tareas) {
  const ui = cargarUI();
  // Si se acaba de guardar una tarea de esta franja, se abre para que se vea el resultado.
  const resaltada = avisoPendiente && tareas.some((t) => t.id === avisoPendiente.resaltar);
  if (resaltada && ui.franjasCerradas.includes(franja.id)) {
    ui.franjasCerradas = ui.franjasCerradas.filter((id) => id !== franja.id);
    guardarUI(ui);
  }
  let abierta = !ui.franjasCerradas.includes(franja.id);

  const cuerpo = h('div', { class: 'plegable' + (abierta ? '' : ' cerrada'), id: 'franja-' + franja.id },
    h('div', { class: 'plegable-interior' },
      tareas.length ? h('ul', { class: 'lista' }, tareas.map((t) => filaTarea(t, tareas.length > 1))) : h('p', { class: 'vacio' }, 'Sin tareas en esta franja.')
    )
  );
  const lista = cuerpo.querySelector('ul');
  if (lista) actualizarFlechas(lista);
  cuerpo.inert = !abierta; // lo plegado no se puede tocar ni enfocar

  const boton = h('button', {
    type: 'button', class: 'franja-cab', 'aria-expanded': String(abierta), 'aria-controls': cuerpo.id,
    onclick: () => {
      abierta = !abierta;
      boton.setAttribute('aria-expanded', String(abierta));
      cuerpo.classList.toggle('cerrada', !abierta);
      cuerpo.inert = !abierta;
      const actual = cargarUI();
      actual.franjasCerradas = actual.franjasCerradas.filter((id) => id !== franja.id);
      if (!abierta) actual.franjasCerradas.push(franja.id);
      guardarUI(actual);
    },
  },
    h('span', { class: 'franja-titulo' },
      icono('chevron'),
      iconoFranja(franja.id),
      franja.nombre,
      tareas.length ? h('span', { class: 'contador', 'aria-label': tareas.length + (tareas.length === 1 ? ' tarea' : ' tareas') }, String(tareas.length)) : null
    ),
    h('span', { class: 'texto' }, franja.horas)
  );

  return h('section', { class: 'franja' }, h('h2', null, boton), cuerpo);
}

/* Fila de Rutina que lleva a «Días libres» y resume lo próximo. */
function enlaceLibres() {
  const hoy = claveDia(diaLogico(ahora()));
  const proximo = datos.libres.slice().sort((a, b) => (a.desde < b.desde ? -1 : 1)).find((r) => r.hasta >= hoy);
  const resumen = !proximo ? 'Sin trabajo o libres de tareas'
    : (proximo.desde <= hoy ? 'Ahora: ' : 'Próximo: ') + textoRango(proximo) + ' (' + TIPOS_LIBRE.find((x) => x.id === proximo.tipo).corto + ')';
  return h('a', { class: 'fila fila-enlace', href: '#/libres' },
    h('span', { class: 'fila-texto' }, h('strong', null, 'Días libres'), h('span', { class: 'texto' }, resumen)),
    icono('adelante'));
}

/* Fila de Más que lleva a la pantalla de novedades. */
function enlaceNovedades() {
  return h('a', { class: 'fila fila-enlace', href: '#/novedades' },
    h('span', { class: 'fila-texto' }, h('strong', null, 'Novedades'), h('span', { class: 'texto' }, 'Cambios de cada versión')),
    icono('adelante'));
}

/* Bloque de Más para elegir el tema. «auto» sigue al iPhone. tema.js lo aplica; aquí solo se guarda la elección. */
function bloqueApariencia() {
  const nombres = { auto: 'Auto', claro: 'Claro', oscuro: 'Oscuro' };
  return h('section', { class: 'fila apariencia' },
    h('strong', null, 'Apariencia'),
    grupoSegmentado('Apariencia', [
      { valor: 'auto', texto: nombres.auto }, { valor: 'claro', texto: nombres.claro }, { valor: 'oscuro', texto: nombres.oscuro },
    ], temaGuardado(), (valor) => {
      aplicarTema(valor);
      if (escribirLocal(CLAVE_TEMA, valor)) mostrarToast('Apariencia: ' + nombres[valor].toLowerCase());
      else mostrarToast('No se pudo guardar la apariencia', null, true);
    }));
}

/* Pantalla «Más»: lo que no se usa cada día. */
function pantallaMas() {
  return h('main', null,
    cabecera('Más', null, AYUDAS.mas),
    enlaceLibres(),
    enlaceCopia(),
    enlaceNovedades(),
    bloqueApariencia(),
    pie());
}

function pantallaRutina() {
  const secciones = FRANJAS.map((f) => franjaDesplegable(f, tareasDeFranja(f.id)));
  const sePuedeOrdenar = FRANJAS.some((f) => tareasDeFranja(f.id).length > 1);
  if (!sePuedeOrdenar) ordenando = false;
  const botonOrden = h('button', {
    type: 'button', class: 'boton claro', 'aria-pressed': String(ordenando),
    onclick: () => {
      ordenando = !ordenando;
      main.classList.toggle('ordenando', ordenando);
      botonOrden.setAttribute('aria-pressed', String(ordenando));
      botonOrden.replaceChildren(icono(ordenando ? 'ok' : 'ordenar'), ordenando ? 'Listo' : 'Ordenar');
      if (!ordenando && ordenCambiado) { ordenCambiado = false; mostrarToast('Orden guardado'); }
    },
  }, icono(ordenando ? 'ok' : 'ordenar'), ordenando ? 'Listo' : 'Ordenar');
  const main = h('main', { class: ordenando ? 'ordenando' : null },
    cabecera('Rutina', null, AYUDAS.rutina),
    h('div', { class: 'acciones-rutina' },
      h('a', { class: 'boton', href: '#/rutina/nueva' }, icono('mas'), 'Añadir tarea'),
      sePuedeOrdenar ? botonOrden : null),
    secciones,
    pie()
  );
  return main;
}

function pantallaFormulario(id) {
  const existente = id ? datos.tareas.find((t) => t.id === id && !t.eliminadaDesde) : null;
  if (id && !existente) { location.hash = '#/rutina'; return h('main'); }
  const b = existente
    ? { nombre: existente.nombre, franja: existente.franja, dias: new Set(existente.dias), importante: existente.importante, soloTrabajo: existente.soloTrabajo, pausada: !!existente.pausadaDesde }
    : { nombre: '', franja: 'manana', dias: new Set([1, 2, 3, 4, 5]), importante: false, soloTrabajo: false, pausada: false };

  const error = h('p', { class: 'error', role: 'alert' });
  const campoNombre = h('input', {
    type: 'text', id: 'nombre', maxlength: '60', autocomplete: 'off', enterkeyhint: 'done', value: b.nombre,
    oninput: (e) => { b.nombre = e.target.value; },
  });

  const botonesDias = DIAS.map((d) => {
    const boton = h('button', {
      type: 'button', class: 'dia', 'aria-label': d.nombre,
      onclick: () => {
        if (b.dias.has(d.id)) b.dias.delete(d.id); else b.dias.add(d.id);
        boton.setAttribute('aria-pressed', String(b.dias.has(d.id)));
      },
    }, d.corto);
    boton.setAttribute('aria-pressed', String(b.dias.has(d.id)));
    return boton;
  });

  let borrarPulsado = false;
  const botonBorrar = existente ? h('button', {
    type: 'button', class: 'boton-borrar',
    onclick: () => {
      if (!borrarPulsado) {
        borrarPulsado = true;
        botonBorrar.textContent = 'Pulsa otra vez para borrar';
        botonBorrar.classList.add('confirmar');
        return;
      }
      const desdeManana = borrarTarea(existente.id);
      avisoPendiente = { texto: desdeManana ? 'Se elimina desde mañana' : 'Tarea eliminada' };
      location.hash = '#/rutina';
    },
  }, 'Eliminar tarea') : null;

  const formulario = h('form', {
    class: 'formulario', novalidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      const estabaPausada = !!existente && !!existente.pausadaDesde; // antes de guardar: guardarTarea cambia el mismo objeto
      const resultado = guardarTarea(existente ? existente.id : null, b);
      if (resultado.error) { error.textContent = resultado.error; return; }
      const texto = !existente ? 'Tarea añadida' : !estabaPausada && b.pausada ? 'Tarea pausada desde mañana'
        : estabaPausada && !b.pausada ? 'Tarea reactivada' : resultado.sigueHoy ? 'Guardado. Hoy sigue contando' : 'Cambios guardados';
      avisoPendiente = { texto, resaltar: resultado.id };
      location.hash = '#/rutina';
    },
  },
    h('div', { class: 'campo' }, h('label', { for: 'nombre' }, 'Nombre'), campoNombre),
    h('div', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Franja del día'),
      grupoSegmentado('Franja del día', FRANJAS.map((f) => ({ valor: f.id, texto: f.nombre })), b.franja, (v) => { b.franja = v; })),
    h('div', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Días de la semana'),
      h('div', { class: 'dias', role: 'group', 'aria-label': 'Días de la semana' }, botonesDias)),
    h('div', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, 'Importancia'),
      grupoSegmentado('Importancia', [{ valor: 'normal', texto: 'Normal' }, { valor: 'importante', texto: 'Importante' }],
        b.importante ? 'importante' : 'normal', (v) => { b.importante = v === 'importante'; })),
    interruptor('Solo días de trabajo', 'Desaparece en los días sin trabajo, vacaciones incluidas.', b.soloTrabajo, (v) => { b.soloTrabajo = v; }),
    existente ? interruptor('Pausar tarea', 'Deja de aparecer en Hoy desde mañana. Lo ya cerrado no cambia y puedes reactivarla cuando quieras.', b.pausada, (v) => { b.pausada = v; }) : null,
    error,
    h('button', { type: 'submit', class: 'boton' }, 'Guardar'),
    botonBorrar
  );

  return h('main', null,
    h('a', { class: 'volver', href: '#/rutina' }, icono('atras'), 'Rutina'),
    cabecera(existente ? 'Editar tarea' : 'Nueva tarea', null, AYUDAS.tarea),
    formulario
  );
}

/* ---------- Días libres (ver docs/libres.md) ---------- */

function textoRango(r) {
  const a = fechaDeClave(r.desde), b = fechaDeClave(r.hasta);
  const anioActual = diaLogico(ahora()).getFullYear();
  const f = (d, o) => d.toLocaleDateString('es-ES', o);
  const sufijo = a.getFullYear() !== anioActual || b.getFullYear() !== anioActual ? ' ' + b.getFullYear() : '';
  if (r.desde === r.hasta) { const x = f(a, { weekday: 'short', day: 'numeric', month: 'short' }); return x.charAt(0).toUpperCase() + x.slice(1) + sufijo; }
  const diaMes = { day: 'numeric', month: 'short' };
  const mismoMes = a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
  return (mismoMes ? String(a.getDate()) : f(a, diaMes)) + ' al ' + f(b, diaMes) + sufijo;
}

function diasDeRango(r) { return Math.round((fechaDeClave(r.hasta) - fechaDeClave(r.desde)) / 86400000) + 1; }

/* Une los rangos del mismo tipo que se tocan o se solapan, y los deja ordenados. */
function normalizarLibres(lista) {
  const unidos = [];
  for (const tipo of TIPOS_LIBRE.map((x) => x.id)) {
    const orden = lista.filter((r) => r.tipo === tipo).map((r) => ({ desde: r.desde, hasta: r.hasta, tipo }))
      .sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0));
    let ultimo = null;
    for (const r of orden) {
      if (ultimo && r.desde <= sumarDias(ultimo.hasta, 1)) { if (r.hasta > ultimo.hasta) ultimo.hasta = r.hasta; } else { unidos.push(r); ultimo = r; }
    }
  }
  return unidos.sort((a, b) => (a.desde < b.desde ? -1 : a.desde > b.desde ? 1 : 0));
}

const HORA_LIMITE_HOY = 12; // el día de hoy solo se puede declarar libre antes de esta hora

/* ¿Se puede declarar libre el día de hoy? Solo antes de las 12:00. Entre las 00:00 y la 01:00 todavía es «ayer», así que
   cuenta como tarde (24 + hora), para que no sirva de rendija a medianoche. */
function puedeDeclararHoy() {
  const hora = ahora().getHours();
  return (hora < INICIO_DIA ? hora + 24 : hora) < HORA_LIMITE_HOY;
}

/* Declara días libres de un tipo. Solo desde hoy en adelante (y hoy solo hasta las 12:00): no se pueden declarar días ya pasados (sería hacer trampa). */
function agregarLibres(desde, hasta, tipo) {
  const hoy = claveDia(diaLogico(ahora()));
  const valida = (c) => /^\d{4}-\d{2}-\d{2}$/.test(c) && claveDia(fechaDeClave(c)) === c;
  if (!TIPOS_LIBRE.some((x) => x.id === tipo)) return { error: 'Elige el tipo de día.' };
  if (!valida(desde) || !valida(hasta)) return { error: 'Elige el día de inicio y el de fin.' };
  if (desde < hoy) return { error: 'No se pueden declarar días que ya han pasado.' };
  if (desde === hoy && !puedeDeclararHoy()) return { error: 'El día de hoy solo se puede declarar libre hasta las ' + HORA_LIMITE_HOY + ':00.' };
  if (hasta < desde) return { error: 'El último día no puede ser anterior al primero.' };
  if (hasta > sumarDias(desde, 365)) return { error: 'Como máximo, un año seguido.' };
  datos.libres = normalizarLibres(datos.libres.concat({ desde, hasta, tipo }));
  guardarDatos();
  return { ok: true };
}

function quitarLibres(rango) {
  datos.libres = datos.libres.filter((r) => !(r.desde === rango.desde && r.hasta === rango.hasta && r.tipo === rango.tipo));
  guardarDatos();
}

function pantallaLibres() {
  const hoy = claveDia(diaLogico(ahora()));
  let tipo = 'trabajo';
  const error = h('p', { class: 'error', role: 'alert' });
  const hoyPermitido = puedeDeclararHoy();
  const primero = hoyPermitido ? hoy : sumarDias(hoy, 1); // pasadas las 12:00, el primer día que se puede declarar es mañana
  const campoDesde = h('input', { type: 'date', id: 'libre-desde', min: primero, value: primero });
  const campoHasta = h('input', { type: 'date', id: 'libre-hasta', min: primero, value: primero });
  campoDesde.addEventListener('change', () => {
    if (campoDesde.value) { campoHasta.min = campoDesde.value; if (!campoHasta.value || campoHasta.value < campoDesde.value) campoHasta.value = campoDesde.value; }
  });
  const datosTipo = () => TIPOS_LIBRE.find((x) => x.id === tipo);
  const anadir = (desde, hasta, t) => {
    const r = agregarLibres(desde, hasta, t);
    if (r.error) { error.textContent = r.error; return; }
    const info = TIPOS_LIBRE.find((x) => x.id === t);
    avisoPendiente = { texto: desde === hasta ? info.uno : info.varios, resaltar: desde };
    render();
  };

  // Formulario de varios días: la explicación cambia con el tipo elegido.
  const pista = h('small', { class: 'pista' });
  const actualizar = () => { pista.textContent = datosTipo().pista; };

  // Botones de «hoy», uno por tipo. Se pintan según cómo esté hoy y la hora.
  const notaHoy = h('small', { class: 'pista' });
  const rapidos = TIPOS_LIBRE.map((x) => ({
    x, boton: h('button', { type: 'button', class: 'boton claro ancho', onclick: () => anadir(hoy, hoy, x.id) }),
  }));
  const pintarRapidos = () => {
    const actual = tipoDia(hoy);
    notaHoy.hidden = hoyPermitido;
    notaHoy.textContent = hoyPermitido ? '' : 'Para hoy, solo hasta las ' + HORA_LIMITE_HOY + ':00.';
    rapidos.forEach(({ x, boton }) => {
      const ya = actual === x.id || actual === 'tareas'; // «libre de tareas» manda sobre «sin trabajo»
      boton.disabled = ya || !hoyPermitido;
      boton.replaceChildren(icono(x.id === 'tareas' ? 'libre' : 'sinTrabajo'),
        ya ? 'Hoy ya es un día ' + TIPOS_LIBRE.find((t) => t.id === actual).corto : 'Hoy: ' + x.corto);
    });
  };

  const programados = normalizarLibres(datos.libres).filter((r) => r.hasta >= hoy);
  const fila = (r) => {
    let pulsado = false, reloj = null;
    const quitar = h('button', {
      type: 'button', class: 'quitar',
      onclick: () => {
        if (!pulsado) {
          pulsado = true; quitar.textContent = 'Confirmar'; quitar.classList.add('confirmar');
          reloj = setTimeout(() => { pulsado = false; quitar.textContent = 'Quitar'; quitar.classList.remove('confirmar'); }, 3000);
          return;
        }
        clearTimeout(reloj);
        quitarLibres(r);
        avisoPendiente = { texto: 'Día libre quitado' };
        render();
      },
    }, 'Quitar');
    const nombreTipo = TIPOS_LIBRE.find((x) => x.id === r.tipo);
    quitar.setAttribute('aria-label', 'Quitar ' + nombreTipo.corto + ': ' + textoRango(r));
    const resaltada = avisoPendiente && avisoPendiente.resaltar >= r.desde && avisoPendiente.resaltar <= r.hasta; // el rango que contiene lo recién añadido (puede haberse unido a otro)
    const n = diasDeRango(r);
    return h('li', null, h('div', { class: 'fila' + (resaltada ? ' resaltada' : '') },
      h('span', { class: 'fila-texto' }, h('strong', null, textoRango(r)),
        h('span', { class: 'texto' }, (r.desde <= hoy ? 'En curso: ' : '') + nombreTipo.nombre + ', ' + n + (n === 1 ? ' día' : ' días'))),
      quitar));
  };
  const main = h('main', null,
    h('a', { class: 'volver', href: '#/mas' }, icono('atras'), 'Más'),
    cabecera('Días libres', null, AYUDAS.libres),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Hoy'),
      rapidos.map((r) => r.boton),
      notaHoy),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Varios días'),
      h('form', {
        class: 'formulario', novalidate: true,
        onsubmit: (e) => { e.preventDefault(); anadir(campoDesde.value, campoHasta.value, tipo); },
      },
        h('div', { class: 'campo' },
          h('span', { class: 'etiqueta-campo' }, 'Tipo de día'),
          grupoSegmentado('Tipo de día', TIPOS_LIBRE.map((x) => ({ valor: x.id, texto: x.nombre })), tipo, (v) => { tipo = v; actualizar(); }),
          pista),
        h('div', { class: 'campos-fecha' },
          h('div', { class: 'campo' }, h('label', { for: 'libre-desde' }, 'Desde'), campoDesde),
          h('div', { class: 'campo' }, h('label', { for: 'libre-hasta' }, 'Hasta'), campoHasta)),
        error,
        h('button', { type: 'submit', class: 'boton claro ancho' }, 'Añadir días libres'))),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Programados'),
      programados.length ? h('ul', { class: 'lista' }, programados.map(fila)) : h('p', { class: 'vacio' }, 'No tienes días libres programados.')),
    pie());
  actualizar();
  pintarRapidos();
  return main;
}

/* ---------- Copia de seguridad (ver docs/copia.md) ---------- */

const CLAVE_ULTIMA_COPIA = 'dailysil.copia.ultima'; // fecha de la última copia guardada (no forma parte de los datos)
const CLAVE_ANTERIOR = CLAVE_DATOS + '.anterior';   // los datos de antes de restaurar o borrar, por si hace falta recuperarlos
const TAMANO_MAX_COPIA = 5 * 1024 * 1024;

function ultimaCopia() {
  try { const f = localStorage.getItem(CLAVE_ULTIMA_COPIA); return FECHA_CLAVE.test(f) ? f : null; } catch (e) { return null; }
}

function textoFechaCorta(clave, conAnio) {
  return fechaDeClave(clave).toLocaleDateString('es-ES', conAnio ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
}

function guardarCopiaAnterior() {
  try { localStorage.setItem(CLAVE_ANTERIOR, JSON.stringify(datos)); } catch (e) { /* si no cabe, se sigue sin ella */ }
}

/* Lee el texto de un archivo de copia y lo comprueba entero. Devuelve { datos, resumen } o { error }.
   No se fía del archivo: reconstruye cada dato con la forma esperada y rechaza la copia entera si algo no cuadra. */
function validarCopia(texto) {
  let o;
  try { o = JSON.parse(texto); } catch (e) { return { error: 'El archivo no es una copia de DailySil.' }; }
  if (!o || o.app !== 'DailySil' || typeof o.formato !== 'number' || !o.datos || typeof o.datos !== 'object') return { error: 'El archivo no es una copia de DailySil.' };
  if (o.formato > 1) return { error: 'Es una copia de una versión más nueva de DailySil. Actualiza la app y vuelve a intentarlo.' };
  const d = o.datos, malo = { error: 'La copia está dañada o no tiene el formato esperado.' };
  if (d.version !== 1 || !Array.isArray(d.tareas)) return malo;
  const cadena = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
  const ids = new Set(), tareas = [];
  for (const x of d.tareas) {
    if (!x || !cadena(x.id, 80) || ids.has(x.id) || !cadena(x.nombre, 120) || !FRANJAS.some((f) => f.id === x.franja)
      || !Array.isArray(x.dias) || !x.dias.every((n) => Number.isInteger(n) && n >= 0 && n <= 6)
      || typeof x.importante !== 'boolean' || typeof x.soloTrabajo !== 'boolean') return malo;
    ids.add(x.id);
    const tarea = { id: x.id, orden: Number.isFinite(x.orden) ? x.orden : tareas.length + 1, nombre: x.nombre, franja: x.franja,
      dias: [...new Set(x.dias)], importante: x.importante, soloTrabajo: x.soloTrabajo };
    for (const campo of ['pausadaDesde', 'eliminadaDesde', 'conservaHoy']) {
      if (typeof x[campo] === 'string' && FECHA_CLAVE.test(x[campo])) tarea[campo] = x[campo];
    }
    tareas.push(tarea);
  }
  const hechas = {};
  if (d.hechas !== undefined) {
    if (!d.hechas || typeof d.hechas !== 'object' || Array.isArray(d.hechas)) return malo;
    for (const [k, v] of Object.entries(d.hechas)) {
      if (!FECHA_CLAVE.test(k) || !Array.isArray(v) || !v.every((id) => typeof id === 'string')) return malo;
      hechas[k] = v.slice();
    }
  }
  const historial = [], fechas = new Set();
  if (d.historial !== undefined && !Array.isArray(d.historial)) return malo;
  for (const dia of d.historial || []) {
    if (!dia || !FECHA_CLAVE.test(dia.fecha) || fechas.has(dia.fecha) || !Array.isArray(dia.tareas)) return malo;
    fechas.add(dia.fecha);
    const lista = [];
    for (const x of dia.tareas) {
      if (!x || !cadena(x.id, 80) || typeof x.nombre !== 'string' || x.nombre.length > 120 || typeof x.importante !== 'boolean' || typeof x.hecha !== 'boolean') return malo;
      lista.push({ id: x.id, nombre: x.nombre, franja: FRANJAS.some((f) => f.id === x.franja) ? x.franja : 'manana', importante: x.importante, hecha: x.hecha });
    }
    const limpio = { fecha: dia.fecha, tareas: lista };
    if (dia.libre === true) limpio.libre = true;
    if (dia.sinTrabajo === true) limpio.sinTrabajo = true;
    if (typeof dia.nota === 'string' && dia.nota.trim()) limpio.nota = dia.nota.trim().slice(0, LIMITE_NOTA);
    if (typeof dia.motivo === 'string' && nombreMotivo(dia.motivo)) limpio.motivo = dia.motivo;
    historial.push(limpio);
  }
  historial.sort((a, b) => (a.fecha < b.fecha ? -1 : 1));
  let cerradoHasta = d.cerradoHasta === undefined ? null : d.cerradoHasta;
  if (cerradoHasta !== null && !FECHA_CLAVE.test(cerradoHasta)) return malo;
  if (cerradoHasta === null && historial.length) cerradoHasta = historial[historial.length - 1].fecha;
  const exportado = typeof o.exportado === 'string' && FECHA_CLAVE.test(o.exportado.slice(0, 10)) ? o.exportado.slice(0, 10) : null;
  return {
    datos: { version: 1, tareas, hechas, historial, cerradoHasta, libres: normalizarRangosLibres(d.libres) },
    resumen: { tareas: tareas.length, dias: historial.length, exportado },
  };
}

/* Crea el archivo y lo entrega: con el menú de compartir (iPhone: «Guardar en Archivos») o, si no hay, como descarga.
   Devuelve 'compartida', 'descargada' o null si la persona canceló. */
async function exportarCopia() {
  const clave = claveDia(diaLogico(ahora()));
  const nombre = 'dailysil-copia-' + clave + '.json';
  const texto = JSON.stringify({ app: 'DailySil', formato: 1, exportado: clave + 'T' + new Date().toTimeString().slice(0, 8), version: APP_VERSION, datos }, null, 2);
  try {
    const archivo = new File([texto], nombre, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
      await navigator.share({ files: [archivo], title: 'Copia de DailySil' });
      return 'compartida';
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return null; // la persona cerró el menú de compartir
    // cualquier otro fallo: se intenta la descarga
  }
  const url = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
  const enlace = h('a', { href: url, download: nombre });
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  return 'descargada';
}

/* Cambia los datos por los de una copia ya comprobada. Devuelve cuántos días ha cerrado después (los que van de la copia a hoy). */
function restaurarCopia(nuevos) {
  guardarCopiaAnterior();
  datos = nuevos;
  guardarDatos();
  return cerrarDiasPasados();
}

/* Borra el historial y las marcas de hoy, pero deja la rutina y los días libres. Pensado para empezar de cero tras las pruebas. */
function borrarHistorial() {
  guardarCopiaAnterior();
  datos.historial = [];
  datos.hechas = {};
  datos.cerradoHasta = null;
  guardarDatos();
}

/* Fila de Rutina que lleva a la copia de seguridad. */
function enlaceCopia() {
  const f = ultimaCopia();
  return h('a', { class: 'fila fila-enlace', href: '#/copia' },
    h('span', { class: 'fila-texto' }, h('strong', null, 'Copia de seguridad'),
      h('span', { class: 'texto' }, f ? 'Última copia: ' + textoFechaCorta(f) : 'Aún no has guardado ninguna')),
    icono('adelante'));
}

function pantallaCopia() {
  const hoy = claveDia(diaLogico(ahora()));
  const zona = h('div', { class: 'zona-copia', 'aria-live': 'polite' });
  const textoUltima = h('span', { class: 'texto' });
  const pintarUltima = () => { const f = ultimaCopia(); textoUltima.textContent = f ? 'Última copia: ' + textoFechaCorta(f, true) : 'Aún no has guardado ninguna copia.'; };
  pintarUltima();

  const botonGuardar = h('button', { type: 'button', class: 'boton ancho' }, icono('copia'), 'Guardar copia');
  botonGuardar.addEventListener('click', async () => {
    botonGuardar.disabled = true;
    const r = await exportarCopia();
    botonGuardar.disabled = false;
    if (!r) return;
    try { localStorage.setItem(CLAVE_ULTIMA_COPIA, hoy); } catch (e) { /* no es esencial */ }
    pintarUltima();
    mostrarToast(r === 'compartida' ? 'Copia lista' : 'Copia descargada');
  });

  const mostrarError = (texto) => zona.replaceChildren(h('p', { class: 'error', role: 'alert' }, texto));

  const confirmar = (r) => {
    let sinCerrar = 0;
    if (r.datos.cerradoHasta) for (let c = sumarDias(r.datos.cerradoHasta, 1); c < hoy && sinCerrar < 366; c = sumarDias(c, 1)) sinCerrar++;
    const partes = [
      r.resumen.exportado ? 'Copia del ' + textoFechaCorta(r.resumen.exportado, true) + '. ' : '',
      plural(r.resumen.tareas, 'tarea', 'tareas') + ' y ' + plural(r.resumen.dias, 'día de historial', 'días de historial') + '. ',
      'Reemplazará lo que tienes ahora.',
      sinCerrar > 0 ? ' Los ' + sinCerrar + (sinCerrar === 1 ? ' día' : ' días') + ' desde la copia hasta hoy se cerrarán como no hechos.' : '',
    ];
    const botonRestaurar = h('button', { type: 'button', class: 'boton ancho' }, 'Restaurar esta copia');
    botonRestaurar.addEventListener('click', () => {
      botonRestaurar.disabled = true;
      restaurarCopia(r.datos);
      avisoPendiente = { texto: 'Copia restaurada' };
      render();
    });
    zona.replaceChildren(tarjetaMensaje('Restaurar copia', partes.join(''),
      h('div', { class: 'acciones-copia' }, botonRestaurar,
        h('button', { type: 'button', class: 'boton claro ancho', onclick: () => zona.replaceChildren() }, 'Cancelar'))));
  };

  const entrada = h('input', { type: 'file', accept: 'application/json,.json', class: 'oculto', tabindex: '-1', 'aria-hidden': 'true' });
  entrada.addEventListener('change', async () => {
    const archivo = entrada.files && entrada.files[0];
    entrada.value = '';
    if (!archivo) return;
    if (archivo.size > TAMANO_MAX_COPIA) { mostrarError('El archivo es demasiado grande para ser una copia de DailySil.'); return; }
    let texto;
    try { texto = await archivo.text(); } catch (e) { mostrarError('No se ha podido leer el archivo.'); return; }
    const r = validarCopia(texto);
    if (r.error) mostrarError(r.error); else confirmar(r);
  });

  // Borrar historial: dos toques, como al quitar un día libre.
  const hayHistorial = datos.historial.length > 0 || Object.keys(datos.hechas).length > 0;
  let pulsado = false, reloj = null;
  const botonBorrar = h('button', { type: 'button', class: 'quitar' }, 'Borrar');
  botonBorrar.setAttribute('aria-label', 'Borrar el historial');
  botonBorrar.addEventListener('click', () => {
    if (!pulsado) {
      pulsado = true; botonBorrar.textContent = 'Confirmar'; botonBorrar.classList.add('confirmar');
      reloj = setTimeout(() => { pulsado = false; botonBorrar.textContent = 'Borrar'; botonBorrar.classList.remove('confirmar'); }, 3000);
      return;
    }
    clearTimeout(reloj);
    borrarHistorial();
    avisoPendiente = { texto: 'Historial borrado' };
    render();
  });

  return h('main', null,
    h('a', { class: 'volver', href: '#/mas' }, icono('atras'), 'Más'),
    cabecera('Copia de seguridad', null, AYUDAS.copia),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Guardar'),
      textoUltima,
      botonGuardar),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Restaurar'),
      h('button', { type: 'button', class: 'boton claro ancho', onclick: () => entrada.click() }, icono('subir'), 'Restaurar copia'),
      entrada,
      zona),
    h('section', { class: 'grupo' },
      h('h3', { class: 'grupo-titulo' }, 'Empezar de cero'),
      h('div', { class: 'fila' },
        h('span', { class: 'fila-texto' }, h('strong', null, 'Borrar historial'),
          h('span', { class: 'texto' }, hayHistorial ? plural(datos.historial.length, 'día guardado', 'días guardados') : 'No hay historial que borrar')),
        hayHistorial ? botonBorrar : null)),
    pie());
}

/* ---------- Navegación ---------- */

/* ¿Hay algo a medias que una recarga estropearía? Un formulario (por la pantalla), una ventana abierta (por ejemplo la de la nota
   de un día) o un campo de texto con el cursor dentro. Se mira en el momento, no solo por la ruta. */
function hayFormularioAbierto() {
  const a = document.activeElement;
  return /^#\/(rutina\/.|libres|copia)/.test(location.hash) || !!hojaAbierta || !!(a && a.matches && a.matches('input, textarea, select'));
}

/* Si había una recarga esperando y ya no hay nada a medias, se recarga. */
function recargarSiPendiente() {
  if (recargaPendiente && !hayFormularioAbierto()) location.reload();
}

let recargaPendiente = false;

/* Barra fina con el título pequeño y el «?», que aparece cuando el título grande sale de la pantalla al bajar. */
let limpiarTituloCompacto = null;

function iniciarTituloCompacto(contenido) {
  if (limpiarTituloCompacto) { limpiarTituloCompacto(); limpiarTituloCompacto = null; }
  const anterior = document.querySelector('.titulo-fijo');
  if (anterior) anterior.remove();
  const titulo = contenido.querySelector('h1');
  if (!cabeceraActual || !titulo) return;
  const barraTitulo = h('div', { class: 'titulo-fijo' },
    h('span', { class: 'titulo-fijo-texto', 'aria-hidden': 'true' },
      cabeceraActual.titulo,
      cabeceraActual.subtitulo ? h('span', { class: 'titulo-fijo-sub' }, cabeceraActual.subtitulo) : null),
    cabeceraActual.ayuda ? botonAyuda(cabeceraActual.ayuda, true) : null
  );
  barraTitulo.inert = true; // mientras está oculta no se puede tocar ni enfocar
  document.body.append(barraTitulo);
  // Se escucha el desplazamiento directamente (el detector de visibilidad del navegador se retrasa en el iPhone
  // mientras la pantalla sigue deslizándose por inercia). La barra aparece cuando el título pasa bajo ella.
  let pendiente = false;
  // La barra sale cuando el título ya ha subido unos 24 px (más de la mitad). El margen superior de la pantalla
  // es mayor en iPhones con muesca (zona de la hora), por eso se lee en vez de fijarlo.
  const margenSuperior = parseFloat(getComputedStyle(document.getElementById('app')).paddingTop) || 24;
  const umbral = margenSuperior + 16;
  const comprobar = () => {
    pendiente = false;
    const visible = titulo.getBoundingClientRect().bottom < umbral;
    if (barraTitulo.classList.contains('visible') === visible) return;
    barraTitulo.classList.toggle('visible', visible);
    barraTitulo.inert = !visible;
  };
  const alDesplazar = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(comprobar); } };
  window.addEventListener('scroll', alDesplazar, { passive: true });
  limpiarTituloCompacto = () => window.removeEventListener('scroll', alDesplazar);
  comprobar();
}

function render() {
  cabeceraActual = null;
  firmaHoy = ''; // solo la pantalla Hoy la rellena
  if (!/^#?\/?rutina\/?$/.test(location.hash)) { ordenando = false; ordenCambiado = false; } // el modo Ordenar no sobrevive a salir de la lista
  if (!/^#?\/?historial\/?$/.test(location.hash)) mesVisto = null; // el calendario vuelve al mes actual al salir del Historial
  if (!/^#?\/?estadisticas\/?$/.test(location.hash)) anioVisto = null; // y las estadísticas, al año actual
  const partes = location.hash.replace(/^#\/?/, '').split('/');
  let contenido, pestana = null;
  if (partes[0] === 'rutina' && partes[1]) {
    contenido = pantallaFormulario(partes[1] === 'nueva' ? null : decodeURIComponent(partes[1]));
  } else if (partes[0] === 'mas') {
    contenido = pantallaMas(); pestana = 'mas';
  } else if (partes[0] === 'libres') {
    contenido = pantallaLibres(); pestana = 'mas';
  } else if (partes[0] === 'copia') {
    contenido = pantallaCopia(); pestana = 'mas';
  } else if (partes[0] === 'estadisticas') {
    contenido = pantallaEstadisticas(); pestana = 'historial';
  } else if (partes[0] === 'historial') {
    contenido = pantallaHistorial(); pestana = 'historial';
  } else if (partes[0] === 'novedades') {
    contenido = pantallaNovedades(); pestana = 'mas';
  } else if (partes[0] === 'rutina') {
    contenido = pantallaRutina(); pestana = 'rutina';
  } else {
    contenido = pantallaHoy(); pestana = 'hoy';
  }
  if (!contenido.classList.contains('sin-entrada')) contenido.classList.add('entra');
  document.getElementById('app').replaceChildren(contenido, pestana ? barra(pestana) : '');
  window.scrollTo(0, 0);
  iniciarTituloCompacto(contenido);
  if (avisoPendiente) {
    const aviso = avisoPendiente;
    avisoPendiente = null;
    mostrarToast(aviso.texto, aviso.accion);
  }
}

window.addEventListener('hashchange', () => {
  if (recargaPendiente && !hayFormularioAbierto()) { location.reload(); return; }
  render();
});

/* ---------- Aviso de novedades ---------- */

function mostrarNovedades() {
  const vista = leerLocal(CLAVE_VERSION_VISTA);
  if (vista === APP_VERSION) return;
  const versiones = Object.keys(NOVEDADES)
    .filter((v) => compararVersiones(v, APP_VERSION) <= 0 && (vista ? compararVersiones(v, vista) > 0 : v === APP_VERSION))
    .sort((a, b) => compararVersiones(b, a));
  if (versiones.length === 0) { escribirLocal(CLAVE_VERSION_VISTA, APP_VERSION); return; }

  abrirHoja({
    titulo: 'DailySil se ha actualizado',
    subtitulo: versiones.length > 1 ? null : 'Versión ' + APP_VERSION,
    contenido: listaNovedades(versiones, versiones.length > 1),
    textoBoton: 'Entendido',
    alCerrar: () => escribirLocal(CLAVE_VERSION_VISTA, APP_VERSION),
  });
}

function listaNovedades(versiones, conEncabezados) {
  return versiones.map((v) => h('div', { class: 'novedad' },
    conEncabezados ? h('p', { class: 'novedad-version' }, 'Versión ' + v) : null,
    h('ul', null, NOVEDADES[v].map((t) => h('li', null, t)))
  ));
}

/* Pantalla «Historial»: los días ya cerrados, del más reciente al más antiguo. Se toca uno para ver su detalle. */
function textoFechaDia(clave, corta) {
  const f = fechaDeClave(clave);
  const opciones = { weekday: 'long', day: 'numeric', month: corta ? 'short' : 'long' };
  if (f.getFullYear() !== diaLogico(ahora()).getFullYear()) opciones.year = 'numeric';
  const t = f.toLocaleDateString('es-ES', opciones);
  return t.charAt(0).toUpperCase() + t.slice(1);
}

function etiquetaEstado(estado) {
  if (estado === 'cumplido') return h('span', { class: 'etiqueta' }, 'Cumplido');
  if (estado === 'fallado') return h('span', { class: 'etiqueta fallo' }, 'Fallado');
  if (estado === 'libre') return h('span', { class: 'etiqueta suave' }, 'Libre de tareas');
  return h('span', { class: 'etiqueta suave' }, 'Sin tareas');
}

function filaDia(dia) {
  const r = resumenDia(dia);
  const estado = estadoDia(dia);
  const base = estado === 'sinTareas' ? 'Ninguna tarea ese día'
    : estado === 'libre' ? (r.total ? 'Libre de tareas, ' + r.hechas + ' de ' + r.total : 'Libre de tareas')
    : r.hechas + ' de ' + r.total + (r.importantes ? ', importantes ' + r.importantesHechas + ' de ' + r.importantes : '');
  const detalle = base + (dia.motivo ? ', ' + nombreMotivo(dia.motivo) : '') + (dia.nota ? ', con nota' : '');
  const li = h('li', null, h('button', { type: 'button', class: 'fila fila-dia', onclick: () => abrirDetalleDia(dia, () => li.replaceWith(filaDia(dia))) },
    h('span', { class: 'fila-texto' }, h('strong', null, textoFechaDia(dia.fecha, true)), h('span', { class: 'texto' }, detalle)),
    etiquetaEstado(estado)));
  return li;
}

/* Hoja con las tareas de un día cerrado: las hechas con su marca y las que faltaron en rojo (en un día libre, en gris). */
function abrirDetalleDia(dia, alGuardarNota) {
  const estado = estadoDia(dia);
  const libre = estado === 'libre';
  const cuerpo = [];
  if (libre) cuerpo.push(h('p', { class: 'parrafo' }, 'Día libre de tareas: no cuenta como fallo ni como acierto.'));
  if (dia.sinTrabajo) cuerpo.push(h('p', { class: 'parrafo' }, 'Día sin trabajo: las tareas de trabajo no aparecieron ese día.'));
  if (dia.tareas.length) {
    cuerpo.push(h('ul', { class: 'lista' }, dia.tareas.map((t) => h('li', null,
      h('div', { class: 'fila ' + (t.hecha ? 'cumplida' : libre ? 'omitida' : 'faltada') },
        icono(t.hecha ? 'ok' : 'cerrar'),
        h('span', { class: 'fila-nombre' }, t.nombre),
        t.importante ? h('span', { class: 'etiqueta' + (t.hecha || libre ? ' suave' : '') }, 'Importante') : null)))));
  } else if (!libre) {
    cuerpo.push(h('p', { class: 'parrafo' }, 'Ese día no tenías ninguna tarea en tu rutina.'));
  }
  if (estado === 'fallado') cuerpo.push(bloqueMotivo(dia, alGuardarNota));
  cuerpo.push(bloqueNota(dia, alGuardarNota));
  abrirHoja({ titulo: textoFechaDia(dia.fecha), contenido: cuerpo, textoBoton: 'Cerrar' });
}

/* Motivo de un día fallado: se elige entre unos fijos (así las estadísticas pueden contarlos). Como la nota, no cambia lo hecho
   ni lo fallado. Tocar el motivo elegido lo quita. */
function bloqueMotivo(dia, alGuardar) {
  const botones = MOTIVOS.map((m) => h('button', {
    type: 'button', class: 'chip', 'data-id': m.id, 'aria-pressed': String(dia.motivo === m.id),
    onclick: () => {
      const quitar = dia.motivo === m.id;
      if (quitar) delete dia.motivo; else dia.motivo = m.id;
      if (!guardarDatos()) return;
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === dia.motivo)));
      if (alGuardar) alGuardar();
      mostrarToast(quitar ? 'Motivo quitado' : 'Motivo guardado');
    },
  }, m.nombre));
  return h('div', { class: 'campo' }, h('span', { class: 'etiqueta-campo' }, '¿Por qué fallaste?'),
    h('div', { class: 'chips', role: 'group', 'aria-label': '¿Por qué fallaste?' }, botones));
}

/* Nota de un día cerrado (por ejemplo, «estuve enfermo»). Es lo único que se puede escribir en un día cerrado:
   no cambia lo hecho ni lo fallado. Se inserta siempre como valor del campo, nunca como marcado. */
function bloqueNota(dia, alGuardar) {
  const campo = h('textarea', { id: 'nota-dia', rows: '3', maxlength: String(LIMITE_NOTA), placeholder: 'Por ejemplo: estuve enfermo.', autocomplete: 'off' });
  campo.value = dia.nota || '';
  const contador = h('small', { class: 'texto nota-contador' });
  const boton = h('button', { type: 'button', class: 'boton claro ancho', disabled: true, onclick: () => {
    const texto = campo.value.trim().slice(0, LIMITE_NOTA);
    if (texto) dia.nota = texto; else delete dia.nota;
    if (!guardarDatos()) return;
    campo.value = texto;
    boton.disabled = true;
    actualizar();
    if (alGuardar) alGuardar(); // la fila de la lista pasa a decir «con nota» (o deja de decirlo)
    mostrarToast(texto ? 'Nota guardada' : 'Nota borrada');
  } }, 'Guardar nota');
  const actualizar = () => {
    contador.textContent = campo.value.length + ' / ' + LIMITE_NOTA;
    boton.disabled = campo.value.trim() === (dia.nota || '');
  };
  campo.addEventListener('input', actualizar);
  // Con el teclado del iPhone abierto, se asegura de que el campo quede a la vista.
  campo.addEventListener('focus', () => setTimeout(() => campo.scrollIntoView({ block: 'center', behavior: 'smooth' }), 300));
  actualizar();
  boton.disabled = true;
  return h('div', { class: 'campo' }, h('label', { for: 'nota-dia' }, 'Nota del día'), campo, contador, boton);
}

let mesVisto = null; // { a: año, m: mes de 0 a 11 } que enseña el calendario; null = el mes actual

const ETIQUETAS_ESTADO = { cumplido: 'cumplido', fallado: 'fallado', sinTareas: 'sin tareas', libre: 'libre de tareas' };

/* Pequeña leyenda con el significado de cada marca del calendario. */
function leyendaCalendario() {
  const item = (clase, texto) => h('li', null, h('span', { class: 'leyenda-punto ' + clase, 'aria-hidden': 'true' }), texto);
  // Dos filas fijas (3 y 2): si fuera una sola lista que se parte sola, el reparto cambiaría según el ancho de cada móvil.
  return h('div', { class: 'leyenda', role: 'group', 'aria-label': 'Significado de cada marca del calendario' },
    h('ul', { class: 'leyenda-fila' }, item('cumplido', 'Cumplido'), item('fallado', 'Fallado'), item('libre', 'Libre de tareas')),
    h('ul', { class: 'leyenda-fila' }, item('sinTareas', 'Sin tareas'), item('sinTrabajo', 'Sin trabajo (programado)')));
}

/* Calendario de un mes (días cumplidos en negro, fallados en rojo, hoy con contorno) y debajo la lista de ese mes.
   «direccion» (-1, 0 o 1) = hacia dónde se desliza al cambiar de mes. */
function seccionMes(direccion) {
  const f = diaLogico(ahora());
  const actual = { a: f.getFullYear(), m: f.getMonth() };
  if (!mesVisto) mesVisto = actual;
  const indice = (x) => x.a * 12 + x.m;
  let primero = actual;
  if (datos.historial.length) { const p = fechaDeClave(datos.historial[0].fecha); primero = { a: p.getFullYear(), m: p.getMonth() }; }
  const hoy = claveDia(f);
  const porFecha = {};
  datos.historial.forEach((d) => { porFecha[d.fecha] = d; });
  const dos = (n) => String(n).padStart(2, '0');

  const celdas = [];
  const desfase = (new Date(mesVisto.a, mesVisto.m, 1).getDay() + 6) % 7; // la semana empieza en lunes
  for (let i = 0; i < desfase; i++) celdas.push(h('span', { 'aria-hidden': 'true' }));
  const cerrados = [];
  let cumplidos = 0, fallados = 0, libres = 0;
  const diasMes = new Date(mesVisto.a, mesVisto.m + 1, 0).getDate();
  for (let n = 1; n <= diasMes; n++) {
    const clave = mesVisto.a + '-' + dos(mesVisto.m + 1) + '-' + dos(n);
    const dia = porFecha[clave];
    const esHoy = clave === hoy;
    if (dia) {
      const estado = estadoDia(dia);
      if (estado === 'cumplido') cumplidos++; else if (estado === 'fallado') fallados++; else if (estado === 'libre') libres++;
      cerrados.push(dia);
      celdas.push(h('button', {
        type: 'button', class: 'cal-dia ' + estado,
        'aria-label': textoFechaDia(clave) + ': ' + ETIQUETAS_ESTADO[estado],
        onclick: () => abrirDetalleDia(dia),
      }, h('span', null, String(n))));
    } else {
      const tipo = tipoDia(clave); // también los días libres programados que aún no han llegado
      const nombreTipo = tipo ? TIPOS_LIBRE.find((x) => x.id === tipo).corto : null;
      celdas.push(h('span', {
        class: 'cal-dia sin-marca' + (esHoy ? ' hoy' : '') + (tipo === 'tareas' ? ' libre' : tipo === 'trabajo' ? ' sin-trabajo' : ''), 'aria-current': esHoy ? 'date' : null,
        role: tipo ? 'img' : null, 'aria-label': tipo ? textoFechaDia(clave) + ': ' + nombreTipo : null,
      }, h('span', null, String(n))));
    }
  }

  const nombreMes = new Date(mesVisto.a, mesVisto.m, 1).toLocaleDateString('es-ES', { month: 'long' });
  const cambiarMes = (delta) => {
    const i = indice(mesVisto) + delta;
    mesVisto = { a: Math.floor(i / 12), m: i % 12 };
    seccion.replaceWith(seccionMes(delta));
  };
  const flecha = (delta, ic, texto, desactivada) => h('button', {
    type: 'button', 'aria-label': texto, disabled: desactivada, onclick: () => cambiarMes(delta),
  }, icono(ic));
  const partes = [];
  if (cumplidos) partes.push(cumplidos + (cumplidos === 1 ? ' cumplido' : ' cumplidos'));
  if (fallados) partes.push(fallados + (fallados === 1 ? ' fallado' : ' fallados'));
  if (libres) partes.push(libres + (libres === 1 ? ' libre de tareas' : ' libres de tareas'));

  const seccion = h('section', { class: 'mes' + (direccion > 0 ? ' desde-der' : direccion < 0 ? ' desde-izq' : '') },
    h('div', { class: 'cal-nav' },
      flecha(-1, 'atras', 'Mes anterior', indice(mesVisto) <= indice(primero)),
      h('span', { class: 'cal-titulo', 'aria-live': 'polite' }, nombreMes.charAt(0).toUpperCase() + nombreMes.slice(1) + ' ' + mesVisto.a),
      flecha(1, 'adelante', 'Mes siguiente', indice(mesVisto) >= indice(actual))),
    h('div', { class: 'cal-rejilla' },
      DIAS.map((d) => h('span', { class: 'cal-semana', 'aria-hidden': 'true' }, d.corto)),
      celdas),
    leyendaCalendario(),
    h('p', { class: 'texto cal-resumen' }, partes.length ? partes.join(', ') : 'Ningún día cerrado este mes'),
    cerrados.length ? h('ul', { class: 'lista' }, cerrados.slice().reverse().map(filaDia)) : null);
  return seccion;
}

function pantallaHistorial() {
  return h('main', null,
    cabecera('Historial', null, AYUDAS.historial),
    enlaceEstadisticas(),
    seccionMes(0),
    pie());
}

/* ---------- Racha y estadísticas (ver docs/estadisticas.md) ---------- */

/* Cómo cuenta un día cerrado para la racha: 'suma' (todas las importantes hechas), 'rompe' (falta alguna importante)
   o null (neutro: día libre de tareas, día sin tareas o día sin ninguna tarea importante). */
function efectoEnRacha(dia) {
  if (dia.libre || dia.tareas.length === 0) return null;
  const importantes = dia.tareas.filter((t) => t.importante);
  if (importantes.length === 0) return null;
  return importantes.every((t) => t.hecha) ? 'suma' : 'rompe';
}

/* Racha actual y mejor racha, en días. El día de hoy, que sigue abierto, suma en cuanto están hechas todas sus importantes. */
function calcularRacha(estado) {
  const hoy = estado || estadoHoy();
  let corrida = 0, mejor = 0;
  datos.historial.slice().sort((a, b) => (a.fecha < b.fecha ? -1 : 1)).forEach((dia) => {
    const efecto = efectoEnRacha(dia);
    if (efecto === 'suma') { corrida++; if (corrida > mejor) mejor = corrida; } else if (efecto === 'rompe') corrida = 0;
  });
  const hoySuma = !hoy.libre && hoy.hayImportantes && hoy.importantesPendientes === 0;
  const actual = corrida + (hoySuma ? 1 : 0);
  return { actual, mejor: Math.max(mejor, actual) };
}

/* Fila de la pantalla Hoy con la racha actual. */
function filaRacha(n) {
  return h('div', { class: 'racha' }, icono('racha'), h('span', null, 'Racha de ', h('strong', null, String(n)), n === 1 ? ' día' : ' días'));
}

/* Fila de Historial que lleva a las estadísticas y resume la racha. */
function enlaceEstadisticas() {
  const r = calcularRacha();
  const resumen = datos.historial.length
    ? 'Racha de ' + r.actual + (r.actual === 1 ? ' día' : ' días') + ', mejor ' + r.mejor
    : 'Racha y cumplimiento del año';
  return h('a', { class: 'fila fila-enlace', href: '#/estadisticas' },
    h('span', { class: 'fila-texto' }, h('strong', null, 'Estadísticas'), h('span', { class: 'texto' }, resumen)),
    icono('adelante'));
}

const NOMBRES_MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
let anioVisto = null; // año que enseñan las estadísticas; null = el actual

/* Cifras de un año a partir de los días cerrados. Solo cuentan los días cumplidos o fallados: no los libres de tareas ni los sin tareas. */
function estadisticasDelAnio(anio) {
  const meses = [], tareas = Object.create(null), franjas = Object.create(null); // sin prototipo: el id de una tarea es un texto cualquiera
  const semana = DIAS.map(() => ({ hechas: 0, total: 0 })); // por día de la semana, en el orden de DIAS
  const motivos = new Map(); // id de motivo -> días fallados con ese motivo
  let diasCumplidos = 0, diasFallados = 0, hechas = 0, total = 0, falladosConMotivo = 0, diasImportantes = 0, diasImportantesOk = 0;
  datos.historial.slice().sort((a, b) => (a.fecha < b.fecha ? -1 : 1)).forEach((dia) => {
    if (dia.fecha.slice(0, 4) !== String(anio)) return;
    const estado = estadoDia(dia);
    if (estado !== 'cumplido' && estado !== 'fallado') return;
    const m = Number(dia.fecha.slice(5, 7)) - 1;
    if (!meses[m]) meses[m] = { cumplidos: 0, fallados: 0, hechas: 0, total: 0 };
    const mes = meses[m];
    const dsem = semana[DIAS.findIndex((d) => d.id === fechaDeClave(dia.fecha).getDay())];
    if (estado === 'cumplido') { mes.cumplidos++; diasCumplidos++; } else { mes.fallados++; diasFallados++; }
    if (estado === 'fallado' && dia.motivo) { motivos.set(dia.motivo, (motivos.get(dia.motivo) || 0) + 1); falladosConMotivo++; }
    const importantes = dia.tareas.filter((t) => t.importante);
    if (importantes.length) { diasImportantes++; if (importantes.every((t) => t.hecha)) diasImportantesOk++; }
    dia.tareas.forEach((t) => {
      mes.total++; total++; dsem.total++;
      const fr = franjas[t.franja] || (franjas[t.franja] = { hechas: 0, total: 0 });
      fr.total++; if (t.hecha) fr.hechas++;
      if (t.hecha) { mes.hechas++; hechas++; dsem.hechas++; }
      if (!tareas[t.id]) tareas[t.id] = { id: t.id, nombre: t.nombre, importante: t.importante, dias: 0, fallos: 0 };
      const x = tareas[t.id];
      x.nombre = t.nombre; x.importante = t.importante; x.dias++; // se queda con el nombre más reciente
      if (!t.hecha) x.fallos++;
    });
  });
  return { meses, franjas, semana, motivos, falladosConMotivo, diasImportantes, diasImportantesOk, tareas: Object.values(tareas), diasCumplidos, diasFallados, hechas, total };
}

/* Barra horizontal que se llena con una animación suave. */
function barraEstadistica(fraccion, etiqueta, esFallo) {
  const relleno = h('span', { class: 'progreso-relleno' + (esFallo ? ' fallo' : '') });
  relleno.style.transform = 'scaleX(0)';
  requestAnimationFrame(() => requestAnimationFrame(() => { relleno.style.transform = 'scaleX(' + fraccion + ')'; }));
  return h('div', {
    class: 'progreso-pista', role: 'progressbar', 'aria-label': etiqueta,
    'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(fraccion * 100)),
  }, relleno);
}

function cifra(etiqueta, valor, unidad, oscura) {
  return h('div', { class: 'cifra' + (oscura ? ' oscura' : '') },
    h('span', { class: 'cifra-etiqueta' }, etiqueta),
    h('strong', null, String(valor), unidad ? h('small', null, ' ' + unidad) : null));
}

function plural(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }

/* Anillo de progreso (SVG construido con createElementNS: sin innerHTML). «fraccion» va de 0 a 1; «centro» es lo que se escribe dentro. */
function anillo(fraccion, tam, centro, etiqueta) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('aria-hidden', 'true');
  const largo = 2 * Math.PI * 42;
  const circulo = (clase) => {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', '50'); c.setAttribute('cy', '50'); c.setAttribute('r', '42'); c.setAttribute('fill', 'none'); c.setAttribute('class', clase);
    return c;
  };
  svg.append(circulo('anillo-pista'));
  if (fraccion > 0) {
    const valor = circulo('anillo-valor');
    valor.setAttribute('stroke-dasharray', (largo * Math.min(1, fraccion)).toFixed(1) + ' ' + largo.toFixed(1));
    svg.append(valor);
  }
  const caja = h('div', { class: 'anillo ' + (tam >= 100 ? 'grande' : 'pequeno'), role: 'img', 'aria-label': etiqueta }, svg, h('div', { class: 'anillo-centro' }, centro));
  caja.style.width = tam + 'px';
  caja.style.height = tam + 'px';
  return caja;
}

/* Columnas verticales (una por mes, por día de la semana...). «items» = [{ etiqueta, nombre, valor (0 a 1, o null si no hay datos) }].
   La más baja se pinta en rojo. Suben con una animación suave, una tras otra. */
function graficoColumnas(items, titulo, conValores) {
  const conDatos = items.filter((x) => x.valor !== null);
  const peor = conDatos.length > 1 ? conDatos.reduce((a, b) => (b.valor < a.valor ? b : a)) : null;
  const columnas = items.map((x, i) => {
    const relleno = h('span', { class: 'col-relleno' + (x === peor ? ' fallo' : '') });
    relleno.style.transform = 'scaleY(0)';
    relleno.style.transitionDelay = (i * 30) + 'ms';
    requestAnimationFrame(() => requestAnimationFrame(() => { relleno.style.transform = 'scaleY(' + (x.valor === null ? 0 : x.valor) + ')'; }));
    return h('li', { class: 'col' },
      conValores ? h('span', { class: 'col-valor' }, x.valor === null ? '–' : String(Math.round(x.valor * 100))) : null,
      h('span', { class: 'col-pista' }, relleno),
      h('span', { class: 'col-etiqueta' }, x.etiqueta));
  });
  const resumen = items.map((x) => x.nombre + ': ' + (x.valor === null ? 'sin datos' : Math.round(x.valor * 100) + ' %')).join('; ');
  return h('ul', { class: 'columnas' + (conValores ? ' con-valores' : ''), role: 'img', 'aria-label': titulo + '. ' + resumen }, columnas);
}

/* Frase con el mejor y el peor elemento de un gráfico de columnas (solo si hay al menos dos con datos). */
function mejorYPeor(items, mejorTexto, peorTexto) {
  const conDatos = items.filter((x) => x.valor !== null);
  if (conDatos.length < 2) return null;
  const mejor = conDatos.reduce((a, b) => (b.valor > a.valor ? b : a));
  const peor = conDatos.reduce((a, b) => (b.valor < a.valor ? b : a));
  const pct = (x) => ' (' + Math.round(x.valor * 100) + ' %)';
  return h('p', { class: 'texto est-nota' }, mejorTexto + ': ', h('strong', null, mejor.nombre + pct(mejor)), '. ' + peorTexto + ': ', h('strong', null, peor.nombre + pct(peor)));
}

/* Tarjeta de una sección de las estadísticas: título, línea opcional y contenido. */
function tarjetaEst(titulo, subtitulo, ...contenido) {
  return h('section', { class: 'est-tarjeta' }, h('h3', { class: 'est-titulo' }, titulo), subtitulo ? h('p', { class: 'texto est-sub' }, subtitulo) : null, contenido);
}

/* Parte de la pantalla que depende del año: cumplimiento, gráficas, tareas que más fallas y motivos.
   «direccion» (-1, 0 o 1) = hacia dónde se desliza al cambiar de año. */
function seccionAnio(direccion, anios) {
  const e = estadisticasDelAnio(anioVisto);
  const cambiarAnio = (delta) => {
    anioVisto = anios[anios.indexOf(anioVisto) + delta];
    seccion.replaceWith(seccionAnio(delta, anios));
  };
  const i = anios.indexOf(anioVisto);
  const flecha = (delta, ic, texto, desactivada) => h('button', {
    type: 'button', 'aria-label': texto, disabled: desactivada, onclick: () => cambiarAnio(delta),
  }, icono(ic));
  const nav = h('div', { class: 'cal-nav' },
    flecha(-1, 'atras', 'Año anterior', i <= 0),
    h('span', { class: 'cal-titulo', 'aria-live': 'polite' }, String(anioVisto)),
    flecha(1, 'adelante', 'Año siguiente', i >= anios.length - 1));
  const partes = [nav];
  if (e.total === 0) {
    partes.push(tarjetaMensaje('Sin datos en ' + anioVisto, 'Aquí aparecerán los días cumplidos y fallados cuando se cierren.'));
  } else {
    // Resumen del año: un círculo grande y tres datos.
    const pct = e.hechas / e.total;
    const dato = (etiqueta, valor) => h('div', { class: 'hero-dato' }, h('span', { class: 'texto' }, etiqueta), h('strong', null, valor));
    partes.push(h('section', { class: 'est-hero', 'aria-label': 'Cumplimiento de ' + anioVisto },
      anillo(pct, 132, [h('strong', null, Math.round(pct * 100) + ' %'), h('small', null, 'de tareas')], 'Cumplimiento de ' + anioVisto + ': ' + Math.round(pct * 100) + ' %'),
      h('div', { class: 'hero-datos' },
        dato('Días cumplidos', String(e.diasCumplidos)),
        dato('Días fallados', String(e.diasFallados)),
        e.diasImportantes ? dato('Importantes hechas', Math.round(e.diasImportantesOk / e.diasImportantes * 100) + ' %') : null)));

    // Por mes: una columna por mes.
    const porMes = NOMBRES_MES.map((n, m) => ({ etiqueta: n.charAt(0), nombre: n, valor: e.meses[m] && e.meses[m].total ? e.meses[m].hechas / e.meses[m].total : null }));
    partes.push(tarjetaEst('Por mes', 'Tareas hechas cada mes',
      graficoColumnas(porMes, 'Cumplimiento por mes', false), mejorYPeor(porMes, 'Mejor', 'Más flojo')));

    // Por franja del día: tres círculos. Solo tiene sentido comparar si hay datos de al menos dos franjas.
    const franjasConDatos = FRANJAS.filter((f) => e.franjas[f.id] && e.franjas[f.id].total > 0);
    if (franjasConDatos.length > 1) {
      partes.push(tarjetaEst('Por franja del día', 'Cuándo cumples más',
        h('div', { class: 'est-anillos' }, franjasConDatos.map((f) => {
          const x = e.franjas[f.id], p = x.hechas / x.total;
          return h('div', { class: 'est-anillo-item' },
            anillo(p, 84, h('strong', null, Math.round(p * 100) + ' %'), 'Cumplimiento de la ' + f.nombre.toLowerCase() + ': ' + Math.round(p * 100) + ' %'),
            h('span', { class: 'est-nombre' }, iconoFranja(f.id), h('strong', null, f.nombre)),
            h('span', { class: 'texto' }, x.hechas + ' de ' + x.total));
        }))));
    }

    // Por día de la semana: siete columnas.
    const porDia = DIAS.map((d, k) => ({ etiqueta: d.corto, nombre: d.nombre, valor: e.semana[k].total ? e.semana[k].hechas / e.semana[k].total : null }));
    if (porDia.filter((x) => x.valor !== null).length > 1) {
      partes.push(tarjetaEst('Por día de la semana', 'Qué días rindes mejor',
        graficoColumnas(porDia, 'Cumplimiento por día de la semana', true), mejorYPeor(porDia, 'Mejor día', 'Más flojo')));
    }

    // Tareas que más fallas.
    const falladas = e.tareas.filter((x) => x.fallos > 0)
      .sort((a, b) => b.fallos - a.fallos || b.fallos / b.dias - a.fallos / a.dias || a.nombre.localeCompare(b.nombre, 'es')).slice(0, 5);
    partes.push(tarjetaEst('Tareas que más fallas', 'Las cinco con más días fallados',
      falladas.length
        ? h('ul', { class: 'est-lista' }, falladas.map((x) => h('li', { class: 'est-fila' },
          h('div', { class: 'est-cab' },
            h('span', { class: 'est-nombre' }, h('strong', null, x.nombre), x.importante ? h('span', { class: 'etiqueta' }, 'Importante') : null),
            h('span', null, x.fallos + ' de ' + x.dias + (x.dias === 1 ? ' día' : ' días'))),
          barraEstadistica(x.fallos / x.dias, 'Días fallados de «' + x.nombre + '»', true))))
        : h('p', { class: 'vacio' }, 'Ninguna tarea fallada este año.')));

    // Por qué fallas: los motivos que se han anotado en los días fallados.
    if (e.falladosConMotivo > 0) {
      const lista = [...e.motivos.entries()].map(([id, n]) => ({ nombre: nombreMotivo(id) || 'Otro', n })).sort((a, b) => b.n - a.n || a.nombre.localeCompare(b.nombre, 'es'));
      partes.push(tarjetaEst('Por qué fallas', e.falladosConMotivo + ' de ' + plural(e.diasFallados, 'día fallado', 'días fallados') + ' con motivo',
        h('ul', { class: 'est-lista' }, lista.map((x) => h('li', { class: 'est-fila' },
          h('div', { class: 'est-cab' }, h('strong', null, x.nombre), h('span', null, plural(x.n, 'día', 'días'))),
          barraEstadistica(x.n / e.falladosConMotivo, 'Días fallados por ' + x.nombre.toLowerCase(), false))))));
    } else if (e.diasFallados > 0) {
      partes.push(tarjetaEst('Por qué fallas', null,
        h('p', { class: 'vacio' }, 'Aún no has anotado motivos. Abre un día fallado en Historial y elige por qué fallaste: aquí verás cuáles se repiten.')));
    }
  }
  const seccion = h('div', { class: 'est-anio' + (direccion > 0 ? ' desde-der' : direccion < 0 ? ' desde-izq' : '') }, partes);
  return seccion;
}

function pantallaEstadisticas() {
  const actual = diaLogico(ahora()).getFullYear();
  const anios = [...new Set(datos.historial.map((d) => Number(d.fecha.slice(0, 4))).concat(actual))].sort((a, b) => a - b);
  if (anioVisto === null || !anios.includes(anioVisto)) anioVisto = actual;
  const racha = calcularRacha();
  return h('main', null,
    h('a', { class: 'volver', href: '#/historial' }, icono('atras'), 'Historial'),
    cabecera('Estadísticas', null, AYUDAS.estadisticas),
    h('div', { class: 'cifras' }, cifra('Racha actual', racha.actual, racha.actual === 1 ? 'día' : 'días', true), cifra('Mejor racha', racha.mejor, racha.mejor === 1 ? 'día' : 'días')),
    seccionAnio(0, anios),
    pie());
}

/* Pantalla «Novedades»: todo el historial de cambios, de la versión más nueva a la más antigua. */
function pantallaNovedades() {
  const versiones = Object.keys(NOVEDADES).sort((a, b) => compararVersiones(b, a));
  return h('main', null,
    h('a', { class: 'volver', href: '#/mas' }, icono('atras'), 'Más'),
    cabecera('Novedades', null, AYUDAS.novedades),
    versiones.map((v) => h('section', { class: 'tarjeta novedad-tarjeta' },
      h('h2', null, 'Versión ' + v),
      h('ul', null, NOVEDADES[v].map((t) => h('li', null, t)))
    )),
    pie()
  );
}

/* ---------- Actualización automática (ver docs/actualizaciones.md) ---------- */

let registro = null; // registro del service worker, para poder buscar versión nueva a mano

function registrarWorker() {
  if (!('serviceWorker' in navigator)) return;
  const teniaControlador = !!navigator.serviceWorker.controller; // en la primera instalación no se recarga
  let recargando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!teniaControlador || recargando) return;
    // Si hay un formulario abierto no se recarga ahora, para no perder lo escrito.
    if (hayFormularioAbierto()) { recargaPendiente = true; return; }
    recargando = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    registro = reg;
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
  // Cuando ya no hay nada a medias (se sale de un campo, se cambia algo, se vuelve a la app), se recarga lo que quedó esperando.
  for (const ev of ['focusout', 'change', 'visibilitychange']) document.addEventListener(ev, () => setTimeout(recargarSiPendiente, 300));
}

/* ---------- Arrastrar hacia abajo para actualizar ---------- */

/* Con la pantalla arriba del todo, arrastrar hacia abajo vuelve a leer los datos y busca una versión nueva.
   No se activa con un formulario o una hoja abiertos, para no perder lo escrito. */
function iniciarArrastrarParaActualizar() {
  const UMBRAL = 48; // distancia (ya amortiguada, la mitad de lo que se mueve el dedo) a partir de la cual se actualiza
  const rueda = icono('refrescar');
  const indicador = h('div', { class: 'ptr', 'aria-hidden': 'true' }, rueda);
  document.body.append(indicador);
  const contenido = () => document.querySelector('#app > main');
  let inicioY = null, distancia = 0, ocupado = false;

  const colocar = (d, suave) => {
    const c = contenido();
    indicador.classList.toggle('suave', !!suave);
    if (c) { c.classList.toggle('suave', !!suave); c.style.transform = d ? 'translateY(' + d + 'px)' : ''; }
    indicador.style.opacity = String(Math.min(1, d / UMBRAL));
    indicador.style.transform = 'translateY(' + d * 0.5 + 'px)';
    if (!ocupado) rueda.style.transform = 'rotate(' + d * 4 + 'deg)';
  };

  async function actualizar() {
    ocupado = true;
    rueda.style.transform = '';
    indicador.classList.add('girando');
    colocar(UMBRAL, true);
    const minimo = new Promise((r) => setTimeout(r, 700));
    let nueva = false, fallo = false;
    try {
      if (registro) { await registro.update(); nueva = !!(registro.installing || registro.waiting); }
    } catch (e) { fallo = true; }
    await minimo;
    if (!nueva) { datos = cargarDatos(); cerrarDiasPasados(); render(); }
    indicador.classList.remove('girando');
    ocupado = false;
    colocar(0, true);
    mostrarToast(nueva ? 'Instalando la versión nueva' : fallo ? 'Sin conexión: datos del móvil' : 'Todo al día');
  }

  // El arrastre se mide desde el momento en que el dedo está sobre la pantalla ya arriba del todo, no desde que
  // se toca: así funciona también si se llega arriba deslizando con el dedo puesto o con la pantalla aún en movimiento.
  let tocando = false;

  const soltar = () => {
    if (!tocando) return;
    tocando = false;
    inicioY = null;
    if (distancia >= UMBRAL) actualizar(); else if (distancia > 0) colocar(0, true);
    distancia = 0;
  };

  document.addEventListener('touchstart', (e) => {
    tocando = !ocupado && !hayFormularioAbierto() && e.touches.length === 1;
    inicioY = null;
    distancia = 0;
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!tocando) return;
    const y = e.touches[0].clientY;
    if (window.scrollY > 0) { // todavía se está bajando por la pantalla: no es un arrastre
      inicioY = null;
      if (distancia > 0) { distancia = 0; colocar(0, true); }
      return;
    }
    if (inicioY === null) inicioY = y;
    const dy = y - inicioY;
    if (dy <= 0) { // el dedo sube: se vuelve a medir desde aquí y se deja desplazar normalmente
      inicioY = y;
      if (distancia > 0) { distancia = 0; colocar(0, true); }
      return;
    }
    e.preventDefault(); // evita el rebote propio del navegador
    distancia = Math.min(dy * 0.5, 100);
    colocar(distancia, false);
  }, { passive: false });

  document.addEventListener('touchend', soltar);
  document.addEventListener('touchcancel', () => {
    tocando = false; inicioY = null; distancia = 0; colocar(0, true);
  });
}

/* Si algo falla sin que nadie lo espere, la persona lo ve en vez de quedarse con una pantalla que no responde. */
let ultimoAvisoFallo = 0;
function avisarFallo() {
  const ahoraMs = Date.now();
  if (ahoraMs - ultimoAvisoFallo < 10000) return;
  ultimoAvisoFallo = ahoraMs;
  mostrarToast('Algo ha fallado. Tus datos están guardados; si se repite, cierra y abre la app.', null, true);
}
window.addEventListener('error', avisarFallo);
window.addEventListener('unhandledrejection', avisarFallo);

/* Animación de inicio (0.12.0): vive en index.html y se retira al terminar su fundido. Si no se ve (ya salió en esta sesión o hay «reducir movimiento»), se quita ya. */
(function retirarInicio() {
  const inicio = document.getElementById('inicio');
  if (!inicio) return;
  if (getComputedStyle(inicio).display === 'none') { inicio.remove(); return; }
  inicio.addEventListener('animationend', (ev) => { if (ev.target === inicio) inicio.remove(); });
  setTimeout(() => inicio.remove(), 4500); // por si el navegador no avisa del final de la animación
})();

const diasCerradosAlAbrir = cerrarDiasPasados(); // antes de dibujar: Hoy ya nace con el día nuevo
render();
mostrarNovedades();
avisarCierre(diasCerradosAlAbrir);
registrarWorker();
iniciarArrastrarParaActualizar();
vigilarLaHora();
