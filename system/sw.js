/* سيستم القمّاش — يخلي الصفحة تفتح وتشتغل من غير نت */
const V = 'elqammash-sys-v43';
const SHELL = [
  '/system/', '/system/index.html', '/system/manifest.json',
  '/system/icon-192.png', '/system/icon-512.png', '/system/icon-maskable-512.png', '/system/apple-touch-icon.png'
];

/* نجهّز الكاش بالتحقق (304 = مفيش تنزيل) بدل ما ننزّل نص ميجا كل تحديث */
async function cacheShell() {
  const c = await caches.open(V);
  let ok = 0;
  await Promise.all(SHELL.map(async function (u) {
    try {
      const r = await fetch(new Request(u, { cache: 'no-cache' }));
      if (r && r.ok) { await c.put(u, r.clone()); ok++; }
      else if (r && r.status === 304) { ok++; }
    } catch (e) {}
  }));
  return ok;
}

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const n = await cacheShell();
    /* لو مفيش نت أو التنزيل فشل: منفعّلش النسخة الجديدة، ونفضل شغالين
       بالنسخة القديمة والكاش القديم — أحسن ما السيستم يفضل من غير كاش */
    if (n === 0) throw new Error('shell not cached');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const hasShell = (await caches.match('/system/index.html', { cacheName: V })) || (await caches.match('/system/', { cacheName: V }));
    if (hasShell) {
      const ks = await caches.keys();
      await Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* الصفحة بتتفتح من الكاش على طول، والتحديث بيحصل في الخلفية */
  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      const hit = (await caches.match('/system/index.html')) || (await caches.match('/system/'));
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
