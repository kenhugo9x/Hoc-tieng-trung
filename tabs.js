/* ===== TAB: Từ vựng, Chữ Hán (Pinyin + Tập viết), Cá nhân + khởi động ===== */
(function () {
  'use strict';
  const { $, $$, esc, rnd, shuffle, norm, S } = H;

  /* ---------- TỪ VỰNG ---------- */
  let vFilter = 'all', vQuery = '';
  H.views.vocab = function () {
    const sec = $('#tab-vocab');
    if (!$('#vlist', sec)) {
      sec.innerHTML = `<div class="row-between"><h2 class="h2">📚 Kho từ vựng <small id="vcount"></small></h2><button class="chip pybtn" data-act="togglePy"></button></div>
        <input id="vsearch" class="search" type="search" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt..." autocomplete="off">
        <div class="chip-row" id="vchips"></div><div class="vocab-list" id="vlist"></div>`;
      $('#vsearch').addEventListener('input', e => { vQuery = e.target.value; drawVocab(); });
    }
    H.syncTop(); drawVocab();
  };
  function drawVocab() {
    const chips = [['all', 'Tất cả'], ['hard', `⭐ Từ khó (${S.hard.length})`], ['learned', `✅ Đã học (${H.learned().length})`]].concat(UNITS.map((u, i) => [u.id, `${u.ico} ${u.title}`]));
    $('#vchips').innerHTML = chips.map(([k, l]) => `<button class="chip ${vFilter === k ? 'active' : ''}" data-act="vfilter" data-k="${k}">${esc(l)}</button>`).join('');
    const q = norm(vQuery.trim());
    const list = H.WORDS.filter(w => {
      if (vFilter === 'hard' && !S.hard.includes(w.zh)) return false;
      if (vFilter === 'learned' && !S.srs[w.zh]) return false;
      if (!['all', 'hard', 'learned'].includes(vFilter) && w.u !== vFilter) return false;
      return !q || w.zh.includes(vQuery.trim()) || norm(w.py).includes(q) || norm(w.vi).includes(q);
    });
    $('#vcount').textContent = `(${list.length}/${H.WORDS.length})`;
    $('#vlist').innerHTML = list.length ? list.map(w => {
      const hard = S.hard.includes(w.zh), lr = S.srs[w.zh];
      return `<div class="vocab-card" data-act="vdetail" data-z="${esc(w.zh)}" role="button" tabindex="0"><div class="vocab-left"><div class="vocab-icon">${w.ico}</div><div style="min-width:0">
        <div><span class="vocab-zh font-zh">${esc(w.zh)}</span> <span class="vocab-py">${H.py(w.py)}</span></div><div class="vocab-vi">${esc(w.vi)}${lr ? ' <i class="dot" title="Đã học"></i>' : ''}</div></div></div>
        <div class="vocab-actions"><button class="btn btn-out btn-sm" data-act="hard" data-z="${esc(w.zh)}" aria-label="Đánh dấu từ khó">${hard ? '⭐' : '☆'}</button><button class="btn btn-out btn-sm" data-act="say" data-t="${esc(w.zh)}" aria-label="Nghe">🔊</button></div></div>`;
    }).join('') : '<div class="empty">Không có từ nào phù hợp. Bấm ☆ để đánh dấu từ khó nhé!</div>';
  }
  Object.assign(H.A, {
    vfilter: el => { vFilter = el.dataset.k; drawVocab(); },
    hard: el => { const z = el.dataset.z, i = S.hard.indexOf(z); if (i >= 0) S.hard.splice(i, 1); else S.hard.push(z); H.save(); if (H.tab === 'vocab') drawVocab(); else H.rerender(); },
    vdetail: el => {
      const w = H.WMAP.get(el.dataset.z); if (!w) return;
      const ex = H.SENTS.filter(s => s.t.includes(w.zh) || s.zh.includes(w.zh)).slice(0, 3);
      H.modal(`<div class="detail"><div class="intro-ico">${w.ico}</div><div class="zh font-zh xl">${esc(w.zh)}</div><div class="py">${H.pyH(w.py)}</div><div class="vi">${esc(w.vi)}</div>
        <div class="row"><button class="btn btn-secondary" data-act="say" data-t="${esc(w.zh)}">🔊 Nghe</button><button class="btn btn-out" data-act="say" data-t="${esc(w.zh)}" data-r="0.55">🐢 Chậm</button><button class="btn btn-out" data-act="mic" data-t="${esc(w.zh)}">🎤 Đọc thử</button></div>
        <div id="micOut" class="muted"></div>
        ${ex.length ? '<h4>Ví dụ</h4>' + ex.map(s => `<div class="ex"><span class="font-zh">${esc(s.zh)}</span> <button class="mini" data-act="say" data-t="${esc(s.zh)}">🔊</button><br>${H.pyH(s.py)}<br><i>${esc(s.vi)}</i></div>`).join('') : ''}
        <button class="btn btn-primary btn-full" style="margin-top:12px" data-act="closeModal">ĐÓNG</button></div>`);
    }
  });

  /* ---------- CHỮ HÁN: PINYIN + TẬP VIẾT ---------- */
  let hSub = 'pinyin', pyGroup = 'i', pySel = 0, wIdx = 0, wMode = 'draw', hwObj = null;
  H.views.hanzi = function () {
    $('#tab-hanzi').innerHTML = `<h2 class="h2">🈶 Chữ Hán</h2>
      <div class="chip-row"><button class="chip ${hSub === 'pinyin' ? 'active' : ''}" data-act="hsub" data-k="pinyin">🗣️ Bảng Pinyin</button><button class="chip ${hSub === 'write' ? 'active' : ''}" data-act="hsub" data-k="write">✍️ Tập viết</button></div>
      <div id="hbody"></div>`;
    hSub === 'pinyin' ? drawPinyin() : drawWrite();
  };
  H.A.hsub = el => { hSub = el.dataset.k; H.views.hanzi(); };

  const PY = () => pyGroup === 'i' ? INITIALS : pyGroup === 'f' ? FINALS : TONES;
  function drawPinyin() {
    const list = PY(), it = list[Math.min(pySel, list.length - 1)];
    $('#hbody').innerHTML = `<div class="chip-row"><button class="chip ${pyGroup === 'i' ? 'active' : ''}" data-act="pygroup" data-k="i">Thanh mẫu (${INITIALS.length})</button><button class="chip ${pyGroup === 'f' ? 'active' : ''}" data-act="pygroup" data-k="f">Vận mẫu (${FINALS.length})</button><button class="chip ${pyGroup === 't' ? 'active' : ''}" data-act="pygroup" data-k="t">Thanh điệu</button></div>
      <div class="py-detail"><div><div class="py-big">${esc(it[0])}</div><div class="py-ex"><span class="font-zh">${esc(it[1])}</span> · ${H.pyH(it[2])}</div></div>
        <div class="py-desc">${esc(it[3])}</div><button class="btn btn-secondary btn-sm" data-act="say" data-t="${esc(it[1])}" data-r="0.7" aria-label="Nghe">🔊</button></div>
      <div class="pinyin-grid">${list.map((x, i) => `<button class="pinyin-card ${i === pySel ? 'active' : ''}" data-act="pysel" data-i="${i}"><div class="pinyin-sym ${pyGroup === 't' ? 't' + (i + 1 > 4 ? 0 : i + 1) : ''}">${esc(x[0])}</div><div class="pinyin-tip font-zh">${esc(x[1])}</div></button>`).join('')}</div>
      <button class="list-btn" data-act="toneGame"><span class="lb-ico">🎵</span><div><b>Luyện nghe thanh điệu</b><small>Nghe 1 âm, chọn đúng thanh 1-2-3-4</small></div></button>
      <p class="muted small">💡 Giọng đọc dùng công cụ đọc của thiết bị. Nếu không nghe được tiếng Trung, hãy cài giọng “Chinese (Mandarin)” trong cài đặt Text-to-speech.</p>`;
  }
  Object.assign(H.A, {
    pygroup: el => { pyGroup = el.dataset.k; pySel = 0; drawPinyin(); },
    pysel: el => { pySel = +el.dataset.i; drawPinyin(); H.speak(PY()[pySel][1], 0.7); }
  });

  /* Tập viết */
  const loadHW = () => new Promise((res, rej) => {
    if (window.HanziWriter) return res();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
    s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
  function drawWrite() {
    const c = CHARS[wIdx];
    $('#hbody').innerHTML = `<div class="chip-row">${CHARS.map((x, i) => `<button class="chip font-zh ${i === wIdx ? 'active' : ''}" data-act="wchar" data-i="${i}">${x[0]}</button>`).join('')}</div>
      <div class="w-info"><div class="font-zh w-big">${c[0]}</div><div><div class="w-py">${H.pyH(c[1])} • <b>${esc(c[2])}</b></div><div class="muted">${esc(c[3])} • ${c[4]} nét</div></div></div>
      <div class="chip-row"><button class="chip ${wMode === 'draw' ? 'active' : ''}" data-act="wmode" data-k="draw">✏️ Chép tay</button><button class="chip ${wMode === 'stroke' ? 'active' : ''}" data-act="wmode" data-k="stroke">✨ Thứ tự nét</button></div>
      <div class="canvas-wrap" id="cw"></div>
      <div class="w-btns" id="wbtns"></div>
      <div class="hint">💡 <b>Chiết tự:</b> ${esc(c[5])}</div>`;
    hwObj = null;
    if (wMode === 'draw') mountCanvas(c); else mountStroke(c);
  }
  Object.assign(H.A, {
    wchar: el => { wIdx = +el.dataset.i; drawWrite(); H.speak(CHARS[wIdx][0], 0.8); },
    wmode: el => { wMode = el.dataset.k; drawWrite(); }
  });
  function mountCanvas(c) {
    const cw = $('#cw');
    cw.innerHTML = `<div class="grid-lines"></div><div class="guide font-zh" id="guide">${c[0]}</div><canvas id="pad"></canvas>`;
    const cv = $('#pad'), size = cw.clientWidth || 300, dpr = window.devicePixelRatio || 1;
    cv.width = size * dpr; cv.height = size * dpr; cv.style.width = size + 'px'; cv.style.height = size + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    ctx.lineWidth = Math.max(8, size / 28); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    let draw = false, last = null;
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const ink = () => document.body.classList.contains('dark') ? '#F8FAFC' : '#1E293B';
    cv.onpointerdown = e => { draw = true; last = pos(e); cv.setPointerCapture(e.pointerId); ctx.strokeStyle = ink(); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + 0.1, last.y + 0.1); ctx.stroke(); e.preventDefault(); };
    cv.onpointermove = e => { if (!draw) return; const p = pos(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; e.preventDefault(); };
    cv.onpointerup = cv.onpointercancel = () => { draw = false; };
    $('#wbtns').innerHTML = `<button class="btn btn-outline" data-act="say" data-t="${c[0]}" data-r="0.8">🔊 Phát âm</button><button class="btn btn-outline" data-act="wguide">👁️ Chữ mẫu</button><button class="btn btn-outline" data-act="wclear">🔄 Viết lại</button>`;
    H._clear = () => ctx.clearRect(0, 0, size, size);
  }
  H.A.wclear = () => H._clear && H._clear();
  H.A.wguide = () => { const g = $('#guide'); if (g) g.classList.toggle('off'); };
  async function mountStroke(c) {
    const cw = $('#cw');
    cw.innerHTML = `<div class="grid-lines"></div><div id="hw" class="hw"></div><div id="hwmsg" class="hw-msg">Đang tải dữ liệu thứ tự nét…</div>`;
    $('#wbtns').innerHTML = '';
    try {
      await loadHW();
      if (wMode !== 'stroke' || CHARS[wIdx] !== c) return;
      const size = cw.clientWidth || 300;
      hwObj = HanziWriter.create('hw', c[0], { width: size - 6, height: size - 6, padding: 14, showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 250, strokeColor: document.body.classList.contains('dark') ? '#F8FAFC' : '#1E293B', outlineColor: '#CBD5E1', radicalColor: '#1FA99A', onLoadCharDataError: () => { const m = $('#hwmsg'); if (m) m.textContent = '⚠️ Chưa tải được dữ liệu nét. Hãy bật mạng 1 lần cho chữ này (sau đó dùng offline).'; } , onLoadCharDataSuccess: () => { const m = $('#hwmsg'); if (m) m.remove(); } });
      $('#wbtns').innerHTML = `<button class="btn btn-secondary" data-act="hwplay">▶ Xem nét</button><button class="btn btn-primary" data-act="hwquiz">✍️ Tập theo nét</button><button class="btn btn-outline" data-act="say" data-t="${c[0]}" data-r="0.8">🔊</button>`;
      hwObj.animateCharacter();
    } catch (e) {
      const m = $('#hwmsg'); if (m) m.textContent = '⚠️ Cần kết nối mạng lần đầu để tải hoạt ảnh nét chữ. Bạn vẫn có thể dùng chế độ ✏️ Chép tay offline.';
    }
  }
  H.A.hwplay = () => { if (hwObj) { hwObj.cancelQuiz(); hwObj.showCharacter(); hwObj.animateCharacter(); } };
  H.A.hwquiz = () => { if (hwObj) { hwObj.quiz({ onComplete: () => { H.sfx('ok'); H.toast('✅ Viết đúng thứ tự nét! +3 XP'); H.addXp(3); } }); } };

  /* ---------- CÁ NHÂN ---------- */
  const BOTS = [['Minh Anh', 38], ['Tuấn Kỹ Thuật', 30], ['Lan Hương', 24], ['Hoàng Long', 20], ['Thu Trang', 15], ['Đức Anh', 10]];
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  function leaderboard() {
    const di = (new Date().getDay() + 6) % 7, frac = di + new Date().getHours() / 24;
    const wk = (S.wk && S.wk.k) || '';
    const rows = BOTS.map(([n, p]) => ({ n, xp: Math.round(p * (frac + 0.5) * (0.8 + (hash(n + wk) % 40) / 100)) }));
    rows.push({ n: 'Bạn', xp: (S.wk && S.wk.xp) || 0, me: true });
    return rows.sort((a, b) => b.xp - a.xp);
  }
  H.views.me = function () {
    H.syncTop();
    const lvl = Math.floor(S.xp / 150) + 1, into = S.xp % 150;
    const lr = H.learned().length, tot = S.ok + S.bad, acc = tot ? Math.round(100 * S.ok / tot) : 0;
    const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const week = [6, 5, 4, 3, 2, 1, 0].map(o => { const d = new Date(); d.setDate(d.getDate() - o); const k = H.dayStr(-o); return `<div class="wd ${S.days.includes(k) ? 'on' : ''} ${o === 0 ? 'today' : ''}"><span>${wd[d.getDay()]}</span><i>${S.days.includes(k) ? '🔥' : '·'}</i></div>`; }).join('');
    const tg = (k, label, sub) => `<label class="tgl"><div><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div><input type="checkbox" data-set="${k}" ${S.set[k] ? 'checked' : ''}><span class="sw"></span></label>`;
    $('#tab-me').innerHTML = `
      <div class="profile"><div class="avatar">🐼</div><h2>Người học chăm chỉ</h2><p>Cấp ${lvl} • ${into}/150 XP để lên cấp</p><div class="goal-track"><div class="goal-fill" style="width:${Math.round(into / 150 * 100)}%"></div></div></div>
      <div class="stat-grid">
        <div class="stat"><b style="color:#EA580C">${S.streak}</b><span>🔥 Chuỗi ngày</span></div><div class="stat"><b style="color:#0284C7">${S.xp}</b><span>💎 Tổng XP</span></div>
        <div class="stat"><b>${lr}<small>/${H.WORDS.length}</small></b><span>📚 Từ đã học</span></div><div class="stat"><b>${acc}%</b><span>🎯 Chính xác</span></div>
        <div class="stat"><b>${S.lessons}</b><span>✅ Bài đã xong</span></div><div class="stat"><b>${S.best}</b><span>🏅 Chuỗi dài nhất</span></div></div>
      <div class="card"><h3>Tuần này</h3><div class="week">${week}</div></div>
      <div class="card"><h3>Mục tiêu mỗi ngày</h3><div class="chip-row">${[20, 50, 100, 150].map(g => `<button class="chip ${S.goal === g ? 'active' : ''}" data-act="goal" data-g="${g}">${g} XP${g === 20 ? ' • nhẹ' : g === 50 ? ' • vừa' : g === 100 ? ' • chăm' : ' • cao'}</button>`).join('')}</div></div>
      <div class="card"><h3>🏆 Giải đấu tuần <small>đối thủ máy, chạy offline</small></h3>${leaderboard().map((r, i) => `<div class="rank-item ${r.me ? 'me' : ''}"><div><b>${i + 1}.</b> ${r.me ? '🐼' : '🎓'} ${esc(r.n)}</div><b style="color:#0284C7">${r.xp} XP</b></div>`).join('')}</div>
      <div class="card"><h3>Cài đặt</h3>
        ${tg('py', 'Hiện Pinyin', 'Tắt để luyện đọc chữ Hán thật')}${tg('tone', 'Màu theo thanh điệu', 'Thanh 1 đỏ • 2 cam • 3 xanh lá • 4 xanh dương')}
        ${tg('sfx', 'Âm thanh hiệu ứng')}${tg('dark', 'Chế độ tối')}${tg('unlock', 'Mở khoá toàn bộ lộ trình', 'Nếu bạn muốn học nhảy cóc')}
        <label class="tgl col"><div><b>Tốc độ đọc: <span id="rateV">${S.set.rate.toFixed(2)}x</span></b></div><input type="range" min="0.5" max="1.2" step="0.05" value="${S.set.rate}" data-set="rate"></label>
        <button class="btn btn-outline btn-full" data-act="say" data-t="你好！欢迎学习中文。">🔊 Thử giọng đọc</button></div>
      <div class="card"><h3>🧠 Chấm đúng chữ (nâng cao)</h3>
        <p class="muted small">Máy tự nhận ra chữ bạn đọc, chạy ngay trên điện thoại, không cần Google và dùng được khi không có mạng. Tải một lần khoảng 39 MB (nên dùng Wi-Fi).</p>
        ${!(H.asr && H.asr.supported()) ? '<p class="muted small">⚠️ Trình duyệt này chưa hỗ trợ tính năng này.</p>' : S.set.asrIn
          ? `${tg('asr', 'Chấm đúng chữ', 'Bật: nhận chữ khi bạn đọc. Tắt: chỉ chấm thanh điệu')}<button class="btn btn-outline btn-full" data-act="asrDel">🗑️ Xoá mô hình (giải phóng 39 MB)</button>`
          : '<button class="btn btn-secondary btn-full" id="asrBtn" data-act="asrDl">⬇️ Tải mô hình (39 MB)</button><div id="asrProg" class="muted small"></div>'}</div>
      <div class="card"><h3>Ứng dụng & dữ liệu</h3>
        <button class="btn btn-secondary btn-full" data-act="install">📲 ${H.isStandalone() ? 'Đã cài trên thiết bị này' : H.deferred ? 'Cài app ra màn hình chính' : 'Hướng dẫn cài app'}</button>
        <button class="btn ${H.upd.ready ? 'btn-upd' : 'btn-outline'} btn-full" data-act="chkUpd">${H.upd.ready ? '🔴 Cập nhật phiên bản mới' : '🔄 Kiểm tra cập nhật'}</button>
        <div class="two"><button class="btn btn-outline" data-act="export">⬇️ Sao lưu</button><button class="btn btn-outline" data-act="import">⬆️ Khôi phục</button></div>
        <button class="btn btn-outline btn-full" style="color:var(--danger)" data-act="reset">🗑️ Đặt lại toàn bộ tiến độ</button>
        <input type="file" id="impFile" accept="application/json,.json" hidden></div>
      <p class="muted small center">Hán Ngữ Hybrid • học offline • ${H.VER}</p>`;
  };
  Object.assign(H.A, {
    asrDl: async () => {
      const b = $('#asrBtn'), p = $('#asrProg'); if (b) b.disabled = true;
      try {
        await H.asr.download(v => { if (p) p.textContent = '⏬ Đang tải… ' + Math.round(v * 100) + '%'; });
        if (p) p.textContent = '⚙️ Đang cài đặt…';
        await H.asr.ensure();
        S.set.asrIn = true; S.set.asr = true; H.save(); H.views.me(); H.toast('✅ Đã cài xong! Hãy thử đọc một từ.');
      } catch (e) {
        await H.asr.remove(); S.set.asrIn = false; S.set.asr = false; H.save();
        if (p) p.textContent = '⚠️ Không cài được (' + (e && e.message ? e.message : 'lỗi') + '). Kiểm tra mạng/dung lượng rồi thử lại.';
        if (b) b.disabled = false;
      }
    },
    asrDel: async () => { await H.asr.remove(); S.set.asrIn = false; S.set.asr = false; H.save(); H.views.me(); H.toast('Đã xoá mô hình nhận chữ.'); },
  });
  Object.assign(H.A, {
    goal: el => { S.goal = +el.dataset.g; H.save(); H.views.me(); },
    install: () => H.install(),
    export: () => {
      const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'hoc-tieng-trung-' + H.dayStr() + '.json'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000); H.toast('⬇️ Đã tạo file sao lưu');
    },
    import: () => $('#impFile').click(),
    reset: () => H.modal('<h3>Đặt lại tiến độ?</h3><p class="muted">Toàn bộ XP, chuỗi ngày, bài đã học và từ ôn tập sẽ bị xoá. Không thể hoàn tác (hãy Sao lưu trước nếu cần).</p><button class="btn btn-out btn-full" data-act="closeModal">GIỮ LẠI</button><button class="btn btn-danger btn-full" style="margin-top:8px" data-act="resetOk">XOÁ HẾT</button>'),
    resetOk: () => { H.replaceState(null); H.closeModal(); H.go('learn'); H.toast('🔄 Đã đặt lại'); }
  });
  document.addEventListener('change', e => {
    const el = e.target;
    if (el.id === 'impFile' && el.files[0]) {
      const r = new FileReader();
      r.onload = () => { try { const j = JSON.parse(r.result); if (typeof j !== 'object' || !('xp' in j)) throw 0; H.replaceState(j); H.toast('✅ Đã khôi phục tiến độ'); H.rerender(); } catch (x) { H.toast('⚠️ File sao lưu không hợp lệ'); } };
      r.readAsText(el.files[0]); el.value = '';
    }
    const k = el.dataset && el.dataset.set;
    if (k && el.type === 'checkbox') { S.set[k] = el.checked; H.save(); if (k === 'dark') return; H.views.me(); }
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset && el.dataset.set === 'rate') { S.set.rate = parseFloat(el.value); const v = $('#rateV'); if (v) v.textContent = S.set.rate.toFixed(2) + 'x'; H.save(); }
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('vocab-card')) { e.preventDefault(); e.target.click(); } });

  /* ---------- KHỞI ĐỘNG ---------- */
  function welcome() {
    H.modal(`<div class="center"><div style="font-size:54px">🐼</div><h3>Chào mừng bạn! 你好!</h3><p class="muted">Học tiếng Trung theo kiểu Duolingo + Hello Chinese: bài ngắn, ôn tập thông minh, nghe – nói – viết, hoạt động cả khi offline.</p>
      <p><b>Chọn mục tiêu mỗi ngày:</b></p><div class="chip-row" style="justify-content:center">${[20, 50, 100].map(g => `<button class="chip ${S.goal === g ? 'active' : ''}" data-act="wgoal" data-g="${g}">${g} XP</button>`).join('')}</div>
      <button class="btn btn-primary btn-full" data-act="wstart">BẮT ĐẦU HỌC 🚀</button></div>`);
  }
  H.A.wgoal = el => { S.goal = +el.dataset.g; $$('#modal .chip').forEach(c => c.classList.toggle('active', c === el)); };
  H.A.wstart = () => { S.welcomed = true; H.save(); H.closeModal(); H.views.learn(); };

  window.addEventListener('load', () => {
    H.syncTop(); H.go('learn');
    if (!S.welcomed) welcome();
    setInterval(H.syncTop, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) H.syncTop(); });
  });
})();
