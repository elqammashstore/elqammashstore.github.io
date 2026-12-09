/* سيستم القمّاش — يخلي الصفحة تفتح وتشتغل من غير نت */
const V = 'elqammash-sys-v11';
const SHELL = [
  '/system/', '/system/index.html', '/system/manifest.json',
  '/img/logo-bw.png', '/system/icon-192.png', '/system/icon-512.png', '/system/icon-maskable-512.png', '/system/apple-touch-icon.png',
  '/fonts.css', '/img/logo.png',
  '/fonts/almarai-400-ar.woff2', '/fonts/almarai-400-lt.woff2',
  '/fonts/almarai-700-ar.woff2', '/fonts/almarai-700-lt.woff2',
  '/fonts/almarai-800-ar.woff2', '/fonts/almarai-800-lt.woff2',
  '/fonts/amiri-700-ar.woff2', '/fonts/amiri-700-lt.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' })).then(function (r) {
        const cp = r.clone();
        caches.open(V).then(function (c) { c.put('/system/index.html', cp); });
        return r;
      }).catch(function () {
        return caches.match('/system/index.html').then(function (hit) {
          return hit || caches.match('/system/');
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        if (r && r.ok) { const cp = r.clone(); caches.open(V).then(function (c) { c.put(req, cp); }); }
        return r;
      });
    })
  );
});
