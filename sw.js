const CACHE_NAME = 'radio-fe-v5';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './app.js',
  './live-lock.js',
  './manifest.json',
  './img/logo.png',
  './img/caratula.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = e.request.url;

  if (
    url.includes('guri.tepuyserver.net') ||
    url.includes(':8032') ||
    url.includes('sonicpanelradio.com') ||
    url.includes(':8246') ||
    e.request.destination === 'audio'
  ) {
    return;
  }

  if (e.request.method !== 'GET') return;

  const isAppShell =
    e.request.mode === 'navigate' ||
    url.endsWith('/app.js') ||
    url.endsWith('/live-lock.js') ||
    url.endsWith('/index.html');

  if (isAppShell) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
