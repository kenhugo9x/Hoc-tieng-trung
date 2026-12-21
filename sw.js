/* Service worker: chạy offline. Tăng VERSION khi cập nhật file để máy người dùng tải bản mới. */
const VERSION = 'hanyu-v2.2.1';
const RUNTIME = 'hanyu-runtime-v1';
const CORE = ['./', 'index.html', 'style.css', 'data.js', 'core.js', 'tone.js', 'asr.js', 'learn.js', 'tabs.js', 'guide.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/logo-96.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Trang chính: ưu tiên mạng, rơi về cache khi offline
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(VERSION).then(c => c.put('index.html', cp)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Mô hình nhận giọng (vosk/): chỉ lấy từ cache do app tự tải, không tự cập nhật ngầm
  if (url.origin === self.location.origin && /\/vosk\//.test(url.pathname)) { e.respondWith(caches.match(req).then(hit => hit || fetch(req))); return; }
  // File cùng nguồn + dữ liệu nét chữ từ jsDelivr: dùng cache ngay, cập nhật ngầm
  const sameOrigin = url.origin === self.location.origin;
  const hw = url.hostname === 'cdn.jsdelivr.net' && /hanzi-writer/.test(url.pathname);
  if (sameOrigin || hw) {
    e.respondWith(caches.match(req).then(hit => {
      const net = fetch(req).then(r => {
        if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(sameOrigin ? VERSION : RUNTIME).then(c => c.put(req, cp)); }
        return r;
      }).catch(() => hit);
      return hit || net;
    }));
  }
});
