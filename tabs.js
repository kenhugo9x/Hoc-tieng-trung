/* ===== TAB: Từ vựng, Chữ Hán (Pinyin + Tập viết), Cá nhân + khởi động ===== */
(function () {
  'use strict';
  const { $, $$, esc, rnd, shuffle, norm, S } = H;

  /* ---------- TỪ VỰNG ---------- */
  let vFilter = 'all', vQuery = '';
  const V_PAGE = 60; let vShown = V_PAGE, vIO = null;   // tải dần: mỗi lần vẽ thêm 60 từ khi cuộn gần tới cuối
  H.views.vocab = function () {
    const sec = $('#tab-vocab');
    if (!$('#vlist', sec)) {
      sec.innerHTML = `<div class="row-between"><h2 class="h2">📚 Kho từ vựng <small id="vcount"></small></h2><button class="chip pybtn" data-act="togglePy"></button></div>
        <input id="vsearch" class="search" type="search" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa tiếng Việt..." autocomplete="off">
        <div class="chip-row" id="vchips"></div><div id="vtopic"></div><div class="vocab-list" id="vlist"></div>`;
      $('#vsearch').addEventListener('input', e => { vQuery = e.target.value; vShown = V_PAGE; drawVocab(); });
    }
    H.syncTop(); drawVocab();
  };
  function drawVocab() {
    const LVS = H.hskLevels();   // gom chặng theo cấp HSK, chọn cấp rồi mới chọn chủ đề
    const chips = [['all', 'Tất cả'], ['hard', `⭐ Từ khó (${S.hard.length})`], ['learned', `✅ Đã học (${H.learned().length})`]].concat(LVS.map(L => ['L' + L.n, L.t]));
    const lv = LVS.find(L => 'L' + L.n === vFilter || L.units.some(u => u.id === vFilter)), inLv = lv && new Set(lv.units.map(u => u.id));
    $('#vchips').innerHTML = chips.map(([k, l]) => `<button class="chip ${vFilter === k || (lv && k === 'L' + lv.n) ? 'active' : ''}" data-act="vfilter" data-k="${k}">${esc(l)}</button>`).join('');
    $('#vtopic').innerHTML = lv ? `<select class="search" id="vsel" aria-label="Chọn chủ đề"><option value="L${lv.n}">Tất cả chủ đề ${lv.t} (${lv.units.length})</option>${lv.units.map(u => `<option value="${u.id}" ${u.id === vFilter ? 'selected' : ''}>${u.ico} ${esc(u.title.replace(/^HSK [\d–]+: /, ''))} (${u.words.length})</option>`).join('')}</select>` : '';
    if (lv) $('#vsel').addEventListener('change', e => { vFilter = e.target.value; vShown = V_PAGE; drawVocab(); });
    const q = norm(vQuery.trim());
    const list = H.WORDS.filter(w => {
      if (vFilter === 'hard' && !S.hard.includes(w.zh)) return false;
      if (vFilter === 'learned' && !S.srs[w.zh]) return false;
      if (inLv && (vFilter[0] === 'L' ? !inLv.has(w.u) : w.u !== vFilter)) return false;
      return !q || w.zh.includes(vQuery.trim()) || norm(w.py).includes(q) || norm(w.vi).includes(q);
    });
    $('#vcount').textContent = `(${list.length}/${H.WORDS.length})`;
    const card = w => {
      const hard = S.hard.includes(w.zh), lr = S.srs[w.zh];
      return `<div class="vocab-card" data-act="vdetail" data-z="${esc(w.zh)}" role="button" tabindex="0"><div class="vocab-left"><div class="vocab-icon">${w.ico}</div><div style="min-width:0">
        <div><span class="vocab-zh font-zh">${esc(w.zh)}</span> <span class="vocab-py">${H.py(w.py)}</span></div><div class="vocab-vi">${esc(w.vi)}${lr ? ' <i class="dot" title="Đã học"></i>' : ''}</div></div></div>
        <div class="vocab-actions"><button class="btn btn-out btn-sm" data-act="hard" data-z="${esc(w.zh)}" aria-label="Đánh dấu từ khó">${hard ? '⭐' : '☆'}</button><button class="btn btn-out btn-sm" data-act="say" data-t="${esc(w.zh)}" aria-label="Nghe">🔊</button></div></div>`;
    };
    if (vIO) { vIO.disconnect(); vIO = null; }
    if (!('IntersectionObserver' in window)) vShown = list.length;   // máy quá cũ: vẽ hết như trước
    const box = $('#vlist');
    box.innerHTML = list.length ? list.slice(0, vShown).map(card).join('') : '<div class="empty">Không có từ nào phù hợp. Bấm ☆ để đánh dấu từ khó nhé!</div>';
    if (vShown >= list.length) return;
    const end = document.createElement('div'); end.style.height = '1px'; box.appendChild(end);
    vIO = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      end.insertAdjacentHTML('beforebegin', list.slice(vShown, vShown + V_PAGE).map(card).join('')); vShown += V_PAGE;
      vIO.unobserve(end);
      if (vShown < list.length) vIO.observe(end); else { vIO.disconnect(); end.remove(); }
    }, { root: $('#main'), rootMargin: '800px 0px' });
    vIO.observe(end);
  }
  Object.assign(H.A, {
    vfilter: el => { vFilter = el.dataset.k; vShown = V_PAGE; drawVocab(); },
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
    $('#tab-hanzi').innerHTML = `<h2 class="h2">🗣️ Luyện phát âm</h2>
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
        <div class="py-desc">${esc(it[3])}</div><button class="btn btn-secondary btn-sm" data-act="say" data-c="1" data-t="${esc(it[1])}" data-r="0.7" aria-label="Nghe">🔊</button></div>
      <div class="pinyin-grid">${list.map((x, i) => `<button class="pinyin-card ${i === pySel ? 'active' : ''}" data-act="pysel" data-i="${i}"><div class="pinyin-sym ${pyGroup === 't' ? 't' + (i + 1 > 4 ? 0 : i + 1) : ''}">${esc(x[0])}</div><div class="pinyin-tip font-zh">${esc(x[1])}</div></button>`).join('')}</div>
      <button class="list-btn" data-act="toneGame"><span class="lb-ico">🎵</span><div><b>Luyện nghe thanh điệu</b><small>Nghe 1 âm, chọn đúng thanh 1-2-3-4</small></div></button>
      <p class="muted small">💡 Giọng đọc dùng công cụ đọc của thiết bị. Nếu không nghe được tiếng Trung, hãy cài giọng “Chinese (Mandarin)” trong cài đặt Text-to-speech.</p>`;
  }
  Object.assign(H.A, {
    pygroup: el => { pyGroup = el.dataset.k; pySel = 0; drawPinyin(); },
    pysel: el => { pySel = +el.dataset.i; drawPinyin(); H.speak(PY()[pySel][1], 0.7, true); }
  });

  /* Tập viết */
  const loadHW = () => new Promise((res, rej) => {
    if (window.HanziWriter) return res();
    const s = document.createElement('script');
    s.src = 'hanzi/hanzi-writer.min.js';
    s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
  function drawWrite() {
    const c = CHARS[wIdx];
    $('#hbody').innerHTML = `<div class="chip-row">${CHARS.map((x, i) => `<button class="chip font-zh ${i === wIdx ? 'active' : ''}" data-act="wchar" data-i="${i}">${x[0]}</button>`).join('')}</div>
      <div class="w-info"><div class="font-zh w-big">${c[0]}</div><div><div class="w-py">${H.pyH(c[1])} • <b>${esc(c[2])}</b></div><div class="muted">${esc(c[3])} • ${c[4]} nét</div></div></div>
      <div class="chip-row"><button class="chip ${wMode === 'draw' ? 'active' : ''}" data-act="wmode" data-k="draw">✏️ Chép tay</button><button class="chip ${wMode === 'stroke' ? 'active' : ''}" data-act="wmode" data-k="stroke">✨ Thứ tự nét</button></div>
      <div class="canvas-wrap" id="cw"></div>
      <div class="stylus-tip">✍️ <b>Mẹo:</b> dùng bút cảm ứng (stylus) để viết sẽ đẹp và chính xác hơn. Không có bút thì dùng ngón tay vẫn được.</div>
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
      hwObj = HanziWriter.create('hw', c[0], { charDataLoader: (ch, ok, bad) => fetch('hanzi/' + ch.codePointAt(0).toString(16) + '.json').then(r => { if (!r.ok) throw 0; return r.json(); }).then(ok).catch(bad), width: size - 6, height: size - 6, padding: 14, showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 250, strokeColor: document.body.classList.contains('dark') ? '#F8FAFC' : '#1E293B', outlineColor: '#CBD5E1', radicalColor: '#1FA99A', onLoadCharDataError: () => { const m = $('#hwmsg'); if (m) m.textContent = '⚠️ Chưa tải được dữ liệu nét. Hãy bật mạng 1 lần cho chữ này (sau đó dùng offline).'; } , onLoadCharDataSuccess: () => { const m = $('#hwmsg'); if (m) m.remove(); } });
      $('#wbtns').innerHTML = `<button class="btn btn-secondary" data-act="hwplay">▶ Xem nét</button><button class="btn btn-primary" data-act="hwquiz">✍️ Tập theo nét</button><button class="btn btn-outline" data-act="say" data-t="${c[0]}" data-r="0.8">🔊</button>`;
      hwObj.animateCharacter();
    } catch (e) {
      const m = $('#hwmsg'); if (m) m.textContent = '⚠️ Chưa tải được hoạt ảnh nét chữ. Hãy thử lại sau, bạn vẫn có thể dùng chế độ ✏️ Chép tay.';
    }
  }
  H.A.hwplay = () => { if (hwObj) { hwObj.cancelQuiz(); hwObj.showCharacter(); hwObj.animateCharacter(); } };
  H.A.hwquiz = () => { if (hwObj) { hwObj.quiz({ onComplete: () => { H.sfx('ok'); H.toast('✅ Viết đúng thứ tự nét! +3 XP'); H.addXp(3); } }); } };

  /* ---------- CÁ NHÂN ---------- */
  H.views.me = function () {
    H.syncTop();
    const lvl = Math.floor(S.xp / 150) + 1, into = S.xp % 150;
    const lr = H.learned().length, tot = S.ok + S.bad, acc = tot ? Math.round(100 * S.ok / tot) : 0;
    const wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const week = [6, 5, 4, 3, 2, 1, 0].map(o => { const d = new Date(); d.setDate(d.getDate() - o); const k = H.dayStr(-o); return `<div class="wd ${S.days.includes(k) ? 'on' : ''} ${o === 0 ? 'today' : ''}"><span>${wd[d.getDay()]}</span><i>${S.days.includes(k) ? '🔥' : '·'}</i></div>`; }).join('');
    const tg = (k, label, sub) => `<label class="tgl"><div><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div><input type="checkbox" data-set="${k}" ${S.set[k] ? 'checked' : ''}><span class="sw"></span></label>`;
    $('#tab-me').innerHTML = `
      <div class="profile"><div class="avatar-wrap"><div class="avatar" data-act="profEdit" style="cursor:pointer">${H.avatarHTML ? H.avatarHTML() : '🐼'}</div><button class="avatar-edit" data-act="profEdit" aria-label="Đổi ảnh đại diện" title="Đổi ảnh đại diện">📷</button></div><h2>${S.acct ? esc(S.acct.name) : 'Người học chăm chỉ'}${S.acct ? ' <button class="name-edit" data-act="profEdit" aria-label="Đổi tên và ảnh" title="Đổi tên &amp; ảnh">✏️</button>' : ''}</h2><p>Cấp ${lvl} • ${into}/150 XP để lên cấp</p><div class="goal-track"><div class="goal-fill" style="width:${Math.round(into / 150 * 100)}%"></div></div></div>
      <div class="stat-grid">
        <div class="stat"><b style="color:#EA580C">${S.streak}</b><span>🔥 Chuỗi ngày</span></div><div class="stat"><b style="color:#0284C7">${S.xp}</b><span>💎 Tổng XP</span></div>
        <div class="stat"><b>${lr}<small>/${H.WORDS.length}</small></b><span>📚 Từ đã học</span></div><div class="stat"><b>${acc}%</b><span>🎯 Chính xác</span></div>
        <div class="stat"><b>${S.lessons}</b><span>✅ Bài đã xong</span></div><div class="stat"><b>${S.best}</b><span>🏅 Chuỗi dài nhất</span></div></div>
      <div class="card"><h3>Tuần này</h3><div class="week">${week}</div></div>
      <div class="card"><h3>Mục tiêu mỗi ngày</h3><div class="chip-row">${[20, 50, 100, 150].map(g => `<button class="chip ${S.goal === g ? 'active' : ''}" data-act="goal" data-g="${g}">${g} XP${g === 20 ? ' • nhẹ' : g === 50 ? ' • vừa' : g === 100 ? ' • chăm' : ' • cao'}</button>`).join('')}</div></div>
      ${H.levelCard ? H.levelCard() : ''}
      <div class="card" id="lbCard">${H.lb && H.lb.enabled() ? H.lb.card() : ''}</div>
      <div class="card" id="acctCard">${acctCard()}</div>
      <div class="card"><h3>Cài đặt</h3>
        ${tg('py', 'Hiện Pinyin', 'Tắt để luyện đọc chữ Hán thật')}${tg('tone', 'Màu theo thanh điệu', 'Thanh 1 đỏ • 2 cam • 3 xanh lá • 4 xanh dương')}
        ${tg('sfx', 'Âm thanh hiệu ứng')}${tg('dark', 'Chế độ tối')}
        <div class="tgl static"><div><b>🎤 Chấm giọng bằng ghi âm</b><small>Tính năng cốt lõi của app</small></div><span class="okpill">✅ Đang bật</span></div>
        <div class="tgl col rate-row"><div><b>Tốc độ đọc: <span id="rateV">${S.set.rate.toFixed(2)}x</span></b></div>
          <div class="rate-line"><input type="range" min="0.5" max="1.2" step="0.05" value="${S.set.rate}" data-set="rate"><button class="btn btn-outline btn-sm" data-act="say" data-t="你好！欢迎学习中文。">🔊 Thử</button></div></div></div>
      <div class="card compact-btns"><h3>Ứng dụng & dữ liệu</h3>
        <button class="btn btn-secondary btn-full" data-act="install">📲 ${H.isStandalone() ? 'Đã cài trên thiết bị này' : H.deferred ? 'Cài app ra màn hình chính' : 'Hướng dẫn cài app'}</button>
        <button class="btn ${H.upd.ready ? 'btn-upd' : 'btn-outline'} btn-full" data-act="chkUpd">${H.upd.ready ? '🔴 Cập nhật phiên bản mới' : '🔄 Kiểm tra cập nhật'}</button>
        <button class="btn btn-outline btn-full" data-act="tourStart">❓ Xem lại hướng dẫn sử dụng</button>
        <button class="btn btn-outline btn-full" data-act="supOpen">💬 Hỗ trợ &amp; Góp ý</button>
        <button class="btn btn-outline btn-full btn-soft-danger" data-act="reset">🗑️ Đặt lại toàn bộ tiến độ</button>
        <input type="file" id="impFile" accept="application/json,.json,text/plain,.txt" hidden></div>
      <div class="about"><img src="icons/logo-96.png" alt="M-学汉语" width="64" height="64"><b class="font-zh">M-学汉语</b><span data-act="admTap">Học offline • ${H.VER}</span><span>Developed by Nguyễn Mùa</span><span>AI-Assisted Development</span></div>`;
  };

  /* ---------- TÀI KHOẢN OFFLINE ---------- */
  const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(s)));
  const pack = () => JSON.stringify({ app: 'M-学汉语', v: 1, name: S.acct && S.acct.name, data: S, ie: H.iePack ? H.iePack() : undefined });
  const fmtDate = ts => { const d = new Date(ts); return d.toLocaleDateString('vi-VN') + ' ' + d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }); };
  function acctCard() {
    const a = S.acct;
    if (!a) return `<h3>🔐 Tài khoản offline</h3>
      <p class="muted small">Tài khoản được lưu ngay trên máy này, <b>không cần mạng, không cần mật khẩu</b>. Tạo tài khoản để khi đổi sang điện thoại mới bạn đăng nhập lại và <b>giữ nguyên XP, chuỗi ngày, bài đã học, từ đã ôn và cài đặt</b>.</p>
      <input id="acctName" class="search" maxlength="30" placeholder="Nhập tên của bạn" autocomplete="off">
      <button class="btn btn-secondary btn-full" data-act="acctNew">✨ Tạo tài khoản</button>
      <button class="btn btn-outline btn-full" data-act="acctLogin">🔑 Đã có tài khoản? Đăng nhập</button>
      <details class="movebox"><summary>📱 Chuyển sang điện thoại mới (Android ⇄ iPhone)</summary>
        <ol><li><b>Máy cũ:</b> bấm “Sao chép mã tài khoản” rồi dán vào Zalo/Ghi chú gửi cho chính bạn (hoặc “Lưu tài khoản thành file”).</li><li><b>Máy mới:</b> mở app, ở màn tài khoản chọn “Đã có tài khoản? Đăng nhập”, dán mã (hoặc chọn file).</li><li>Làm bước 1 <b>trước khi</b> xoá app hoặc đổi máy. Hai máy không tự đồng bộ: học thêm trên máy cũ thì phải lưu và đăng nhập lại.</li></ol></details>
      <button class="termsbtn" data-act="terms">🔒 Điều khoản sử dụng &amp; quyền riêng tư <small>(bấm để đọc)</small></button>`;
    const old = !a.saved || Date.now() - a.saved > 7 * 864e5, has = S.xp > 0;
    return `<h3>🔐 Tài khoản: ${esc(a.name)}</h3>
      <p class="muted small">Dữ liệu lưu trên máy này. Có thể sao lưu/nhập mã khi đổi máy.</p>
      <p class="small ${old && has ? 'warnbox' : 'muted'}">${a.saved ? '💾 Lưu gần nhất: ' + fmtDate(a.saved) : '⚠️ Bạn chưa lưu tài khoản lần nào.'}${old && has && a.saved ? ' (đã lâu, nên lưu lại)' : ''}</p>
      <div class="two"><button class="btn btn-secondary" data-act="acctFile">⬇️ Lưu file</button>
      <button class="btn btn-outline" data-act="acctCode">📋 Sao chép mã</button></div>
      <details class="movebox"><summary>🔑 Đăng nhập &amp; chuyển sang điện thoại mới</summary>
        <button class="btn btn-outline btn-full" data-act="acctLogin">🔑 Đăng nhập (máy mới / tài khoản khác)</button>
        <ol><li><b>Máy cũ:</b> bấm “Sao chép mã tài khoản” rồi dán vào Zalo/Ghi chú gửi cho chính bạn (hoặc “Lưu tài khoản thành file”).</li><li><b>Máy mới:</b> mở app, ở màn tài khoản chọn “Đã có tài khoản? Đăng nhập”, dán mã (hoặc chọn file).</li><li>Làm bước 1 <b>trước khi</b> xoá app hoặc đổi máy. Hai máy không tự đồng bộ: học thêm trên máy cũ thì phải lưu và đăng nhập lại.</li></ol></details>
      <button class="termsbtn" data-act="terms">🔒 Điều khoản sử dụng &amp; quyền riêng tư <small>(bấm để đọc)</small></button>
      <button class="btn btn-outline btn-full btn-soft-danger" data-act="acctOut">🚪 Đăng xuất khỏi tài khoản</button>`;
  }
  function doImport(text) {
    let raw = (text || '').trim(), j;
    try {
      if (/^mhx1\./i.test(raw.replace(/\s+/g, ''))) raw = b64d(raw.replace(/\s+/g, '').slice(5));   // mã base64 phân biệt hoa/thường nên chỉ bỏ khoảng trắng, không đổi chữ hoa
      j = JSON.parse(raw);
      const d = j && j.app === 'M-学汉语' ? j.data : j;   // cũng nhận file sao lưu kiểu cũ
      if (!d || typeof d !== 'object' || !('xp' in d)) throw 0;
      const nm = (j.name || (d.acct && d.acct.name) || (S.acct && S.acct.name) || 'Người học').toString().slice(0, 30);
      if (H.badName(nm)) { H.toast('⚠️ Tên trong tài khoản này chưa phù hợp, hãy đổi tên ở máy cũ rồi lưu lại'); return false; }
      const acct = Object.assign({}, d.acct || {}, { name: nm, saved: Date.now() });
      H.replaceState(Object.assign({}, d, { acct, welcomed: true, terms: d.terms && d.terms.ok ? d.terms : { ok: true, at: Date.now(), login: 1 } }));
      try { localStorage.setItem('backup_code_saved', 'true'); } catch (e) { }
      if (j.ie && H.ieLoad) H.ieLoad(j.ie);
      if (H.lb) H.lb.auto(); H.closeModal(); H.rerender(); H.toast('✅ Đăng nhập thành công, đã khôi phục dữ liệu của ' + nm);
      if (H.afterAcct) { const f = H.afterAcct; H.afterAcct = null; H.go('learn'); f(); } else H.go('me');
      return true;
    } catch (e) { H.toast('⚠️ Mã hoặc file không hợp lệ'); return false; }
  }
  Object.assign(H.A, {
    acctNew: () => {
      const v = ((($('#acctName') || {}).value) || H._pn || '').trim();
      if (v.length < 2) return H.toast('Hãy nhập tên (ít nhất 2 ký tự)');
      if (H.badName(v)) { H._pn = ''; return H.toast('⚠️ Tên chưa phù hợp. Hãy chọn tên khác (không thô tục, không link/số điện thoại)'); }
      if (!(S.terms && S.terms.ok)) { H._pn = v; return H.notice(() => H.A.acctNew()); }
      H._pn = '';
      S.acct = { name: v.slice(0, 30), id: Math.random().toString(36).slice(2, 10), created: Date.now(), saved: 0 }; H.save(); if (H.lb) H.lb.auto();
      if (H.afterAcct) { const f = H.afterAcct; H.afterAcct = null; H.closeModal(); H.rerender(); H.toast('🎉 Đã tạo tài khoản ' + S.acct.name); return f(); }
      H.views.me();
      H.modal(`<div class="center"><div style="font-size:46px">🎉</div><h3>Đã tạo tài khoản “${esc(S.acct.name)}”</h3><p class="muted">Từ giờ tiến độ gắn với tài khoản này. Nhớ bấm <b>Lưu tài khoản</b> (file hoặc mã) trước khi đổi điện thoại, rồi đăng nhập lại trên máy mới. App chỉ lưu tiến trình học tập trên máy bạn.</p><button class="btn btn-primary btn-full" data-act="closeModal">ĐÃ HIỂU</button></div>`);
    },
    acctFile: () => {
      S.acct.saved = Date.now(); H.save();
      const blob = new Blob([pack()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'M-hoc-han-ngu-' + S.acct.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-') + '-' + H.dayStr() + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      try { localStorage.setItem('backup_code_saved', 'true'); } catch (e) { }
      H.views.me(); H.toast('⬇️ Đã lưu file tài khoản. Hãy giữ file này (Zalo, Drive, email…)');
    },
    acctCode: () => {
      S.acct.saved = Date.now(); H.save();
      const code = 'MHX1.' + b64e(pack()); H._bk = code;
      H.views.me();
      H.modal(`<h3>💾 Mã sao lưu tài khoản</h3>
        <p class="small"><b>${esc(S.acct.name)}</b> • Sao lưu lúc ${fmtDate(S.acct.saved)}</p>
        <div id="bkCode" style="font:600 13px/1.45 monospace;word-break:break-all;max-height:4.4em;overflow:hidden;padding:8px 10px;border:2px dashed var(--border);border-radius:12px;user-select:all">${esc(code)}</div>
        <button class="btn btn-out btn-sm" id="bkMoreBtn" data-act="bkMore" style="margin:6px 0">Xem đầy đủ</button>
        <button class="btn btn-secondary btn-full" id="bkCopyBtn" data-act="bkCopy">📋 Sao chép mã</button>
        <button class="btn btn-primary btn-full" data-act="bkDone">✅ Tôi đã lưu</button>
        <p class="muted small center">Chỉ lưu tiến độ học &amp; tên hiển thị, không lấy thông tin cá nhân.</p>`);
    },
    bkMore: () => { const c = $('#bkCode'), b = $('#bkMoreBtn'), open = c.style.maxHeight === 'none'; c.style.maxHeight = open ? '4.4em' : 'none'; b.textContent = open ? 'Xem đầy đủ' : 'Thu gọn'; },
    bkCopy: async () => {
      const code = H._bk || ''; let ok = false;
      try { await navigator.clipboard.writeText(code); ok = true; } catch (e) {
        const t = document.createElement('textarea'); t.value = code; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select();
        try { ok = document.execCommand('copy'); } catch (x) { } t.remove();
      }
      const b = $('#bkCopyBtn');
      if (ok) { try { localStorage.setItem('backup_code_saved', 'true'); } catch (e) { } if (b) b.textContent = '✅ Đã sao chép!'; }
      else H.toast('⚠️ Không sao chép được, hãy giữ lâu vào ô mã để chọn và sao chép');
    },
    bkDone: () => { try { localStorage.setItem('backup_code_saved', 'true'); } catch (e) { } H._bk = ''; H.closeModal(); H.toast('✅ Đã ghi nhận bạn đã lưu mã'); },
    acctLogin: () => H.modal(`<h3>🔑 Đăng nhập tài khoản</h3><p class="muted small">Dữ liệu hiện có trên máy này sẽ được thay bằng dữ liệu của tài khoản bạn đăng nhập. Đăng nhập nghĩa là bạn đồng ý với <a href="#" data-act="terms">điều khoản sử dụng</a>.</p>
      <textarea id="acctCodeIn" class="search" rows="4" placeholder="Dán mã tài khoản (bắt đầu bằng MHX1.)" style="height:auto"></textarea>
      <button class="btn btn-secondary btn-full" data-act="acctLoginCode">Đăng nhập bằng mã</button>
      <button class="btn btn-outline btn-full" data-act="import">📁 Chọn file tài khoản</button>
      <button class="btn btn-out btn-full" data-act="acctCancel">HUỶ</button>`),
    acctCancel: () => { H.closeModal(); if (H.gate && H.afterAcct) H.gate(); },
    acctLoginCode: () => { const v = ($('#acctCodeIn') || {}).value; if (!v || !v.trim()) return H.toast('Hãy dán mã tài khoản'); doImport(v); },
    acctOut: () => H.modal(`<h3>Đăng xuất?</h3><p class="muted">Tài khoản sẽ được gỡ khỏi máy này và <b>tiến độ trên máy cũng bị xoá</b>. Hãy chắc chắn bạn đã lưu tài khoản (file hoặc mã).</p><button class="btn btn-out btn-full" data-act="closeModal">Ở LẠI</button><button class="btn btn-danger btn-full" data-act="acctOutOk">ĐĂNG XUẤT</button>`),
    acctOutOk: () => { H.replaceState(null); S.welcomed = true; S.tourDone = true; H.save(); H.closeModal(); H.go('learn'); H.toast('🚪 Đã đăng xuất'); },
    import: () => $('#impFile').click()
  });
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
      r.onload = () => { doImport(r.result); };
      r.readAsText(el.files[0]); el.value = '';
    }
    const k = el.dataset && el.dataset.set;
    if (k && el.type === 'checkbox') { S.set[k] = el.checked; H.save(); if (k === 'dark') return; H.views.me(); }
  });
  document.addEventListener('input', e => {
    const el = e.target;
    if (el.dataset && el.dataset.set === 'rate') { S.set.rate = parseFloat(el.value); const v = $('#rateV'); if (v) v.textContent = S.set.rate.toFixed(2) + 'x'; H.save(); }
  });
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && (e.target.classList.contains('vocab-card') || e.target.classList.contains('unit-banner'))) { e.preventDefault(); e.target.click(); } });

  /* ---------- KHỞI ĐỘNG ---------- */
  function welcome() {
    H.modal(`<div class="center"><div style="font-size:54px">🐼</div><h3>Chào mừng bạn! 你好!</h3><p class="muted">Học tiếng Trung theo kiểu Duolingo + Hello Chinese: bài ngắn, ôn tập thông minh, nghe – nói – viết, hoạt động cả khi offline.</p>
      <p><b>Chọn mục tiêu mỗi ngày:</b></p><div class="chip-row" style="justify-content:center">${[20, 50, 100].map(g => `<button class="chip ${S.goal === g ? 'active' : ''}" data-act="wgoal" data-g="${g}">${g} XP</button>`).join('')}</div>
      <button class="btn btn-primary btn-full" data-act="wstart">BẮT ĐẦU HỌC 🚀</button></div>`);
  }
  H.A.wgoal = el => { S.goal = +el.dataset.g; $$('#modal .chip').forEach(c => c.classList.toggle('active', c === el)); };
  H.A.wstart = () => { S.welcomed = true; H.save(); H.closeModal(); H.views.learn(); };

  /* Thông báo khi có từ/câu mới được mở (đợt drip) kể từ lần người dùng xem gần nhất */
  H.newContent = () => {
    const S = H.S, ids = UNITS.filter(u => u.rel).map(u => u.id);
    if (!S.seenDrip) { S.seenDrip = ids; H.save(); return; }       // lần đầu: ghi nhận, không báo
    const fresh = UNITS.filter(u => u.rel && !S.seenDrip.includes(u.id));
    if (!fresh.length) return;
    const busy = !(S.welcomed && S.tourDone && S.terms && S.terms.ok) || !$('#modal').classList.contains('hidden') || !document.querySelector('#ov.hidden');
    if (busy) return;
    const w = fresh.reduce((n, u) => n + u.words.length, 0), c = fresh.reduce((n, u) => n + u.sents.length, 0);
    S.seenDrip = ids; H.save();
    H.modal(`<div class="center"><div style="font-size:44px">🎉</div><h3>Có nội dung mới!</h3>
      <p>Đã cập nhật <b>${w} từ</b> và <b>${c} câu</b> mới.</p>
      <button class="btn btn-primary btn-full" data-act="closeModal">OK</button></div>`);
  };

  window.addEventListener('load', () => {
    H.syncTop(); H.go('learn');
    H.welcome = welcome;
    setInterval(H.syncTop, 30000);
    setTimeout(H.openingChecks, 1800); setTimeout(H.openingChecks, 9000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { H.syncTop(); if (FRESH_INFO.next && Date.now() >= FRESH_INFO.next && document.querySelector('#ov.hidden')) { H.save(); location.reload(); } } });
  });
})();
