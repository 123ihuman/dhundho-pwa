const CACHE_NAME = 'dhundho-pwa-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './dhundho-data.js',
  './dhundho-data-2.js',
  './dhundho-data-3.js',
  './owner.jpg',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Never cache live API / search / news requests
  if (
    url.hostname.includes('workers.dev') ||
    url.hostname.includes('googleapis.com') ||
    url.hostname.includes('news.google.com') ||
    url.hostname.includes('corsproxy.io') ||
    url.hostname.includes('cdn.jsdelivr.net')
  ) {
    return; // let network handle it
  }

  // Cache-first for local assets, network fallback
  event.respondWith(
    caches.match(req).then((cached) => cached || fetch(req))
  );
});