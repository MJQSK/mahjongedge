const CACHE = 'mahjong-offline-70df34aafafa1121';
const FILES = ["index.html", "manifest.webmanifest", "assets/icon-192.png", "assets/icon-512.png", "assets/og-preview.png", "assets/tile-font.woff2", "assets/mcr-scorer.js", "assets/regional-engine.js", "assets/training-labs.js", "assets/focus-skins.js", "assets/jan-js-lib-LICENSE.txt"];
const root = new URL('./', self.location);
const urls = FILES.map(p => new URL(p, root).href);
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls))));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('mahjong-offline-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.open(CACHE).then(cache => cache.match(new URL('index.html', root).href))));
  } else if (urls.includes(url.href)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(event.request)) || fetch(event.request)));
  }
});
