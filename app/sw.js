/* Service worker: la app funciona sin conexión y se actualiza sola.
   Estrategia para TODO: primero la red (saltándose la caché del navegador) y, si no responde
   en unos segundos o no hay conexión, la última copia guardada. Con conexión se abre siempre
   la versión más reciente; sin ella, la última descargada. Ver docs/actualizaciones.md. */
const CACHE = 'dailysil-v35'; // súbelo con cada versión nueva (junto con APP_VERSION en app.js)
const BASE = ['./', 'index.html', 'styles.css', 'tema.js', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
const LIMITE_RED_MS = 4000;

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

function redPrimero(peticion) {
  const nueva = new Request(peticion.url, { cache: 'no-cache', credentials: 'same-origin' });
  const red = fetch(nueva).then((res) => {
    if (res && res.ok && res.type === 'basic') { // solo respuestas propias y correctas
      const copia = res.clone();
      caches.open(CACHE).then((c) => c.put(peticion.url, copia));
    }
    return res;
  });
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
  e.respondWith(redPrimero(peticion));
});
