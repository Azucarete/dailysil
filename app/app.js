/* DailySil: aplicación. Versión 0.1.0 = esqueleto instalable (sin funciones todavía). */
const APP_VERSION = '0.1.1'; // súbelo con cada versión nueva (junto con CACHE en sw.js)

/* Crea un elemento. El texto siempre se inserta con textContent, nunca con innerHTML. */
function h(etiqueta, atributos, ...hijos) {
  const el = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(atributos || {})) el.setAttribute(clave, valor);
  for (const hijo of hijos) el.append(hijo);
  return el;
}

function pintar() {
  document.getElementById('app').replaceChildren(
    h('main', null,
      h('h1', null, 'DailySil'),
      h('p', { class: 'texto' }, 'Tu rutina diaria, paso a paso.'),
      h('div', { class: 'tarjeta' },
        h('p', null, 'La app está instalada y lista. Las tareas llegarán en las próximas versiones.')
      )
    ),
    h('p', { class: 'pie' }, 'Versión ' + APP_VERSION)
  );
}

/* Registro del service worker y recarga automática cuando hay versión nueva
   (mismo sistema que Buschedule; ver docs/actualizaciones.md). */
function registrarWorker() {
  if (!('serviceWorker' in navigator)) return;
  const teniaControlador = !!navigator.serviceWorker.controller; // en la primera instalación no se recarga
  let recargando = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (teniaControlador && !recargando) { recargando = true; location.reload(); }
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') reg.update().catch(() => {});
    });
  }).catch(() => {});
}

pintar();
registrarWorker();
