const CACHE_NAME = 'hidden-chat-v13';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/icon-192-v2.png',
  '/assets/icon-512-v2.png',
  '/about.html',
  '/how-it-works.html',
  '/faq.html',
  '/contact.html',
  '/privacy.html',
  '/terms.html',
  '/child-safety.html',
  '/what-is-steganography.html',
  '/aes-256-encryption-explained.html',
  '/hide-message-in-emoji.html',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function isShellRequest(request, url) {
  return (
    request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname === '/index.html'
  );
}

function isIconRequest(url) {
  return url.pathname.startsWith('/assets/icon-') || url.pathname === '/assets/apple-touch-icon-v2.png';
}

async function networkFirstShell(event) {
  // Security app: the shell must be fresh whenever the network answers, so
  // fixes reach users immediately. Cache is only an offline fallback.
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(event.request);
    if (response && response.ok) {
      const cached = await cache.match(event.request);
      const freshText = await response.clone().text();
      const cachedText = cached ? await cached.clone().text() : null;
      await cache.put(event.request, response.clone());
      if (cachedText !== null && cachedText !== freshText) {
        const clients = await self.clients.matchAll({ includeUncontrolled: true });
        clients.forEach((client) => client.postMessage({ type: 'SW_UPDATED' }));
      }
    }
    return response;
  } catch (err) {
    const cached = await cache.match(event.request);
    if (cached) return cached;
    throw err;
  }
}

async function cacheFirst(event) {
  const cached = await caches.match(event.request);
  if (cached) return cached;
  const response = await fetch(event.request);
  if (response && response.ok) {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(event.request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (isShellRequest(event.request, url)) {
    event.respondWith(networkFirstShell(event));
  } else if (isIconRequest(url)) {
    event.respondWith(cacheFirst(event));
  }
});
