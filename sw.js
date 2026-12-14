const CACHE = 'mahjong-offline-50ccc8e35068f918';
const FILES = ["index.html", "manifest.webmanifest", "assets/icon-192.png", "assets/icon-512.png", "assets/og-preview.png", "assets/tile-font.woff2", "assets/jan-js-lib-LICENSE.txt", "assets/mcr-scorer.js?v=d0c7076239", "assets/regional-engine.js?v=d0c7076239", "assets/training-labs.js?v=d0c7076239", "assets/academy.js?v=d0c7076239", "assets/focus-skins.js?v=d0c7076239"];
const root = new URL('./', self.location);
const urls = FILES.map(p => new URL(p, root).href);
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)));
});
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('mahjong-offline-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(res => {
      if (res && res.ok) caches.open(CACHE).then(c => c.put(new URL('index.html', root).href, res.clone())).catch(() => {});
      return res;
    }).catch(() => caches.open(CACHE).then(cache => cache.match(new URL('index.html', root).href))));
  } else if (url.pathname.endsWith('.js')) {
    event.respondWith(fetch(event.request).then(res => {
      if (res && res.ok) caches.open(CACHE).then(c => c.put(event.request, res.clone())).catch(() => {});
      return res;
    }).catch(() => caches.open(CACHE).then(async cache => (await cache.match(event.request)) || cache.match(url.origin + url.pathname))));
  } else if (urls.includes(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(event.request)) || fetch(event.request)));
  }
});
