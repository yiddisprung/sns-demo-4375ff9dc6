var CACHE = 'sns-backup-v1.16.6';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* network-first for the page, so a new version is never hidden behind an old copy; cache only as offline fallback */
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-store' }).then(function (res) {
    if (res && res.ok) { var c = res.clone(); caches.open(CACHE).then(function (ca) { ca.put(r, c); }); }
    return res;
  }).catch(function () { return caches.match(r).then(function (m) { return m || Response.error(); }); }));
});
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type !== 'notify') return;
  var show = function () { return self.registration.showNotification(d.title || 'Spik en Span', { body: d.body || '', tag: d.tag, data: { url: d.url || './' } }); };
  e.waitUntil(d.delay ? new Promise(function (res) { setTimeout(res, d.delay); }).then(show) : show());
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    if (cs.length) { cs[0].postMessage({ type: 'goto', url: url }); return cs[0].focus(); }
    return self.clients.openWindow(url);
  }));
});
// r2
