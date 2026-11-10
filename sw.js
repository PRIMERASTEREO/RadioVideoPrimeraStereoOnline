	const CACHE_NAME = 'primera-stereo-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(names.map((name) => caches.delete(name)));
    }).then(() => clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  return;
});