/* ===== LÕI ỨNG DỤNG: trạng thái, tiện ích, âm thanh, pinyin, điều hướng ===== */
(function () {
  'use strict';
  const H = window.H = { views: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').toLowerCase();
  const dayStr = (off = 0) => { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  Object.assign(H, { $, $$, esc, rnd, shuffle, norm, dayStr });

  /* ---------- Dữ liệu dẫn xuất ---------- */
  H.WORDS = []; H.SENTS = [];
  UNITS.forEach(u => {
    u.words.forEach(w => { w.u = u.id; H.WORDS.push(w); });
    u.sents.forEach(s => { s.u = u.id; H.SENTS.push(s); });
  });
  H.WMAP = new Map(H.WORDS.map(w => [w.zh, w]));
  H.UMAP = new Map(UNITS.map(u => [u.id, u]));
  H.pyOf = t => (H.WMAP.get(t) || {}).py || EXTRA_PY[t] || '';

  /* ---------- Trạng thái (localStorage) ---------- */
  const KEY = 'hanyu_hybrid_v2';
  const DEF = () => ({
    xp: 0, dailyXp: 0, day: '', goal: 50, streak: 0, best: 0, last: '', hearts: 5, heartTs: 0, gems: 50,
    done: {}, srs: {}, hard: [], days: [], lessons: 0, ok: 0, bad: 0, welcomed: false, tourDone: false, acct: null, terms: null, lb: { on: false, id: '', cache: null, at: 0, del: '' }, acctAsked: false,
    levelBand: '', recommendedBand: '', unlockedMilestones: [], placementScore: 0, placementVersion: 0, needsPlacementTest: false, placementResetAt: 0, onboardingCompleted: false, updatedAt: 0,
    role: 'user', deletedAt: null, deletedReason: null, avatarType: null, avatarValue: '', avatarUpdatedAt: 0, displayNameUpdatedAt: 0,
    set: { py: true, tone: true, sfx: true, dark: false, rate: 0.9, rec: true, asr: false, asrIn: false }
  });
  function load() {
    const d = DEF();
    try {
      const j = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (j && typeof j === 'object') { Object.assign(d, j); d.set = Object.assign(DEF().set, j.set || {}); }
    } catch (e) { }
    return d;
  }
  const S = H.S = load();
  if (S.acct && !S.terms) S.terms = { ok: true, at: Date.now(), legacy: 1 };   // tài khoản có từ trước: coi như đã đồng ý
  H.full = () => !!(S.acct && S.terms && S.terms.ok);   // học đầy đủ khi đã tạo tài khoản và đồng ý điều khoản
  H.TRIAL = 2;                                           // số bài được học thử khi chưa có tài khoản
  /* Sao lưu thêm vào IndexedDB + xin lưu trữ bền: nếu trình duyệt lỡ xoá localStorage thì tự khôi phục (không phải tạo tên/xem hướng dẫn lại) */
  const idb = (m, v) => new Promise(res => { try { const r = indexedDB.open('hanyu_bk', 1); r.onupgradeneeded = () => r.result.createObjectStore('s'); r.onerror = () => res(null); r.onsuccess = () => { try { const st = r.result.transaction('s', m === 'get' ? 'readonly' : 'readwrite').objectStore('s'); const q = m === 'get' ? st.get('S') : st.put(v, 'S'); q.onsuccess = () => res(q.result); q.onerror = () => res(null); } catch (e) { res(null); } }; } catch (e) { res(null); } });
  let bkT = null;
  H.save = () => { let js = ''; try { js = JSON.stringify(S); localStorage.setItem(KEY, js); } catch (e) { } clearTimeout(bkT); bkT = setTimeout(() => { if (js) idb('put', js); }, 1500); H.syncTop(); };
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  try {
    if (!localStorage.getItem(KEY)) idb('get').then(v => { if (v && !sessionStorage.getItem('hanyu_rst')) { sessionStorage.setItem('hanyu_rst', '1'); localStorage.setItem(KEY, v); location.reload(); } });
    else idb('put', localStorage.getItem(KEY));
  } catch (e) { }
  H.replaceState = obj => { Object.keys(S).forEach(k => delete S[k]); Object.assign(S, DEF(), obj || {}); S.set = Object.assign(DEF().set, (obj && obj.set) || {}); H.save(); };

  function rollDay() {
    const t = dayStr();
    if (S.day !== t) { S.day = t; S.dailyXp = 0; }
    if (S.last && S.last !== t && S.last !== dayStr(-1) && S.streak > 0) S.streak = 0;
    const wk = dayStr(-((new Date().getDay() + 6) % 7));
    if (!S.wk || S.wk.k !== wk) S.wk = { k: wk, xp: 0 };
  }
  function markActive() {
    const t = dayStr();
    if (S.last !== t) { S.streak = (S.last === dayStr(-1)) ? S.streak + 1 : 1; S.best = Math.max(S.best, S.streak); S.last = t; }
    if (!S.days.includes(t)) { S.days.push(t); S.days = S.days.slice(-90); }
  }
  H.addXp = n => {
    rollDay();
    const before = S.dailyXp;
    S.xp += n; S.dailyXp += n; S.wk.xp += n; markActive();
    if (before < S.goal && S.dailyXp >= S.goal) { S.gems += 10; H.toast('🎯 Đạt mục tiêu hôm nay! +10 💎'); }
    H.save();
  };

  /* ---------- Tim (hồi 1 tim / 10 phút) ---------- */
  const HEART_MS = 10 * 60 * 1000;
  H.tickHearts = () => {
    if (S.hearts >= 5) { S.heartTs = 0; return; }
    if (!S.heartTs) S.heartTs = Date.now();
    const n = Math.floor((Date.now() - S.heartTs) / HEART_MS);
    if (n > 0) { S.hearts = Math.min(5, S.hearts + n); S.heartTs = S.hearts >= 5 ? 0 : S.heartTs + n * HEART_MS; }
  };
  H.loseHeart = () => { H.tickHearts(); S.hearts = Math.max(0, S.hearts - 1); if (!S.heartTs) S.heartTs = Date.now(); H.save(); };
  H.heartEta = () => { H.tickHearts(); if (S.hearts >= 5) return 0; return Math.max(1, Math.ceil((HEART_MS - (Date.now() - S.heartTs)) / 60000)); };

  /* ---------- SRS (Leitner) ---------- */
  const DAYS = [0, 1, 2, 4, 8, 16, 32, 60];
  H.srsAdd = zh => { if (!S.srs[zh]) S.srs[zh] = { b: 0, due: Date.now(), n: 0 }; };
  H.srsGrade = (zh, g) => { // g: 0 quên, 1 khó, 2 nhớ, 3 dễ
    const c = S.srs[zh] || (S.srs[zh] = { b: 0, due: Date.now(), n: 0 });
    c.n++;
    if (g === 0) { c.b = 0; c.due = Date.now() + 5 * 60000; }
    else if (g === 1) { c.due = Date.now() + Math.max(0.5, DAYS[c.b] * 0.5) * 86400000; }
    else { c.b = Math.min(DAYS.length - 1, c.b + (g === 2 ? 1 : 2)); c.due = Date.now() + DAYS[c.b] * 86400000; }
  };
  H.learned = () => H.WORDS.filter(w => S.srs[w.zh]);
  H.due = () => H.learned().filter(w => S.srs[w.zh].due <= Date.now()).sort((a, b) => S.srs[a.zh].due - S.srs[b.zh].due);

  /* ---------- Pinyin màu thanh điệu ---------- */
  const V = 'aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
  const SYL = new RegExp('(?:[zcs]h|[bpmfdtnlgkhjqxrzcsyw])?[' + V + ']+(?:ng|n|r)?(?![' + V + '])', 'gi');
  const TN = { 1: /[āēīōūǖ]/, 2: /[áéíóúǘ]/, 3: /[ǎěǐǒǔǚ]/, 4: /[àèìòùǜ]/ };
  const toneOf = s => { for (const t of [1, 2, 3, 4]) if (TN[t].test(s)) return t; return 0; };
  H.toneOf = toneOf;
  H.syls = p => (p || '').match(SYL) || [];
  H.pyH = py => {
    if (!py) return '';
    if (!S.set.tone) return esc(py);
    return esc(py).replace(SYL, m => '<span class="t' + toneOf(m) + '">' + m + '</span>');
  };
  H.py = py => (S.set.py || FRESH_PY.has(py)) ? H.pyH(py) : '';   // từ mới: ép hiện pinyin vài ngày đầu

  /* ---------- Âm thanh ---------- */
  let AC = null;
  H.sfx = kind => {
    if (!S.set.sfx) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      const now = AC.currentTime;
      const seq = kind === 'ok' ? [[523, 0], [659, .09]] : kind === 'err' ? [[220, 0], [165, .12]] : kind === 'win' ? [[523, 0], [659, .1], [784, .2], [1047, .3]] : [[640, 0]];
      seq.forEach(([f, t]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = kind === 'err' ? 'sawtooth' : 'sine'; o.frequency.value = f;
        o.connect(g); g.connect(AC.destination);
        g.gain.setValueAtTime(0.001, now + t);
        g.gain.exponentialRampToValueAtTime(kind === 'err' ? 0.07 : 0.12, now + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + t + 0.24);
        o.start(now + t); o.stop(now + t + 0.26);
      });
    } catch (e) { }
  };
  H.buzz = () => { try { navigator.vibrate && navigator.vibrate(60); } catch (e) { } };

  let voice = null, warned = false;
  const FEM = /ting.?ting|mei.?jia|xiao.?xiao|xiao.?yi|xiao.?hei|xiao.?ni|hui.?hui|yao.?yao|li.?li|yu.?shu|lili|sin.?ji|female|nữ|女|google.*(普通话|mandarin|中文)|普通话/i;
  const MAL = /kang.?kang|yun.?xi|yun.?yang|yun.?jian|yun.?hao|danny|male(?!.*female)|男/i;
  const loadVoices = () => { try {
    const vs = speechSynthesis.getVoices().filter(v => /^zh/i.test(v.lang) && !/^zh[-_](HK|TW)/i.test(v.lang) || /^zh[-_](CN|Hans)/i.test(v.lang));
    const sc = v => (/^zh[-_]CN/i.test(v.lang) ? 4 : 0) + (FEM.test(v.name) ? 8 : 0) - (MAL.test(v.name) ? 10 : 0) + (v.localService ? 1 : 0);
    voice = vs.slice().sort((a, b) => sc(b) - sc(a))[0] || null;
    voice && (voice._fem = FEM.test(voice.name) && !MAL.test(voice.name));
  } catch (e) { } };
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  let spTimer = null;
  H.speak = (t, rate, clear) => {
    if (!('speechSynthesis' in window)) { H.toast('Thiết bị chưa hỗ trợ đọc giọng nói.'); return; }
    try {
      clearTimeout(spTimer);
      speechSynthesis.cancel();
      // Chrome Android hay bỏ mất lệnh speak() gọi ngay sau cancel(): chờ một nhịp ngắn
      spTimer = setTimeout(() => {
        try {
          if (!voice) loadVoices();
          const u = new SpeechSynthesisUtterance(t);
          u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = rate || S.set.rate; u.volume = 1;
          // Phần luyện âm: ưu tiên giọng nữ, nâng cao độ nhẹ nếu máy chỉ có giọng chưa rõ giới tính
          u.pitch = (clear && !(voice && voice._fem)) ? 1.2 : 1;
          window.__utt = u; // giữ tham chiếu để không bị dọn rác giữa chừng
          speechSynthesis.resume();
          speechSynthesis.speak(u);
          if (!voice && !warned && speechSynthesis.getVoices().length) { warned = true; H.toast('⚠️ Máy chưa có giọng tiếng Trung. Hãy cài “Chinese (Mandarin)” trong cài đặt Text-to-speech.'); }
        } catch (e) { }
      }, 120);
    } catch (e) { }
  };

  /* ---------- Toast & modal ---------- */
  let tt = null;
  H.toast = msg => { const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden'); clearTimeout(tt); tt = setTimeout(() => el.classList.add('hidden'), 2600); };
  H.modal = (html) => { const m = $('#modal'); m.innerHTML = '<div class="modal-card">' + html + '</div>'; m.classList.remove('hidden'); };
  H.closeModal = () => { $('#modal').classList.add('hidden'); $('#modal').innerHTML = ''; };
  H.showOv = html => { const o = $('#ov'); o.innerHTML = html; o.classList.remove('hidden'); };
  H.hideOv = () => { const o = $('#ov'); o.classList.add('hidden'); o.innerHTML = ''; };
  H.ovOpen = () => !$('#ov').classList.contains('hidden');

  /* ---------- Actions (ủy quyền sự kiện click) ---------- */
  H.A = {};
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const f = H.A[el.dataset.act];
    if (f) f(el, e);
  });
  Object.assign(H.A, {
    say: el => H.speak(el.dataset.t, el.dataset.r ? parseFloat(el.dataset.r) : undefined, !!el.dataset.c),
    closeModal: () => H.closeModal(),
    togglePy: () => { S.set.py = !S.set.py; H.save(); H.rerender(); H.toast(S.set.py ? '👁️ Đã hiện Pinyin' : '🙈 Đã ẩn Pinyin – luyện đọc chữ Hán thật!'); },
    toggleDark: () => { S.set.dark = !S.set.dark; H.save(); },
    go: el => H.go(el.dataset.tab)
  });

  /* ---------- Header ---------- */
  H.syncTop = () => {
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    H.tickHearts(); rollDay();
    set('hStreak', S.streak); set('hHearts', S.hearts); set('hGems', S.gems); set('hXp', S.xp);
    document.body.classList.toggle('dark', !!S.set.dark);
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = S.set.dark ? '#1E293B' : '#FFFFFF';   // trùng màu header để không còn viền lệch màu ở mép trên
    set('hDark', S.set.dark ? '☀️' : '🌙');
    $$('.pybtn').forEach(b => b.textContent = 'Py: ' + (S.set.py ? 'BẬT' : 'TẮT'));
    const due = H.due().length, bd = $('#navDue');
    if (bd) { bd.textContent = due > 99 ? '99+' : due; bd.classList.toggle('hidden', !due); }
    const lh = document.getElementById('lh'); if (lh) lh.textContent = S.hearts;
  };

  /* ---------- Điều hướng ---------- */
  H.tab = 'learn';
  H.go = (t, keepScroll) => {
    H.tab = t;
    $$('#main > section').forEach(s => s.classList.toggle('hidden', s.id !== 'tab-' + t));
    $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === t));
    if (H.views[t]) H.views[t]();
    if (!keepScroll) $('#main').scrollTop = 0;
  };
  H.rerender = () => {
    if (H.views[H.tab]) H.views[H.tab]();
    if (H.refreshOv) H.refreshOv();
    H.syncTop();
  };

  /* ---------- PWA: service worker & cài đặt ---------- */
  /* ---- Bộ lọc tên: chặn từ thô tục (Việt / Anh / Trung), link, số điện thoại ---- */
  H.badName = function (raw) {
    const s0 = String(raw || '').normalize('NFKC');
    const zh = ['操你','肏','草泥马','艹你','妈的','他妈','你妈','妈逼','傻逼','傻比','煞笔','沙比','逼','屌','鸡巴','鸡8','婊','贱人','贱货','滚蛋','去死','狗屎','王八','混蛋','日你','做爱','强奸','色情','白痴','脑残','弱智','畜生','杂种','狗东西','奸','淫','嫖','娘炮','死全家','习包子'];
    if (zh.some(w => s0.includes(w))) return true;
    if (/https?:|www\.|\.(com|net|org|vn|cn|xyz|info|me)\b|@|t\.me|zalo|facebook|tiktok/i.test(s0) || /\d[\d\s.\-]{7,}\d/.test(s0)) return true;
    let t = s0.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    t = t.replace(/[0]/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[4@]/g, 'a').replace(/[5$]/g, 's').replace(/7/g, 't').replace(/8/g, 'b').replace(/9/g, 'g').replace(/ph(?=uck)/g, 'f');
    const toks = t.split(/[^a-z]+/).filter(Boolean).map(w => w.replace(/(.)\1+/g, '$1'));
    const sq = t.replace(/[^a-z]/g, '').replace(/(.)\1+/g, '$1');
    const tokBad = ['dit','deo','lon','cac','buoi','dm','dmm','dcm','dcmm','dkm','vcl','vcc','clm','cmm','cml','dml','vl','cl','dmcs','sex','ass','cum','tit','tits','anal','dick','cock','fag','rape','nazi','wtf','stfu','cnm','nmsl','tmd','nmd','wdnmd','sb','nima','jiba','shabi','cho','dm','du','lol','porn'].filter(w => !['cho','du','lol','vl','cl','sb'].includes(w));
    tokBad.push('vlon','vlol');
    if (toks.some(w => tokBad.includes(w))) return true;
    for (let i = 0; i + 1 < toks.length; i++) if ((toks[i] === 'du' || toks[i] === 'dit') && ['ma', 'me', 'may', 'con', 'bo'].includes(toks[i + 1])) return true;
    const sub = ['ditme','ditmay','ditcon','dumay','dume','conditme','memay','conmemay','lonmay','cailon','vailon','concac','cailol','concho','thangcho','occho','sucvat','khonnan','thangngu','connguoi','condiem','conchode','dcmm','dkm','fuck','fuk','fck','shit','bitch','cunt','pussy','whore','slut','nigger','nigga','asshole','bastard','hitler','porn','penis','vagina','dickhead','motherfuck','caonima','shabi','tamade','nimabi','cnm','nmsl','wdnmd','xxx','nigg','retard','kill'];
    const subBad = sub.filter(w => !['connguoi','kill'].includes(w));
    return subBad.some(w => sq.includes(w));
  };
  /* ---- Co giãn theo từng máy: tránh bị thanh trạng thái / thanh điều hướng che ---- */
  H.insets = (t, b, pwa, android, full) => {   // t,b: inset hệ thống báo về; full: cửa sổ cao bằng cả màn hình (app vẽ dưới thanh hệ thống)
    let ft = 0, fb = 0;
    if (pwa && android && full) { if (t < 1) ft = 34; if (b < 1) fb = 42; }   // máy che mà không báo inset: dự phòng theo cỡ thanh thường gặp
    return { t: Math.max(t, ft), b: Math.max(b, fb) };
  };
  const fit = () => {
    try {
      const p = document.createElement('div');
      p.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)';
      document.body.appendChild(p); const cs = getComputedStyle(p), t = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0; p.remove();
      const pwa = matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
      const full = Math.abs((screen.height || 0) - window.innerHeight) <= 2;
      const r = H.insets(t, b, pwa, /Android/i.test(navigator.userAgent), full), st = document.documentElement.style;
      st.setProperty('--sat', r.t + 'px'); st.setProperty('--sab', r.b + 'px');
    } catch (e) { }
  };
  window.addEventListener('resize', fit); window.addEventListener('orientationchange', () => setTimeout(fit, 300));
  if (document.body) fit(); else document.addEventListener('DOMContentLoaded', fit);
  setTimeout(fit, 600);
  H.VER = 'v3.15.0';
  H.upd = { ready: false, shown: false, reg: null };
  H.markUpdate = () => {
    if (H.upd.ready) return;
    H.upd.ready = true;
    const d = $('#navUpd'); if (d) d.classList.remove('hidden');
    if (H.tab === 'me' && H.views.me) H.views.me();
    const tryShow = () => {
      if (H.upd.shown) return;
      if (H.ovOpen() || !$('#modal').classList.contains('hidden')) return setTimeout(tryShow, 4000); // đang học → đợi
      H.upd.shown = true;
      H.modal('<h3>🔄 Có bản cập nhật mới</h3><p class="muted">Đã có phiên bản mới của app. Cập nhật ngay để dùng tính năng và sửa lỗi mới nhất. Tiến độ học của bạn được giữ nguyên.</p>' +
        '<button class="btn btn-primary btn-full" data-act="doUpdate">CẬP NHẬT NGAY</button>' +
        '<button class="btn btn-outline btn-full" data-act="closeModal" style="margin-top:8px">ĐỂ SAU</button>' +
        '<p class="muted small center" style="margin-top:8px">Cập nhật sau: vào tab <b>Cá nhân</b> → <b>Cập nhật phiên bản</b>.</p>');
    };
    tryShow();
  };
  H.A.doUpdate = () => { H.save(); location.reload(); };
  H.A.chkUpd = () => {
    if (H.upd.ready) return H.A.doUpdate();
    if (!H.upd.reg) return H.toast('Chưa kiểm tra được (cần mở app qua https).');
    H.toast('🔍 Đang kiểm tra...');
    H.upd.reg.update().catch(() => { });
    setTimeout(() => { if (!H.upd.ready) H.toast('✅ Bạn đang dùng bản mới nhất (' + H.VER + ')'); }, 3500);
  };
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    const hadCtl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtl) H.markUpdate(); });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then(reg => {
        H.upd.reg = reg;
        if (reg.waiting && navigator.serviceWorker.controller) H.markUpdate();
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (nw) nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) H.markUpdate(); });
        });
        reg.update().catch(() => { }); setInterval(() => reg.update().catch(() => { }), 120000);
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => { }); });
      }).catch(() => { });
    });
  }
  H.deferred = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); H.deferred = e; if (H.tab === 'me') H.views.me(); });
  window.addEventListener('appinstalled', () => { H.deferred = null; H.toast('✅ Đã cài app!'); });
  H.isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  H.install = async () => {
    if (H.isStandalone()) return H.toast('Bạn đang dùng bản đã cài rồi 👍');
    if (H.deferred) { H.deferred.prompt(); try { await H.deferred.userChoice; } catch (e) { } H.deferred = null; H.views.me(); return; }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    H.modal('<h3>📲 Cài app ra màn hình chính</h3><p class="muted">' + (ios
      ? 'Trên iPhone/iPad: mở bằng <b>Safari</b> → bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) → chọn <b>“Thêm vào Màn hình chính”</b>.'
      : 'Trên Android/Chrome: bấm menu <b>⋮</b> → <b>“Cài đặt ứng dụng”</b> hoặc <b>“Thêm vào màn hình chính”</b>.<br>Lưu ý: app phải được mở qua địa chỉ <b>https://</b> (hoặc localhost) thì mới cài được.') +
      '</p><button class="btn btn-primary btn-full" data-act="closeModal">ĐÃ HIỂU</button>');
  };
})();
