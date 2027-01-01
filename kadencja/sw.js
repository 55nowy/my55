// Najpierw sieć (zawsze świeża wersja gry), pamięć tylko gdy nie ma internetu.
const CACHE = 'kadencja-v1';
const FILES = ['./', 'zaplanowane-gry.js', 'wersja.js'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = url.origin + url.pathname; // bez ?t=..., żeby nie mnożyć kopii
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return res;
  }).catch(async () => (await caches.match(key)) || Response.error()));
});
