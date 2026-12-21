// Rehace las capturas del README: abre la app (servidor local en el puerto 8766) en Chrome sin ventana a 390x844,
// con datos INVENTADOS (nunca los del usuario), hace una captura por pantalla y las junta, alineadas y con su pie, en
// UNA sola imagen (assets/screenshots/capturas-vN.png). Es un PNG con fondo transparente: los textos son grises medios,
// legibles en el modo claro y en el oscuro de GitHub. Se junta en una imagen porque las tablas de GitHub reparten mal.
// Requisitos: Node 22+, Chrome, y el servidor en marcha:  python -m http.server 8766 --directory app
// Uso:  node scripts/hacer_capturas.mjs 1      (el número es la versión del nombre: cambiarlo salta la caché de GitHub)
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, readdirSync, unlinkSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const SALIDA = join(RAIZ, 'assets', 'screenshots');
mkdirSync(SALIDA, { recursive: true });
const N = process.argv[2] || '1';
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const BASE = 'http://localhost:8766/';
const VERSION_VISTA = (await (await fetch(BASE + 'app.js')).text()).match(/APP_VERSION = '([^']+)'/)[1];
const HOY = '2026-12-22';
const AHORA = HOY + 'T07:35:00'; // martes por la mañana: la tarea de ahora es de la franja de mañana

// [ruta, titulo, pie, tema]
const PANTALLAS = [
  ['#/hoy', 'Hoy', 'Una tarea cada vez', 'light'],
  ['#/rutina', 'Rutina', 'Tus tareas por franjas', 'light'],
  ['#/historial', 'Historial', 'Cada día, cumplido o no', 'light'],
  ['#/estadisticas', 'Estadísticas', 'Tu año de un vistazo', 'light'],
  ['#/mas', 'Más', 'Apariencia y copia', 'light'],
  ['#/hoy', 'Modo oscuro', 'Auto, claro u oscuro', 'dark'],
];

/* ---------- Datos de ejemplo inventados ---------- */
const T = (id, nombre, franja, dias, importante, soloTrabajo, orden) => ({ id, nombre, franja, dias, importante, soloTrabajo, orden });
const TODOS = [0, 1, 2, 3, 4, 5, 6];
const TAREAS = [
  T('cama', 'Hacer la cama', 'manana', TODOS, true, false, 1),
  T('ducha', 'Ducharme', 'manana', [1, 2, 3, 4, 5], true, true, 2),
  T('desayuno', 'Desayunar', 'manana', TODOS, false, false, 3),
  T('dientes', 'Lavarme los dientes', 'manana', TODOS, true, false, 4),
  T('comida', 'Preparar la comida', 'manana', [1, 2, 3, 4, 5], false, true, 5),
  T('gym', 'Ir al gimnasio', 'tarde', [2, 4], false, false, 1),
  T('paseo', 'Pasear 30 minutos', 'tarde', TODOS, false, false, 2),
  T('leer', 'Leer 20 minutos', 'noche', TODOS, false, false, 1),
  T('ropa', 'Preparar la ropa', 'noche', TODOS, false, false, 2),
  T('dientesn', 'Dientes y cara antes de dormir', 'noche', TODOS, true, false, 3),
];
const FR = ['manana', 'tarde', 'noche'];
const MOTIVOS = ['cansancio', 'cansancio', 'desgana', 'olvido', 'trabajo', 'imprevisto'];
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clave = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function crearDatos() {
  const rng = mulberry32(20260101);
  const libres = [
    { desde: '2026-08-03', hasta: '2026-08-14', tipo: 'trabajo' },
    { desde: '2026-05-01', hasta: '2026-05-01', tipo: 'tareas' },
    { desde: '2026-12-28', hasta: '2027-01-02', tipo: 'trabajo' },
  ];
  const tipoDe = (c) => { const r = libres.find((x) => c >= x.desde && c <= x.hasta); return r ? r.tipo : null; };
  const historial = [];
  for (let d = new Date(2026, 0, 1, 12); clave(d) < HOY; d.setDate(d.getDate() + 1)) {
    const c = clave(d), wd = d.getDay(), tipo = tipoDe(c);
    if (tipo === 'tareas') { historial.push({ fecha: c, tareas: [], libre: true }); continue; }
    const delDia = TAREAS.filter((t) => t.dias.includes(wd) && !(tipo === 'trabajo' && t.soloTrabajo))
      .sort((a, b) => FR.indexOf(a.franja) - FR.indexOf(b.franja) || a.orden - b.orden);
    const malDia = rng() < 0.03;
    const racha = c >= '2026-12-10';
    const tareas = delDia.map((t) => {
      let p = t.importante ? .988 : .965;
      if (t.id === 'gym') p = .9;
      if (t.id === 'leer') p = .86;
      if (malDia) p *= .35;
      let hecha = rng() < p;
      if (racha && t.importante) hecha = true;
      return { id: t.id, nombre: t.nombre, franja: t.franja, importante: t.importante, hecha };
    });
    const dia = { fecha: c, tareas };
    if (tipo === 'trabajo') dia.sinTrabajo = true;
    if (tareas.some((t) => !t.hecha) && rng() < .4) dia.motivo = MOTIVOS[Math.floor(rng() * MOTIVOS.length)];
    historial.push(dia);
  }
  return { version: 1, tareas: TAREAS.map((t) => ({ ...t })), hechas: {}, historial, cerradoHasta: '2026-12-21', libres };
}

