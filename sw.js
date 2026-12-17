const CACHE = 'baking-kitchen-v1';
const ROOT = new URL('./', self.location).href;
const APP = new URL('index.html', ROOT).href;
const FILES = ['index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new URL(file, ROOT).href))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('baking-kitchen-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(ROOT)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(async response => {
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw new Error('No app response');
      const cache = await caches.open(CACHE);
      await cache.put(APP, response.clone());
      return response;
    }).catch(() => caches.match(APP)));
  } else {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
