/* سيستم القمّاش — يخلي الصفحة تفتح وتشتغل من غير نت */
const V = 'elqammash-sysv2-v1';
const SHELL = [
  '/system-v2/', '/system-v2/index.html', '/system-v2/manifest.json',
  '/system/icon-192.png', '/system/icon-512.png', '/system/icon-maskable-512.png', '/system/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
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
        caches.open(V).then(function (c) { c.put('/system-v2/index.html', cp); });
        return r;
      }).catch(function () {
        return caches.match('/system-v2/index.html').then(function (hit) { return hit || caches.match('/system-v2/'); });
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
