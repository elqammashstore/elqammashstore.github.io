/* سيستم القمّاش — يخلي الصفحة تفتح وتشتغل من غير نت */
const V = 'elqammash-sys-v41';
const SHELL = [
  '/system/', '/system/index.html', '/system/manifest.json',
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

  /* الصفحة بتتفتح من الكاش على طول، والتحديث بيحصل في الخلفية
     (نسخة جديدة بتنزل في الكاش، وبتظهر أول ما يفتح السيستم تاني) */
  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      const hit = await caches.match('/system/index.html');
      const net = (async function () {
        try {
          const r = await fetch(new Request(req.url, { cache: 'no-store', credentials: 'same-origin' }));
          if (r && r.ok) {
            const cp = r.clone();
            caches.open(V).then(function (c) { c.put('/system/index.html', cp); });
          }
          return r;
        } catch (err) {
          return hit;
        }
      })();
      net.catch(function () {});
      return hit || net;
    })());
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
