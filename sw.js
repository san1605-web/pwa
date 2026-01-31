const CACHE_NAME = 'html-pwa-v1';
const OFFLINE_PAGE = 'offline.html';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll([
        'index.html',
        'offline.html',
        'manifest.json'
      ])
    )
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => {
      if (event.request.mode === 'navigate') {
        return caches.match(OFFLINE_PAGE);
      }
      return caches.match(event.request);
    })
  );
});

