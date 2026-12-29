/* Bản web dùng được khi mất mạng. Trang chính lấy bản mới trên mạng trước, không có mạng mới dùng bản đã lưu. */
const KHO = 'onthi-dtbs1-f391c46f', TEP = ["./", "manifest.webmanifest", "bieu-tuong-192.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(KHO).then(c => c.addAll(TEP)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('onthi-dtbs1-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const mang = fetch(e.request).then(r => { if (r.ok) { const b = r.clone(); caches.open(KHO).then(c => c.put('./', b)); } return r; });
    const cho = new Promise(r => setTimeout(r, 4000)).then(() => caches.match('./'));
    e.respondWith(Promise.race([mang, cho.then(r => r || mang)]).catch(() => caches.match('./')));
  } else e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
