// Offline support: always try the network first (so updates arrive), fall back to the cached copy.
const CACHE = 'quicksand-v17';
const FILES = ['./', './index.html', './painted.js', './manifest.webmanifest', './assets/steamhouse.glb', './assets/house-shadow.glb', './assets/alpine.webp', './assets/ledges.webp', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('quicksand-') && k !== CACHE).map(k => caches.delete(k)))));   // the other games live on the same address: leave their caches alone
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request.mode === 'navigate' ? e.request : new Request(e.request, { cache: 'no-cache' }))
      // game.js?v=... is kept under its plain name, so an old build never piles up next to a new one
      .then(r => { if (r.ok) { const copy = r.clone(), key = e.request.mode === 'navigate' ? './index.html' : e.request.url.split('?')[0]; caches.open(CACHE).then(c => c.put(key, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
