// Alter Ort der App: Service Worker räumt sich selbst weg, die App liegt jetzt in ../hourlay/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('stint')).map(k => caches.delete(k))))
    .then(() => self.registration.unregister()));
});
