// Alter Service Worker des früheren Trackers: räumt sich selbst auf.
// Die App liegt jetzt unter ./praktikum/ und hat dort ihren eigenen Service Worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    if (/praktikum|diller|tracker/i.test(k) && !k.startsWith('praktikum800')) await caches.delete(k);
  }
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => { try { c.navigate('./praktikum/'); } catch (_) {} });
})()));
