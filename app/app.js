/* DailySil: aplicación. Versión 0.2.9 = gestos más fiables (barra de título y arrastrar para actualizar). */
const APP_VERSION = '0.2.9'; // súbelo con cada versión nueva (junto con CACHE en sw.js)

/* Novedades que se muestran al actualizar y en la pantalla «Novedades». TODA versión añade su entrada. */
const NOVEDADES = {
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

const FRANJAS = [
  { id: 'manana', nombre: 'Mañana', horas: '6:00 a 14:00' }, // 14:00 es provisional (hora de salir del trabajo)
  { id: 'tarde', nombre: 'Tarde', horas: '14:00 a 20:00' },
  { id: 'noche', nombre: 'Noche', horas: '20:00 a 01:00' },
];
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
};

/* Textos del botón «?» de cada pantalla. */
const AYUDAS = {
  hoy: {
    titulo: 'Hoy',
    parrafos: [
      'Aquí verás las tareas que te tocan hoy, en el orden de tu rutina.',
      'Cada tarea se desbloqueará al completar la anterior. Esa función llega en la próxima versión.',
    ],
  },
  rutina: {
    titulo: 'Rutina',
    parrafos: [
      'Aquí construyes tu rutina: las tareas que se repiten cada semana.',
      'Pulsa «Añadir tarea» y elige su franja del día, los días en que toca y si es importante. Toca una tarea de la lista para editarla o borrarla.',
      'Toca el título de una franja (Mañana, Tarde o Noche) para plegarla o desplegarla; la app recuerda cómo la dejas.',
      'El orden dentro de cada franja será el orden en que las verás en Hoy.',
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
      'Solo días de trabajo: la tarea desaparece en los días libres y en las vacaciones.',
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

function nuevoId() {
  return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 't' + Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function compararVersiones(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0);
  return 0;
}

/* ---------- Datos (ver docs/datos.md) ---------- */

function datosVacios() { return { version: 1, tareas: [] }; }

function cargarDatos() {
  const texto = localStorage.getItem(CLAVE_DATOS);
  if (!texto) return datosVacios();
  try {
    const d = JSON.parse(texto);
    if (d && Array.isArray(d.tareas)) return d;
  } catch (e) { /* se trata abajo */ }
  // Datos ilegibles: se conserva una copia para poder recuperarlos y se empieza de cero.
  localStorage.setItem(CLAVE_DATOS + '.corrupto', texto);
  return datosVacios();
}

let datos = cargarDatos();

function guardarDatos() { localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos)); }

/* Preferencias de la interfaz (no son datos del usuario): por ahora, qué franjas están plegadas en Rutina. */
const CLAVE_UI = 'dailysil.ui.v1';

function cargarUI() {
  try {
    const u = JSON.parse(localStorage.getItem(CLAVE_UI));
    if (u && Array.isArray(u.franjasCerradas)) return u;
  } catch (e) { /* se usan los valores por defecto */ }
  return { franjasCerradas: [] };
}

function guardarUI(ui) { localStorage.setItem(CLAVE_UI, JSON.stringify(ui)); }

function tareasDeFranja(franja) {
  return datos.tareas
    .filter((t) => t.franja === franja)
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
  let idGuardada = id;
  if (id) {
    const tarea = datos.tareas.find((t) => t.id === id);
    if (tarea.franja !== campos.franja) tarea.orden = siguienteOrden(campos.franja);
    Object.assign(tarea, campos);
  } else {
    idGuardada = nuevoId();
    datos.tareas.push({ id: idGuardada, orden: siguienteOrden(campos.franja), ...campos });
  }
  guardarDatos();
  return { id: idGuardada };
}

function borrarTarea(id) {
  datos.tareas = datos.tareas.filter((t) => t.id !== id);
  guardarDatos();
}

/* ---------- Textos ---------- */

function textoDias(dias) {
  if (dias.length === 7) return 'Todos los días';
  const laborables = [1, 2, 3, 4, 5];
  if (dias.length === 5 && laborables.every((d) => dias.includes(d))) return 'De lunes a viernes';
  return DIAS.filter((d) => dias.includes(d.id)).map((d) => d.nombre.slice(0, 3)).join(', ');
}

function textoFecha() {
  const t = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

/* ---------- Piezas de pantalla ---------- */

/* Título de pantalla con, a la derecha, el botón «?» que abre la ayuda. */
let cabeceraActual = null; // título y ayuda de la pantalla visible, para la barra de título compacto

function cabecera(titulo, subtitulo, ayuda) {
  cabeceraActual = { titulo, ayuda };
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

function mostrarToast(texto) {
  if (toastActual) toastActual.remove();
  const t = h('div', { class: 'toast', role: 'status' }, icono('ok'), h('span', null, texto));
  toastActual = t;
  document.body.append(t);
  setTimeout(() => {
    t.classList.add('saliendo');
    setTimeout(() => { t.remove(); if (toastActual === t) toastActual = null; }, 250);
  }, 2200);
}

/* Aviso y tarea a resaltar que se muestran en la pantalla a la que se navega tras una acción. */
let avisoPendiente = null;

function pie() { return h('p', { class: 'pie' }, 'Versión ' + APP_VERSION); }

function barra(activa) {
  const pestana = (ruta, nombre, ic) => h('a', {
    href: '#/' + ruta, class: 'pestana', 'aria-current': activa === ruta ? 'page' : null,
  }, icono(ic), h('span', null, nombre));
  return h('nav', { class: 'barra', 'aria-label': 'Secciones' },
    pestana('hoy', 'Hoy', 'hoy'), pestana('rutina', 'Rutina', 'rutina'), pestana('novedades', 'Novedades', 'novedades'));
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

function pantallaHoy() {
  const hoy = new Date().getDay();
  const n = datos.tareas.filter((t) => t.dias.includes(hoy)).length;
  const texto = n === 0
    ? 'Todavía no tienes tareas para hoy.'
    : 'Hoy te tocan ' + n + (n === 1 ? ' tarea.' : ' tareas.');
  return h('main', null, cabecera('Hoy', textoFecha(), AYUDAS.hoy), h('div', { class: 'tarjeta' }, h('p', null, texto)), pie());
}

function filaTarea(t) {
  const resaltar = avisoPendiente && avisoPendiente.resaltar === t.id;
  return h('li', null, h('a', { class: 'fila' + (resaltar ? ' resaltada' : ''), href: '#/rutina/' + encodeURIComponent(t.id) },
    h('span', { class: 'fila-texto' },
      h('strong', null, t.nombre),
      h('span', { class: 'fila-dias', role: 'img', 'aria-label': textoDias(t.dias) },
        DIAS.map((d) => h('span', { class: t.dias.includes(d.id) ? 'activo' : null, 'aria-hidden': 'true' }, d.corto)))
    ),
    h('span', { class: 'etiquetas' },
      t.importante ? h('span', { class: 'etiqueta' }, 'Importante') : null,
      t.soloTrabajo ? h('span', { class: 'etiqueta suave' }, 'Solo trabajo') : null
    )
  ));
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
      tareas.length ? h('ul', { class: 'lista' }, tareas.map(filaTarea)) : h('p', { class: 'vacio' }, 'Sin tareas en esta franja.')
    )
  );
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
      franja.nombre,
      tareas.length ? h('span', { class: 'contador', 'aria-label': tareas.length + (tareas.length === 1 ? ' tarea' : ' tareas') }, String(tareas.length)) : null
    ),
    h('span', { class: 'texto' }, franja.horas)
  );

  return h('section', { class: 'franja' }, h('h2', null, boton), cuerpo);
}

