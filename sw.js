// Garde l'interface en secours si Internet coupe. Les données Supabase ne sont jamais mises en cache.
var CACHE = 'pr-auto-v1';
var FICHIERS = ['./index.html', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && u.hostname !== 'cdn.jsdelivr.net')) return;
  // Internet d'abord (toujours la dernière version), cache en secours
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok || r.type === 'opaque') { var copie = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copie); }); }
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
