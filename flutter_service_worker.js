// Uygulama tokatevdesaglik.github.io adresine taşındı: eski önbelleği sil, kendini kaldır, açık sayfaları yenile.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (a) { return caches.delete(a); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll(); })
    .then(function (c) { c.forEach(function (x) { x.navigate(x.url); }); }));
});