function pantallaRutina() {
  const secciones = FRANJAS.map((f) => franjaDesplegable(f, tareasDeFranja(f.id)));
  return h('main', null,
    cabecera('Rutina', null, AYUDAS.rutina),
    h('a', { class: 'boton', href: '#/rutina/nueva' }, icono('mas'), 'Añadir tarea'),
    secciones,
    pie()
  );
}

function pantallaFormulario(id) {
  const existente = id ? datos.tareas.find((t) => t.id === id) : null;
  if (id && !existente) { location.hash = '#/rutina'; return h('main'); }
  const b = existente
    ? { nombre: existente.nombre, franja: existente.franja, dias: new Set(existente.dias), importante: existente.importante, soloTrabajo: existente.soloTrabajo }
    : { nombre: '', franja: 'manana', dias: new Set([1, 2, 3, 4, 5]), importante: false, soloTrabajo: false };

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
      borrarTarea(existente.id);
      avisoPendiente = { texto: 'Tarea eliminada' };
      location.hash = '#/rutina';
    },
  }, 'Eliminar tarea') : null;

  const formulario = h('form', {
    class: 'formulario', novalidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      const resultado = guardarTarea(existente ? existente.id : null, b);
      if (resultado.error) { error.textContent = resultado.error; return; }
      avisoPendiente = { texto: existente ? 'Cambios guardados' : 'Tarea añadida', resaltar: resultado.id };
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
    interruptor('Solo días de trabajo', 'Desaparece en los días libres y las vacaciones.', b.soloTrabajo, (v) => { b.soloTrabajo = v; }),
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

/* ---------- Navegación ---------- */

function hayFormularioAbierto() { return /^#\/rutina\/./.test(location.hash); }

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
    h('span', { class: 'titulo-fijo-texto', 'aria-hidden': 'true' }, cabeceraActual.titulo),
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
  const partes = location.hash.replace(/^#\/?/, '').split('/');
  let contenido, pestana = null;
  if (partes[0] === 'rutina' && partes[1]) {
    contenido = pantallaFormulario(partes[1] === 'nueva' ? null : decodeURIComponent(partes[1]));
  } else if (partes[0] === 'novedades') {
    contenido = pantallaNovedades(); pestana = 'novedades';
  } else if (partes[0] === 'rutina') {
    contenido = pantallaRutina(); pestana = 'rutina';
  } else {
    contenido = pantallaHoy(); pestana = 'hoy';
  }
  contenido.classList.add('entra');
  document.getElementById('app').replaceChildren(contenido, pestana ? barra(pestana) : '');
  window.scrollTo(0, 0);
  iniciarTituloCompacto(contenido);
  if (avisoPendiente) {
    const aviso = avisoPendiente;
    avisoPendiente = null;
    mostrarToast(aviso.texto);
  }
}

window.addEventListener('hashchange', () => {
  if (recargaPendiente && !hayFormularioAbierto()) { location.reload(); return; }
  render();
});

/* ---------- Aviso de novedades ---------- */

function mostrarNovedades() {
  const vista = localStorage.getItem(CLAVE_VERSION_VISTA);
  if (vista === APP_VERSION) return;
  const versiones = Object.keys(NOVEDADES)
    .filter((v) => compararVersiones(v, APP_VERSION) <= 0 && (vista ? compararVersiones(v, vista) > 0 : v === APP_VERSION))
    .sort((a, b) => compararVersiones(b, a));
  if (versiones.length === 0) { localStorage.setItem(CLAVE_VERSION_VISTA, APP_VERSION); return; }

  abrirHoja({
    titulo: 'DailySil se ha actualizado',
    subtitulo: versiones.length > 1 ? null : 'Versión ' + APP_VERSION,
    contenido: listaNovedades(versiones, versiones.length > 1),
    textoBoton: 'Entendido',
    alCerrar: () => localStorage.setItem(CLAVE_VERSION_VISTA, APP_VERSION),
  });
}

function listaNovedades(versiones, conEncabezados) {
  return versiones.map((v) => h('div', { class: 'novedad' },
    conEncabezados ? h('p', { class: 'novedad-version' }, 'Versión ' + v) : null,
    h('ul', null, NOVEDADES[v].map((t) => h('li', null, t)))
  ));
}

/* Pantalla «Novedades»: todo el historial de cambios, de la versión más nueva a la más antigua. */
function pantallaNovedades() {
  const versiones = Object.keys(NOVEDADES).sort((a, b) => compararVersiones(b, a));
  return h('main', null,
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
    if (!nueva) { datos = cargarDatos(); render(); }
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
    tocando = !ocupado && !hojaAbierta && !hayFormularioAbierto() && e.touches.length === 1;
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

render();
mostrarNovedades();
registrarWorker();
iniciarArrastrarParaActualizar();
