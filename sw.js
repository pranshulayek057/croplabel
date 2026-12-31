/* Clothing Vision Label Cropper - service worker
   VERSION is stamped automatically (hash of every cached file) by tools/stamp-version.py.
   Even if you forget to stamp, pages are revalidated in the background, so people get your latest files on the next open. */
const VERSION = '59d383cde6';
const CACHE = 'cvlc-' + VERSION;

const CORE = [
  './', 'index.html', 'manifest.json', 'favicon.ico', 'apple-touch-icon.png',
  'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png',
  'favicon-32.png', 'favicon-48.png', 'logo.svg',
  'pdf.min.js', 'pdf.worker.min.js', 'pdf-lib.min.js', 'zxing.min.js',
  'font-display.woff2', 'font-body.woff2', 'font-mono-500.woff2', 'font-mono-600.woff2'
];

const OFFLINE_HTML = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title></head>' +
  '<body style="font:16px system-ui,sans-serif;padding:32px;color:#0f172a;background:#f6f7fb"><h1 style="font-size:20px">You are offline</h1>' +
  '<p>Open the app once while connected to the internet so it can save itself for offline use. After that it works with Wi-Fi and mobile data turned off.</p></body></html>';

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* One file at a time: a missing/failed file must never stop the app from installing or working offline. */
    await Promise.all(CORE.map(async (u) => {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (res && res.ok) await cache.put(u === './' ? 'index.html' : u, res);
      } catch (e) { /* skip; it is fetched and cached on first use */ }
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('cvlc-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

/* The app page itself: the newest version from the internet first, so an older version is never shown.
   The saved copy is used only when offline or when the connection takes longer than 5 seconds. */
async function page(event) {
  const cache = await caches.open(CACHE);
  const net = fetch(new Request('index.html', { cache: 'no-cache' })).then(async (res) => {
    if (res && res.ok && res.type === 'basic') { await cache.put('index.html', res.clone()); return res; }
    return null;
  }).catch(() => null);
  event.waitUntil(net);
  const first = await Promise.race([net, new Promise((ok) => setTimeout(() => ok(null), 5000))]);
  return first || (await cache.match('index.html')) || (await net) ||
    new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

/* Other files: answer from the cache at once; refresh the cached copy in the background (stale-while-revalidate). */
async function respond(req, fallbackKey) {
  const cache = await caches.open(CACHE);
  const hit = (await cache.match(req, { ignoreSearch: true })) || (fallbackKey ? await cache.match(fallbackKey) : undefined);
  const refresh = fetch(req.mode === 'navigate' ? new Request('index.html', { cache: 'no-cache' }) : new Request(req, { cache: 'no-cache' })).then((res) => {
    if (res && res.ok && res.type === 'basic') {
      const key = req.mode === 'navigate' ? 'index.html' : req;
      return cache.put(key, res.clone()).then(() => res);
    }
    return res;
  }).catch(() => null);
  if (hit) return hit;
  const net = await refresh;
  if (net && net.ok) return net;
  return req.mode === 'navigate' ? new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
    : new Response('', { status: 504, statusText: 'Offline and not cached' });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (req.cache === 'no-store') return; /* update checks always go to the internet */
  const scope = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scope)) return;
  if (req.mode === 'navigate') {
    const p = url.pathname;
    if (p === scope || p === scope + 'index.html') event.respondWith(page(event));
    return;
  }
  event.respondWith(respond(req, null));
});
