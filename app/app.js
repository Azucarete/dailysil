/* DailySil: aplicación. Versión 0.2.0 = pestañas Hoy y Rutina, crear y editar tareas, aviso de novedades. */
const APP_VERSION = '0.2.0'; // súbelo con cada versión nueva (junto con CACHE en sw.js)

/* Novedades que se muestran al actualizar. Añade una entrada por versión con cambios visibles. */
const NOVEDADES = {
  '0.2.0': [
    'Ya puedes crear, editar y borrar las tareas de tu rutina, con su franja, sus días y si son importantes.',
    'Cuando la app se actualice verás este aviso con las novedades.',
  ],
};

const CLAVE_DATOS = 'dailysil.datos.v1';
const CLAVE_VERSION_VISTA = 'dailysil.version.vista';

const FRANJAS = [
  { id: 'manana', nombre: 'Mañana', horas: '6:00 a 13:00' },
  { id: 'tarde', nombre: 'Tarde', horas: '13:00 a 20:00' },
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

function tareasDeFranja(franja) {
  return datos.tareas
    .filter((t) => t.franja === franja)
    .sort((a, b) => a.orden - b.orden || a.nombre.localeCompare(b.nombre, 'es'));
}

function siguienteOrden(franja) {
  return datos.tareas.filter((t) => t.franja === franja).reduce((m, t) => Math.max(m, t.orden), 0) + 1;
}

/* Devuelve un texto de error o null si se guardó bien. */
function guardarTarea(id, borrador) {
  const nombre = borrador.nombre.trim().slice(0, 60);
  if (!nombre) return 'Escribe un nombre para la tarea.';
  if (borrador.dias.size === 0) return 'Elige al menos un día de la semana.';
  const dias = DIAS.map((d) => d.id).filter((d) => borrador.dias.has(d));
  const campos = { nombre, franja: borrador.franja, dias, importante: borrador.importante, soloTrabajo: borrador.soloTrabajo };
  if (id) {
    const tarea = datos.tareas.find((t) => t.id === id);
    if (tarea.franja !== campos.franja) tarea.orden = siguienteOrden(campos.franja);
    Object.assign(tarea, campos);
  } else {
    datos.tareas.push({ id: nuevoId(), orden: siguienteOrden(campos.franja), ...campos });
  }
  guardarDatos();
  return null;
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

function cabecera(titulo, subtitulo) {
  return h('header', { class: 'cabecera' }, h('h1', null, titulo), subtitulo ? h('p', { class: 'texto' }, subtitulo) : null);
}

function pie() { return h('p', { class: 'pie' }, 'Versión ' + APP_VERSION); }

function barra(activa) {
  const pestana = (ruta, nombre, ic) => h('a', {
    href: '#/' + ruta, class: 'pestana', 'aria-current': activa === ruta ? 'page' : null,
  }, icono(ic), h('span', null, nombre));
  return h('nav', { class: 'barra', 'aria-label': 'Secciones' }, pestana('hoy', 'Hoy', 'hoy'), pestana('rutina', 'Rutina', 'rutina'));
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
    ? 'Todavía no tienes tareas para hoy. Créalas en la pestaña Rutina.'
    : 'Hoy te tocan ' + n + (n === 1 ? ' tarea.' : ' tareas.') + ' La cadena de tareas llegará en la próxima versión.';
  return h('main', null, cabecera('Hoy', textoFecha()), h('div', { class: 'tarjeta' }, h('p', null, texto)), pie());
}

function filaTarea(t) {
  return h('li', null, h('a', { class: 'fila', href: '#/rutina/' + encodeURIComponent(t.id) },
    h('span', { class: 'fila-texto' },
      h('strong', null, t.nombre),
      h('small', null, textoDias(t.dias) + (t.soloTrabajo ? ' · Solo días de trabajo' : ''))
    ),
    t.importante ? h('span', { class: 'etiqueta' }, 'Importante') : null
  ));
}

function pantallaRutina() {
  const secciones = FRANJAS.map((f) => {
    const tareas = tareasDeFranja(f.id);
    return h('section', { class: 'franja' },
      h('div', { class: 'franja-cab' }, h('h2', null, f.nombre), h('span', { class: 'texto' }, f.horas)),
      tareas.length ? h('ul', { class: 'lista' }, tareas.map(filaTarea)) : h('p', { class: 'vacio' }, 'Sin tareas en esta franja.')
    );
  });
  const aviso = datos.tareas.length === 0
    ? h('div', { class: 'tarjeta' }, h('p', null, 'Aquí construyes tu rutina: añade cada tarea con su franja y sus días.'))
    : null;
  return h('main', null,
    cabecera('Rutina', 'Las tareas que se repiten cada semana.'),
    aviso,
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
      location.hash = '#/rutina';
    },
  }, 'Eliminar tarea') : null;

  const formulario = h('form', {
    class: 'formulario', novalidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      const fallo = guardarTarea(existente ? existente.id : null, b);
      if (fallo) { error.textContent = fallo; return; }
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
    cabecera(existente ? 'Editar tarea' : 'Nueva tarea'),
    formulario
  );
}

/* ---------- Navegación ---------- */

function hayFormularioAbierto() { return /^#\/rutina\/./.test(location.hash); }

let recargaPendiente = false;

function render() {
  const partes = location.hash.replace(/^#\/?/, '').split('/');
  let contenido, pestana = null;
  if (partes[0] === 'rutina' && partes[1]) {
    contenido = pantallaFormulario(partes[1] === 'nueva' ? null : decodeURIComponent(partes[1]));
  } else if (partes[0] === 'rutina') {
    contenido = pantallaRutina(); pestana = 'rutina';
  } else {
    contenido = pantallaHoy(); pestana = 'hoy';
  }
  document.getElementById('app').replaceChildren(contenido, pestana ? barra(pestana) : '');
  window.scrollTo(0, 0);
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

  const cerrar = () => { localStorage.setItem(CLAVE_VERSION_VISTA, APP_VERSION); velo.remove(); };
  const boton = h('button', { type: 'button', class: 'boton', onclick: cerrar }, 'Entendido');
  const velo = h('div', { class: 'velo' },
    h('div', { class: 'dialogo', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'titulo-novedades' },
      h('h2', { id: 'titulo-novedades' }, 'DailySil se ha actualizado'),
      h('p', { class: 'texto' }, 'Versión ' + APP_VERSION),
      versiones.map((v) => h('div', { class: 'novedad' },
        versiones.length > 1 ? h('p', { class: 'novedad-version' }, 'Versión ' + v) : null,
        h('ul', null, NOVEDADES[v].map((t) => h('li', null, t)))
      )),
      boton
    )
  );
  document.body.append(velo);
  boton.focus();
}

/* ---------- Actualización automática (ver docs/actualizaciones.md) ---------- */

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
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
}

render();
mostrarNovedades();
registrarWorker();
