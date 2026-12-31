const VERSI = 'pp-v1';
const ASET = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/main.js',
  './js/router.js',
  './js/ui.js',
  './js/icons.js',
  './js/state.js',
  './js/engine.js',
  './js/data/opsi.js',
  './js/data/model.js',
  './js/screens/isian.js',
  './js/screens/hasil.js',
  './js/screens/riwayat.js',
  './js/screens/preset.js',
  './assets/icons/icon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSI)
      .then((c) => c.addAll(ASET))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((kunci) => Promise.all(kunci.filter((k) => k !== VERSI).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const s = res.clone();
          caches.open(VERSI).then((c) => c.put('./index.html', s));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((cached) => {
      const jaringan = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const s = res.clone();
            caches.open(VERSI).then((c) => c.put(req, s));
          }
          return res;
        })
        .catch(() => cached);
      return cached || jaringan;
    })
  );
});