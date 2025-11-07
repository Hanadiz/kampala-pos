const CACHE = 'kampala-pos-v1';
const QUEUE = 'offline-sales';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([
    '/', '/public/index.html', '/assets/css/globals.css'
  ])));
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('/api/sales')) {
    e.respondWith(
      fetch(e.request).catch(() => {
        return caches.open(QUEUE).then(cache => {
          cache.put(e.request, e.request.clone());
          return new Response(JSON.stringify({ offline: true }));
        });
      })
    );
  }
});