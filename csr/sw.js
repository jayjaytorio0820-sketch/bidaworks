// Torocrest CSR service worker: keeps the app shell on the phone so it opens offline.
const CACHE = 'tc-csr-v9';
const SHELL = ['./', './index.html', './app.js?v=9', './supabase.min.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', '../favicon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Supabase and Gemini calls always go to the network
  const isPage = e.request.mode === 'navigate', key = isPage ? './index.html' : e.request;
  // Network first (always the newest version when online), phone copy when offline.
  e.respondWith(caches.open(CACHE).then((c) => fetch(e.request, { cache: 'no-store' })
    .then((r) => { if (r.ok) c.put(key, r.clone()); return r; })
    .catch(() => c.match(key, { ignoreSearch: isPage }).then((hit) => hit || Response.error()))));
});