/* ---------- Chrome sin ventana ---------- */
const perfil = mkdtempSync(join(tmpdir(), 'cap-'));
const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${perfil}`, '--no-first-run', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
let lista;
for (let i = 0; i < 50; i++) { try { lista = await (await fetch('http://127.0.0.1:9334/json')).json(); if (lista.find((t) => t.type === 'page')) break; } catch (e) {} await espera(200); }
const ws = new WebSocket(lista.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } };
const cdp = (method, params = {}) => new Promise((r) => { const n = ++id; pend.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const ev = async (expr) => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await cdp('Page.enable'); await cdp('Runtime.enable');
await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `window.__ahoraPrueba='${AHORA}';` });

// 1) datos inventados en el almacenamiento del navegador de pruebas (perfil temporal, se borra al acabar)
await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp('Page.navigate', { url: BASE }); await espera(1500);
await ev(`localStorage.clear(); localStorage.setItem('dailysil.datos.v1', ${JSON.stringify(JSON.stringify(crearDatos()))});
  localStorage.setItem('dailysil.version.vista','${VERSION_VISTA}'); localStorage.setItem('dailysil.copia.aviso','2027-12-31');
  localStorage.setItem('dailysil.semana.vista','2026-12-21'); sessionStorage.setItem('dailysil.inicio','1'); 1`);

// 2) una captura por pantalla
const fotos = [];
for (const [ruta, titulo, pie, tema] of PANTALLAS) {
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: tema }] });
  await cdp('Page.navigate', { url: BASE + 'index.html' + ruta }); await espera(2500);
  await ev('window.scrollTo(0,0); 1');
  const r = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 88 });
  fotos.push({ titulo, pie, datos: r.result.data });
}

// 3) todas juntas en una imagen: mismo tamaño, misma altura y pies en el mismo sitio
const W = 1100, ancho = 168, hueco = 14;
const html = `<!DOCTYPE html><meta charset="utf-8"><style>
 body{margin:0;background:transparent;font:15px/1.3 "Segoe UI",Inter,system-ui,sans-serif;color:#7d8590}
 .fila{display:flex;justify-content:center;gap:${hueco}px;padding:24px 20px 20px}
 .col{width:${ancho}px;text-align:center}
 img{display:block;width:${ancho}px;border-radius:16px;box-shadow:0 0 0 1px rgba(128,128,128,.4)}
 b{display:block;margin-top:12px;font-size:16px}
 span{display:block;font-size:13px;margin-top:2px;min-height:34px}
</style><div class="fila">${fotos.map((f) => `<div class="col"><img src="data:image/jpeg;base64,${f.datos}"><b>${f.titulo}</b><span>${f.pie}</span></div>`).join('')}</div>`;
await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: 700, deviceScaleFactor: 2, mobile: false });
await cdp('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } }); // fondo transparente
await cdp('Page.navigate', { url: 'about:blank' }); await espera(300);
const arbol = (await cdp('Page.getFrameTree')).result.frameTree.frame.id;
await cdp('Page.setDocumentContent', { frameId: arbol, html }); await espera(800);
const alto = await ev('Math.ceil(document.querySelector(".fila").getBoundingClientRect().height)');
const r = await cdp('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: W, height: alto, scale: 1 } });
for (const f of readdirSync(SALIDA)) if (/\.(jpg|png)$/.test(f)) unlinkSync(join(SALIDA, f)); // fuera las capturas antiguas
const nombre = `capturas-v${N}.png`;
writeFileSync(join(SALIDA, nombre), Buffer.from(r.result.data, 'base64'));
console.log('Escrito assets/screenshots/' + nombre, `(${W}x${alto} puntos)`);
ws.close(); proc.kill(); process.exit(0);
