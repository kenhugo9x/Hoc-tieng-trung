/* ===== GIỌNG ĐỌC MP3 CHO CÂU MẪU: câu có file trong audio/s/ thì phát MP3, còn lại dùng giọng của máy như cũ ===== */
(function () {
  'use strict';
  /* Tên file = mã tính từ chính nội dung câu. Sửa câu thì mã đổi theo, app tự quay về giọng máy nên không bao giờ đọc nhầm câu. */
  const code = t => { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193); return ('0000000' + (h >>> 0).toString(16)).slice(-8); };
  const HAS = new Set((window.SENT_AUDIO || '').split(' ').filter(Boolean));
  const src = t => { const c = code(t); return HAS.has(c) ? `audio/s/${c}.mp3` : ''; };
  const device = H.speak, au = new Audio(), ready = new Map(), busy = new Map();
  let token = 0;
  const load = s => {
    if (ready.has(s)) return Promise.resolve(ready.get(s));
    if (!busy.has(s)) busy.set(s, fetch(s).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { const u = URL.createObjectURL(b); ready.set(s, u); return u; }).catch(() => '').then(u => (busy.delete(s), u)));
    return busy.get(s);
  };
  H.stopVoice = () => { token++; au.pause(); };
  H.speak = (t, rate, clear) => {
    H.stopVoice();
    const s = src(t);
    if (!s) return device(t, rate, clear);
    try { speechSynthesis.cancel(); } catch (e) { }
    const k = token; let used = false;
    const back = () => { if (k === token && !used) { used = true; au.pause(); device(t, rate, clear); } };   // mạng chậm, mất mạng hoặc không phát được: dùng giọng máy
    const late = setTimeout(back, 1800);
    load(s).then(u => {
      clearTimeout(late);
      if (k !== token || used) return;
      if (!u) return back();
      au.src = u; au.playbackRate = au.defaultPlaybackRate = Math.min(1.5, Math.max(0.5, (rate || H.S.set.rate) / 0.9)); au.preservesPitch = au.webkitPreservesPitch = true;   // 0.9 là tốc độ mặc định trong Cá nhân
      au.onerror = back;
      const p = au.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') back(); });
    });
  };
  H.preVoice = list => list.forEach(t => { const s = src(t); if (s) load(s); });
  /* Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm: mở khóa ở lần chạm đầu */
  document.addEventListener('click', () => {
    if (!au.paused || au.src) return;
    au.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; const p = au.play(); if (p) p.catch(() => { });
  }, { once: true, capture: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) H.stopVoice(); });
  H._voice = { code, src, au, ready, HAS };
})();
