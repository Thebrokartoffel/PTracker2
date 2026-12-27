// Hourlay — Service Worker
// Bei jedem Update die Versionsnummer hochzählen, sonst bleibt die alte Version im Cache.
const CACHE = 'hourlay-1.0.17';
const FILES = ['./', './index.html', './manifest.json', './icon.svg',
  './icon-192.png', './nunito.woff2', './OFL.txt', './icon-512.png', './icon-512-maskable.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  // Einzeln cachen: fehlt eine Datei, scheitert nicht die ganze Installation
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.all(FILES.map(f => c.add(f).catch(() => null)))
  ));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => (k.startsWith('stint') || k.startsWith('hourlay')) && k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});

// Network-first für die Seite (damit Updates ankommen), Cache-first für den Rest
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  if (e.request.mode === 'navigate' || url.pathname.endsWith('index.html')) {
    e.respondWith(
      fetch(e.request, { cache: 'no-cache' }).then(r => {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
      }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
