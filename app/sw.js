/* Service worker: la app funciona sin conexión y se actualiza sola.
   Estrategia (desde la 0.12.4): primero la copia guardada. La app abre al instante, sin depender de la señal del móvil.
   Las versiones nuevas llegan por el propio service worker: al cambiar CACHE, el navegador instala el nuevo, que descarga
   TODOS los archivos de BASE de golpe (así nunca se mezclan archivos de dos versiones), y la app se recarga sola (ver registrarWorker en app.js).
   Consecuencia: si una versión no sube CACHE, el móvil NO la recibe. En el ordenador (localhost) se pide primero a la red para poder probar cambios.
   Ver docs/actualizaciones.md. */
const CACHE = 'dailysil-v40'; // súbelo con cada versión nueva (junto con APP_VERSION en app.js)
const BASE = ['./', 'index.html', 'styles.css', 'tema.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
const LIMITE_RED_MS = 4000;
const EN_DESARROLLO = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(BASE.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Solo se guardan respuestas propias y correctas. */
function guardar(peticion, res) {
  if (res && res.ok && res.type === 'basic') {
    const copia = res.clone();
    caches.open(CACHE).then((c) => c.put(peticion.url, copia));
  }
  return res;
}

/* Copia primero: si el archivo está guardado, se sirve al momento. Si no, se pide a la red y se guarda.
   Una apertura de la app (navegación) que no coincida con ninguna copia usa la página principal guardada. */
async function copiaPrimero(peticion) {
  const guardada = await caches.match(peticion.url, { ignoreSearch: true })
    || (peticion.mode === 'navigate' ? await caches.match(new URL('./', self.location).href) : undefined);
  if (guardada) return guardada;
  return fetch(new Request(peticion.url, { cache: 'no-cache', credentials: 'same-origin' })).then((res) => guardar(peticion, res));
}

/* Red primero (solo para desarrollar en el ordenador): con conexión siempre el archivo más reciente; si tarda más de unos segundos
   o no hay conexión, la copia guardada. */
function redPrimero(peticion) {
  const red = fetch(new Request(peticion.url, { cache: 'no-cache', credentials: 'same-origin' })).then((res) => guardar(peticion, res));
  const limite = new Promise((_, rechazar) => setTimeout(() => rechazar(new Error('tiempo')), LIMITE_RED_MS));
  return Promise.race([red, limite]).catch(async () => {
    const guardada = await caches.match(peticion.url, { ignoreSearch: true });
    // Si hay copia guardada se usa; si no, se espera a la red sin límite de tiempo.
    return guardada || red;
  });
}

self.addEventListener('fetch', (e) => {
  const peticion = e.request;
  if (peticion.method !== 'GET' || new URL(peticion.url).origin !== location.origin) return;
  e.respondWith(EN_DESARROLLO ? redPrimero(peticion) : copiaPrimero(peticion));
});
