const CACHE_NAME = 'primera-stereo-v3';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names.map((name) => (name !== CACHE_NAME ? caches.delete(name) : Promise.resolve()))
      );
    }).then(() => clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // Solo manejar peticiones GET del mismo origen (tu sitio en Netlify)
  if (request.method !== 'GET' || url.origin !== self.location.origin) {
    return;
  }

  // Para navegaciones y archivos principales: red primero, respaldo en caché si falla
  if (STATIC_ASSETS.includes(url.pathname) || request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match(request))
    );
  }
});
