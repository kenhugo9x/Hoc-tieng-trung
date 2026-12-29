/* Service worker: chạy offline. Tăng VERSION khi cập nhật file để máy người dùng tải bản mới. */
const VERSION = 'hanyu-v3.13.0';
const RUNTIME = 'hanyu-runtime-v1';
const AUDIO = 'hanyu-audio-v1';   // MP3 bài nghe: giữ qua các lần cập nhật; đổi số này nếu thay file MP3 cũ
const CORE = ['./', 'index.html', 'style.css', 'data.js', 'newdata.js', 'hsk.js', 'hsk5.js', 'hsk6.js', 'hsk7.js', 'bantin.js', 'hsk-bs.js', 'core.js', 'sent-audio.js', 'voice.js', 'tone.js', 'asr.js', 'learn.js', 'speakq.js', 'hom.js', 'games.js', 'listen.js', 'skills.js', 'exam-hsk.js', 'exam-ielts.js', 'exam.js', 'level.js', 'profile.js', 'tabs.js', 'guide.js', 'config.js', 'lb.js', 'ielts-data.js', 'ielts-more.js', 'ielts.js', 'ielts-games.js', 'ielts-lex.js', 'ielts-words.js', 'ielts-play.js', 'ielts-dialogs.js', 'ielts-talk.js', 'hanzi/hanzi-writer.min.js', 'hanzi/4e00.json', 'hanzi/4e8c.json', 'hanzi/4e09.json', 'hanzi/5341.json', 'hanzi/4eba.json', 'hanzi/5927.json', 'hanzi/5c0f.json', 'hanzi/5c71.json', 'hanzi/6c34.json', 'hanzi/706b.json', 'hanzi/6728.json', 'hanzi/53e3.json', 'hanzi/65e5.json', 'hanzi/6708.json', 'hanzi/4e2d.json', 'hanzi/5de5.json', 'hanzi/5382.json', 'hanzi/7535.json', 'hanzi/95e8.json', 'hanzi/5973.json', 'hanzi/5b50.json', 'hanzi/597d.json', 'hanzi/4f11.json', 'hanzi/660e.json', 'hanzi/6797.json', 'hanzi/5bb6.json', 'hanzi/4e0a.json', 'hanzi/4e0b.json', 'hanzi/738b.json', 'hanzi/7530.json', 'hanzi/8f66.json', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'icons/logo-96.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== RUNTIME && k !== AUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (url.origin === self.location.origin && /\/audio\/.+\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(AUDIO).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.status === 200) c.put(req, r.clone()); return r; }))));
    return;
  }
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
