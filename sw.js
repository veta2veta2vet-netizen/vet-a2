// sw.js - Offline Cache & PWA Installer Support
const CACHE_NAME = 'vet-a2-pwa-v1';
const ASSETS = ['./', './index.html', './app.js', './home-ui.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
