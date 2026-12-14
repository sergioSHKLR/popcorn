/* USB Cinema service worker: caches the app shell only. */
/* Keep SW_VERSION equal to APP_VERSION in index.html. */
const SW_VERSION = '1.0.2';
const CACHE = 'usb-cinema-shell-v' + SW_VERSION;
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.svg',
  './trailer.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];
const SHELL_PATHS = new Set(SHELL.map((p) => new URL(p, self.registration.scope).pathname));
const INDEX_PATH = new URL('./index.html', self.registration.scope).pathname;
const ROOT_PATH = new URL('./', self.registration.scope).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Cache each file separately so one missing optional file does not fail the install.
    await Promise.all(SHELL.map(async (p) => {
      try {
        const res = await fetch(new Request(p, { cache: 'reload' }));
        if (res && res.ok) await cache.put(p, res);
      } catch (e) { /* offline or missing */ }
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('usb-cinema-shell-') && n !== CACHE).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Only same-origin app shell files. Videos, posters, catalog.js, subtitles and other sites always go to the network.
  if (url.origin !== self.location.origin) return;
  const isPage = req.mode === 'navigate' && (url.pathname === ROOT_PATH || url.pathname === INDEX_PATH);
  if (!isPage && !SHELL_PATHS.has(url.pathname)) return;

  if (isPage) {
    // Network-first so a new version arrives as soon as it is published.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const fresh = await fetch(req);
        if (fresh && fresh.ok) cache.put('./index.html', fresh.clone());
        return fresh;
      } catch (e) {
        const cached = (await cache.match('./index.html')) || (await cache.match('./'));
        return cached || Response.error();
      }
    })());
    return;
  }

  // Other shell files: cache first, then network.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(url.pathname, { ignoreSearch: true });
    if (cached) return cached;
    const res = await fetch(req);
    if (res && res.ok) cache.put(url.pathname, res.clone());
    return res;
  })());
});
