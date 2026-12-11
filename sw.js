/* Bump VERSION on every change to the site. */
const VERSION = '9.0.0';
const CACHE = 'cvlc-' + VERSION;
const INBOX = 'share-inbox';
const FILES = ['./','./index.html','./manifest.json','./pwa-upgrade.js','./pwa-upgrade.css',
  './lib/pdf.min.js','./lib/pdf.worker.min.js','./lib/pdf-lib.min.js','./lib/zxing.min.js',
  './icons/icon-192.png','./icons/icon-512.png','./icons/favicon.ico','./icons/favicon-32.png','./icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('cvlc-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
async function share(req) {
  const files = (await req.formData()).getAll('pdf');
  await caches.delete(INBOX);
  const box = await caches.open(INBOX);
  for (let i = 0; i < files.length; i++)
    await box.put('./shared-' + i, new Response(files[i], {headers: {'X-Name': encodeURIComponent(files[i].name || 'shared.pdf')}}));
  return Response.redirect('./?shared=1', 303);
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return;
  if (e.request.method === 'POST') return e.respondWith(share(e.request));
  e.respondWith(caches.open(CACHE).then(async c =>
    (await c.match(e.request, {ignoreSearch: true})) || fetch(e.request)));
});
