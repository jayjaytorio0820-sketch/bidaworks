// Torocrest CSR service worker: keeps the app shell on the phone so it opens offline.
const CACHE = 'tc-csr-v1';
const SHELL = ['./', './index.html', './app.js?v=1', './supabase.min.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', '../favicon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase and Gemini calls always go to the network
  const isPage = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(isPage ? './index.html' : e.request, { ignoreSearch: isPage });
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(isPage ? './index.html' : e.request, r.clone()); return r; }).catch(() => hit);
    return hit ? (e.waitUntil(net.catch(() => {})), hit) : net;
  }));
});
