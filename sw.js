/* Clothing Vision Label Cropper - service worker
   Cache-first with network fallback. Bump CACHE_NAME (v2, v3...) every time you change index.html. */
const CACHE_NAME = 'cvlc-pwa-v2';

const CORE_ASSETS = ['./', './index.html', './manifest.json'];

const LIB_ASSETS = [
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js',
  'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net'];
const ICON_SIZES = { 'icon-192.png': 192, 'icon-512.png': 512 };

const OFFLINE_HTML = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title></head>' +
  '<body style="font:16px system-ui,sans-serif;padding:32px;color:#0f172a;background:#f8fafc"><h1 style="font-size:20px">You are offline</h1>' +
  '<p>Open the app once while connected to the internet so it can save itself for offline use. After that it works with Wi-Fi and mobile data turned off.</p></body></html>';

/* Draw a real PNG app icon (same design as the manifest SVG) for browsers that need raster icons. */
function drawIcon(size) {
  if (typeof OffscreenCanvas === 'undefined') return Promise.resolve(null);
  const c = new OffscreenCanvas(size, size);
  const x = c.getContext('2d');
  if (!x) return Promise.resolve(null);
  const k = size / 512;
  const g = x.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#6366f1');
  g.addColorStop(1, '#4338ca');
  x.fillStyle = g;
  x.fillRect(0, 0, size, size);
  const rr = (X, Y, W, H, R, fill) => {
    x.beginPath();
    x.moveTo((X + R) * k, Y * k);
    x.arcTo((X + W) * k, Y * k, (X + W) * k, (Y + H) * k, R * k);
    x.arcTo((X + W) * k, (Y + H) * k, X * k, (Y + H) * k, R * k);
    x.arcTo(X * k, (Y + H) * k, X * k, Y * k, R * k);
    x.arcTo(X * k, Y * k, (X + W) * k, Y * k, R * k);
    x.closePath();
    x.fillStyle = fill;
    x.fill();
  };
  rr(136, 112, 240, 288, 28, '#ffffff');
  rr(168, 148, 120, 18, 9, '#c7d2fe');
  x.fillStyle = '#0f172a';
  [[172, 6], [186, 12], [200, 6], [216, 12], [232, 6], [248, 12], [262, 6], [280, 12], [296, 6], [314, 12], [330, 6], [342, 12]]
    .forEach(([cx, w]) => x.fillRect((cx - w / 2) * k, 196 * k, w * k, 104 * k));
  rr(168, 324, 176, 18, 9, '#c7d2fe');
  rr(168, 354, 96, 18, 9, '#e0e7ff');
  return c.convertToBlob({ type: 'image/png' });
}

async function iconResponse(name) {
  try {
    const net = await fetch(new Request('./' + name, { cache: 'no-store' }));
    if (net.ok) return net; // you uploaded your own PNG: use it
  } catch (e) { /* offline or not uploaded */ }
  const blob = await drawIcon(ICON_SIZES[name]);
  return blob ? new Response(blob, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'max-age=31536000' } }) : null;
}

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS.map((u) => new Request(u, { cache: 'reload' })));
    await Promise.all(LIB_ASSETS.map(async (u) => {
      try {
        const res = await fetch(new Request(u, { mode: 'cors', credentials: 'omit', cache: 'reload' }));
        if (res.ok) await cache.put(u, res);
      } catch (err) {
        console.warn('[sw] could not pre-cache', u, err);
      }
    }));
    await Promise.all(Object.keys(ICON_SIZES).map(async (n) => {
      try { const r = await iconResponse(n); if (r) await cache.put('./' + n, r); } catch (e) { /* optional */ }
    }));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME && k.startsWith('cvlc-')).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function serveIcon(name) {
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match('./' + name);
  if (hit) return hit;
  const r = await iconResponse(name);
  if (r) { cache.put('./' + name, r.clone()).catch(() => {}); return r; }
  return new Response('', { status: 404 });
}

async function serveApp(req) {
  const cache = await caches.open(CACHE_NAME);
  const hit = (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html')) || (await cache.match('./'));
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok) cache.put('./index.html', res.clone()).catch(() => {});
    return res;
  } catch (e) {
    return new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

async function serveOtherPage(req) {
  try {
    return await fetch(req);
  } catch (e) {
    const cache = await caches.open(CACHE_NAME);
    return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('./index.html')) ||
      new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) cache.put(req, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const fallback = await cache.match(req, { ignoreVary: true, ignoreSearch: true });
    return fallback || new Response('', { status: 504, statusText: 'Offline and not cached' });
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !LIB_HOSTS.includes(url.hostname)) return;

  if (sameOrigin) {
    const name = url.pathname.split('/').pop();
    if (ICON_SIZES[name]) { event.respondWith(serveIcon(name)); return; }
  }
  if (req.mode === 'navigate') {
    const scopePath = new URL(self.registration.scope).pathname;
    const p = url.pathname;
    if (p === scopePath || p === scopePath + 'index.html' || p + '/' === scopePath) event.respondWith(serveApp(req));
    else event.respondWith(serveOtherPage(req));
    return;
  }
  event.respondWith(cacheFirst(req));
});