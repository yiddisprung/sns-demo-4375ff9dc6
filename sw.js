self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type !== 'notify') return;
  var show = function () { return self.registration.showNotification(d.title || 'Spik en Span', { body: d.body || '', tag: d.tag }); };
  e.waitUntil(d.delay ? new Promise(function (res) { setTimeout(res, d.delay); }).then(show) : show());
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cs) { return cs.length ? cs[0].focus() : self.clients.openWindow('./'); }));
});
