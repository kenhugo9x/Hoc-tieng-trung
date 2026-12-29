/* ===== BÀI NGHE + VIDEO HỘI THOẠI: nghe MP3 từng câu (audio/<mã hội thoại>/<số câu>.mp3) rồi làm bài tập nghe ===== */
(function () {
  'use strict';
  const { $, esc, rnd, shuffle, S } = H;
  /* Câu của một hội thoại: app nói (bot) và câu trả lời đúng của người học (user), xen kẽ */
  const linesOf = d => d.steps.flatMap((s, i) => { const a = s.opts.find(o => o.ok); return [
    { who: 'bot', zh: s.zh, py: s.py, vi: s.vi, src: `audio/${d.id}/${2 * i + 1}.mp3`, step: s },
    { who: 'user', zh: a.zh, py: a.py, vi: a.vi, src: `audio/${d.id}/${2 * i + 2}.mp3` }]; });
  const ALL = DIALOGS.map(d => ({ d, lines: linesOf(d) }));

  /* ---------- Phát MP3 (tải thành blob để chạy được cả khi không có mạng trên iPhone) ---------- */
  const au = new Audio(), blobs = new Map();
  let token = 0, warned = false;
  const load = src => {
    if (!blobs.has(src)) blobs.set(src, fetch(src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' }))).then(u => (ready.set(src, u), u)).catch(() => { blobs.delete(src); return ''; }));
    return blobs.get(src);
  };
  const ready = new Map();
  const hush = () => { token++; if (H.stopVoice) H.stopVoice(); au.pause(); au.onended = au.onerror = null; try { speechSynthesis.cancel(); } catch (e) { } };
  function play(l, rate, done) {
    hush();
    const t = token, end = () => { if (t === token) { au.onended = au.onerror = null; done && done(); } };
    const fallback = () => {   // chưa tải được file: đọc tạm bằng giọng của máy
      if (t !== token) return;
      if (!warned) { warned = true; H.toast('Chưa tải được file MP3, tạm dùng giọng đọc của máy.'); }
      H.speak(l.zh, rate < 1 ? 0.65 : undefined); setTimeout(end, 900 + l.zh.length * 260 / rate);
    };
    const go = u => {
      if (t !== token) return;
      if (!u) return fallback();
      au.src = u; au.playbackRate = au.defaultPlaybackRate = rate; au.preservesPitch = au.webkitPreservesPitch = true;
      au.onended = end; au.onerror = fallback;
      const p = au.play(); if (p) p.catch(e => { if (t === token && e.name !== 'AbortError') { H.toast('Bấm 🔊 để nghe'); G && G.playing && stopAll(); } });
    };
    ready.has(l.src) ? go(ready.get(l.src)) : load(l.src).then(go);
  }

  /* ---------- Danh sách bài ---------- */
  let G = null;
  const head = (t, x = '') => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="lsQuit" aria-label="Thoát">✕</button><div class="ov-title">${t}</div>${x}</div>`;
  const PYB = '<button class="btn btn-out pybtn" data-act="togglePy"></button>';
  H.LS_COUNT = () => ALL.length;
  H.A.lsMenu = () => {
    hush(); G = null; const done = S.ls || {};
    H.showOv(`${head('📻 Bài nghe hội thoại')}<div class="ov-body"><p class="muted small">Nghe cả đoạn trước, rồi làm bài tập nghe. Bài đã mở một lần thì lần sau nghe được cả khi không có mạng.</p>
      ${ALL.map(({ d, lines }, i) => `<button class="list-btn" data-act="lsOpen" data-i="${i}"><span class="lb-ico">${d.ico}</span><div><b>${esc(d.title)}</b><small>${lines.length} câu${done[d.id] != null ? ` • cao nhất ${done[d.id]}%` : ''}</small></div>${done[d.id] === 100 ? '<span>✅</span>' : ''}</button>`).join('')}</div>`);
  };
  H.A.lsQuit = () => { hush(); G = null; H.hideOv(); H.rerender(); };

  /* ---------- Nghe cả đoạn ---------- */
  H.A.lsOpen = el => {
    const i = +el.dataset.i; hush();
    G = { mode: 'play', i, d: ALL[i].d, lines: ALL[i].lines, cur: -1, playing: false, rate: 1, text: false };
    G.lines.forEach(l => load(l.src));
    H.showOv(`${head(G.d.ico + ' ' + esc(G.d.title), PYB)}<div class="ov-body chat" id="lsB"></div>
      <div class="ov-foot"><div class="ls-ctl" id="lsC"></div><button class="btn btn-primary btn-full" data-act="lsQuiz">✏️ LÀM BÀI TẬP</button></div>`);
    H.syncTop(); drawPlay();
  };
  function drawPlay() {
    $('#lsB').innerHTML = `<div class="chat-list">${G.lines.map((l, i) => `<button class="bubble ls-line ${l.who} ${G.cur === i ? 'on' : ''}" data-act="lsLine" data-i="${i}" aria-label="Nghe câu ${i + 1}">${G.text
      ? `<div class="font-zh bz">🔊 ${esc(l.zh)}</div>${H.py(l.py) ? `<div class="bp">${H.pyH(l.py)}</div>` : ''}<div class="bv">${esc(l.vi)}</div>` : `<div class="bz">🔊 Câu ${i + 1}</div>`}</button>`).join('')}</div>`;
    $('#lsC').innerHTML = `<button class="btn btn-secondary" data-act="lsAll">${G.playing ? '⏹ Dừng' : '▶ Nghe cả đoạn'}</button><button class="btn btn-out" data-act="lsRate" aria-label="Tốc độ">${G.rate < 1 ? '🐢 Chậm' : '🐇 Thường'}</button><button class="btn btn-out" data-act="lsText">${G.text ? '🙈 Ẩn chữ' : '👁️ Hiện chữ'}</button>`;
    const on = $('#lsB .on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  const stopAll = () => { hush(); G.playing = false; if (G.mode === 'video') return drawVideo(); G.cur = -1; if (G.mode === 'play') drawPlay(); };
  function step(i) {
    if (!G || !G.playing) return;
    if (i >= G.lines.length) { G.playing = false; G.cur = -1; return drawPlay(); }
    G.cur = i; drawPlay();
    const g = G;
    play(G.lines[i], G.rate, () => { const t = token; setTimeout(() => { if (G === g && t === token) step(i + 1); }, 450); });
  }
  H.A.lsAll = () => { if (G.playing) return stopAll(); G.playing = true; step(0); };
  H.A.lsLine = el => { G.playing = false; G.cur = +el.dataset.i; drawPlay(); play(G.lines[G.cur], G.rate, () => { if (G && G.mode === 'play') { G.cur = -1; drawPlay(); } }); };
  H.A.lsRate = () => { G.rate = G.rate < 1 ? 1 : 0.75; au.playbackRate = G.rate; redraw(); };
  H.A.lsText = () => { G.text = !G.text; redraw(); };

  /* ---------- Video hội thoại: nhân vật vẽ bằng SVG, dùng chung file MP3 nên gần như không nặng thêm ---------- */
  // k: áo, h: tóc, n: nữ, x: đồ đội/đeo (cap mũ bảo hộ, apron tạp dề, tie cà vạt, bag quai túi)
  const CAST = {
    d1: { bg: ['#BAE6FD', '#BBF7D0'], deco: '🌳 ☁️ 🏫', a: { t: 'Tiểu Vương', n: 1, k: '#F472B6', h: '#3B2417' }, b: { t: 'A Minh', k: '#3B82F6', h: '#1F2937' } },
    d2: { bg: ['#FED7AA', '#FEF3C7'], deco: '🏮 🍜 🏮', a: { t: 'Phục vụ', n: 1, k: '#EF4444', h: '#1F2937', x: 'apron' }, b: { t: 'Bạn', k: '#0D9488', h: '#3B2417' } },
    d3: { bg: ['#DDD6FE', '#E0E7FF'], deco: '🖥️ 📊 🪴', a: { t: 'Sếp', k: '#334155', h: '#1F2937', x: 'tie' }, b: { t: 'Bạn', n: 1, k: '#8B5CF6', h: '#5B3419' } },
    d4: { bg: ['#CBD5E1', '#E2E8F0'], deco: '⚙️ 🏭 🧰', a: { t: 'Đồng nghiệp', k: '#F97316', h: '#1F2937', x: 'cap' }, b: { t: 'Bạn', n: 1, k: '#0284C7', h: '#3B2417', x: 'cap' } },
    d5: { bg: ['#BAE6FD', '#D9F99D'], deco: '🚦 🌤️ ⛽', a: { t: 'Người dân', n: 1, k: '#F59E0B', h: '#4B5563' }, b: { t: 'Bạn', k: '#16A34A', h: '#1F2937', x: 'bag' } },
    d6: { bg: ['#FBCFE8', '#FEF9C3'], deco: '🏙️ 🍱 🌆', a: { t: 'Bạn cùng làm', n: 1, k: '#EC4899', h: '#1F2937' }, b: { t: 'Bạn', k: '#2563EB', h: '#3B2417' } }
  };
  const person = p => `<svg viewBox="0 0 120 170" aria-hidden="true">${p.n ? `<path d="M26 60q0-42 34-42t34 42v44q-34 14-68 0z" fill="${p.h}"/>` : ''}
    <path d="M10 170v-22q0-32 34-34h32q34 2 34 34v22z" fill="${p.k}"/><rect x="50" y="94" width="20" height="24" rx="8" fill="#F2C09A"/>
    ${p.x === 'apron' ? '<path d="M38 124h44v46H38z" fill="#FFF"/>' : p.x === 'tie' ? '<path d="M46 114l14 14 14-14v6l-10 12 4 28-8 10-8-10 4-28-10-12z" fill="#FFF"/><path d="M57 128h6l4 30-7 9-7-9z" fill="#DC2626"/>' : p.x === 'bag' ? '<path d="M34 115l10 55M86 115l-10 55" stroke="#78350F" stroke-width="7"/>' : ''}
    <ellipse cx="60" cy="64" rx="29" ry="34" fill="#FAD4B4"/><path d="M30 60q-1-36 30-36t30 36q-8-18-24-20-20 2-36 20z" fill="${p.h}"/>
    ${p.x === 'cap' ? '<path d="M28 46q2-32 32-32t32 32z" fill="#FACC15"/><rect x="22" y="43" width="76" height="7" rx="3.5" fill="#EAB308"/>' : ''}
    <g class="eye" fill="#1F2937"><circle cx="49" cy="66" r="3.6"/><circle cx="71" cy="66" r="3.6"/></g><circle cx="42" cy="77" r="5" fill="#FCA5A5" opacity=".6"/><circle cx="78" cy="77" r="5" fill="#FCA5A5" opacity=".6"/>
    <path class="smile" d="M52 82q8 7 16 0" fill="none" stroke="#9F1239" stroke-width="3" stroke-linecap="round"/><ellipse class="mouth" cx="60" cy="84" rx="7" ry="6" fill="#9F1239"/></svg>`;
  H.A.lsVideos = () => {
    hush(); G = null;
    H.showOv(`${head('🎬 Video hội thoại')}<div class="ov-body"><p class="muted small">Xem nhân vật nói chuyện, phụ đề chạy theo giọng đọc. Video đã xem một lần thì lần sau xem được cả khi không có mạng.</p>
      <div class="lv-grid">${ALL.map(({ d }, i) => { const c = CAST[d.id]; return `<button class="lv-card" data-act="lsVideo" data-i="${i}"><div class="lv-th" style="background:linear-gradient(${c.bg})">${person(c.a)}${person(c.b)}<i>▶</i></div><b>${d.ico} ${esc(d.title)}</b></button>`; }).join('')}</div></div>`);
  };
  H.A.lsVideo = el => {
    const i = +el.dataset.i, d = ALL[i].d, c = CAST[d.id]; hush();
    G = { mode: 'video', i, d, c, lines: ALL[i].lines, cur: 0, playing: false, rate: 1, text: true };
    G.lines.forEach(l => load(l.src));
    H.showOv(`${head(d.ico + ' ' + esc(d.title), PYB)}<div class="lv-stage" data-act="lvPlay" style="background:linear-gradient(${c.bg})"><div class="lv-deco">${c.deco.split(' ').map(x => `<span>${x}</span>`).join('')}</div>
      <div class="lv-p" id="lvA"><em>${c.a.t}</em>${person(c.a)}</div><div class="lv-p" id="lvB"><em>${c.b.t}</em>${person(c.b)}</div><div class="lv-big" id="lvBig"></div></div>
      <div class="lv-sub" id="lsB"></div><div class="ov-foot"><div class="lv-bar">${G.lines.map((l, k) => `<button data-act="lvTo" data-i="${k}" aria-label="Câu ${k + 1}"><i></i></button>`).join('')}</div><div class="ls-ctl" id="lsC"></div><button class="btn btn-primary btn-full" data-act="lsQuiz">✏️ LÀM BÀI TẬP</button></div>`);
    H.syncTop(); G.playing = true; scene(0);
  };
  function drawVideo() {
    const l = G.lines[G.cur], on = G.playing && G.talk;
    $('#lvA').className = 'lv-p' + (l.who === 'bot' ? on ? ' talk' : '' : ' off'); $('#lvB').className = 'lv-p' + (l.who === 'user' ? on ? ' talk' : '' : ' off');
    $('#lvBig').textContent = G.playing ? '' : G.over ? '↻' : '▶';
    $('#lsB').className = 'lv-sub ' + l.who;
    $('#lsB').innerHTML = G.text ? `<small>${esc(l.who === 'bot' ? G.c.a.t : G.c.b.t)}</small><div class="font-zh">${esc(l.zh)}</div>${H.py(l.py) ? `<div class="lv-py">${H.pyH(l.py)}</div>` : ''}<div class="lv-vi">${esc(l.vi)}</div>` : '<div class="muted">Đang tắt phụ đề</div>';
    Array.from(document.querySelectorAll('.lv-bar button')).forEach((b, k) => { b.className = k < G.cur || G.over ? 'done' : k === G.cur ? 'now' : ''; });
    $('#lsC').innerHTML = `<button class="btn btn-secondary" data-act="lvPlay">${G.playing ? '⏸ Dừng' : G.over ? '↻ Xem lại' : '▶ Phát'}</button><button class="btn btn-out" data-act="lsRate">${G.rate < 1 ? '🐢 Chậm' : '🐇 Thường'}</button><button class="btn btn-out" data-act="lsText">${G.text ? '💬 Tắt phụ đề' : '💬 Bật phụ đề'}</button>`;
  }
  function scene(i) {
    const g = G; G.cur = i; G.over = false; G.talk = true; drawVideo();
    play(G.lines[i], G.rate, () => {
      const t = token; G.talk = false; drawVideo();
      setTimeout(() => {
        if (G !== g || t !== token || !G.playing) return;
        if (i + 1 < G.lines.length) return scene(i + 1);
        G.playing = false; G.over = true; drawVideo();
      }, 650);
    });
  }
  H.A.lvPlay = () => { if (!G || G.mode !== 'video') return; if (G.playing) return stopAll(); G.playing = true; scene(G.over ? 0 : G.cur); };
  H.A.lvTo = el => { G.playing = true; scene(+el.dataset.i); };
  const redraw = () => { if (G.mode === 'video') drawVideo(); else drawPlay(); };

  /* ---------- Bài tập ---------- */
  const hz = s => s.replace(/[^\u4e00-\u9fff]/g, '');
  const near = (a, b) => H.norm(a).slice(0, 9) === H.norm(b).slice(0, 9);
  /* Từ dài nhất trong câu có trong kho từ, để làm chỗ trống */
  function gaps(l) {
    const o = [], s = l.zh;
    for (let i = 0; i < s.length; i++) for (const n of [4, 3, 2]) { const w = H.WMAP.get(s.slice(i, i + n)); if (w && w.zh.length === n) { o.push({ w, i }); i += n - 1; break; } }
    return o.filter(g => g.w.zh.length < 4);   // cụm 4 chữ không đủ từ cùng độ dài để làm đáp án nhiễu
  }
  function makeQs() {
    const qs = [], other = ALL.flatMap(x => x.lines);
    const kinds = ['mean', 'fill', 'order'];
    G.lines.forEach((l, i) => {
      let k = kinds[i % 3]; const gp = gaps(l), n = hz(l.zh).length;
      if (k === 'order' && (n < 3 || n > 9)) k = 'fill';
      if (k === 'fill' && !gp.length) k = 'mean';
      if (k === 'mean') {
        const o = [l]; for (const x of shuffle(other)) { if (o.length > 2) break; if (!o.some(y => near(x.vi, y.vi))) o.push(x); }
        qs.push({ k, l, opts: shuffle(o).map(x => ({ t: x.vi, ok: x === l })) });
      } else if (k === 'fill') {
        const g = rnd(gp), o = [g.w], m = x => H.norm(x.vi.replace(/\(.*?\)/g, ''));
        for (const x of shuffle(H.WORDS.filter(w => w.zh.length === g.w.zh.length && /^HSK[12]$/.test(H.UMAP.get(w.u).hskEstimate)))) { if (o.length > 3) break; if (!o.some(y => y.zh === x.zh || m(y) === m(x) || H.norm(y.py) === H.norm(x.py)) && !l.zh.includes(x.zh)) o.push(x); }
        qs.push({ k, l, g, opts: shuffle(o).map(x => ({ zh: x.zh, py: x.py, ok: x === g.w })) });
      } else {
        const c = hz(l.zh).split(''); let b = shuffle(c); for (let t = 0; t < 9 && b.join('') === c.join(''); t++) b = shuffle(c);
        qs.push({ k, l, bank: b, built: [] });
      }
      if (l.step) qs.push({ k: 'reply', l, opts: shuffle(l.step.opts).map(x => ({ zh: x.zh, py: x.py, vi: x.vi, ok: !!x.ok })) });
    });
    return qs;
  }
  H.A.lsQuiz = () => {
    hush();
    G = Object.assign({}, G, { mode: 'quiz', playing: false, n: 0, ok: 0, sel: null, checked: false, miss: [] }); G.qs = makeQs();
    H.showOv(`${head('', '')}<div class="ov-body" id="lsB"></div><div class="ov-foot" id="lsF"></div>`);
    $('#ov .ov-title').outerHTML = `<div class="progress"><i id="lsP"></i></div>${PYB}`;
    H.syncTop(); drawQ(); hear();
  };
  const hear = r => play(G.qs[G.n].l, r || 1);
  H.A.lsHear = el => hear(+el.dataset.r);
  const T = { mean: 'Nghe và chọn nghĩa đúng', fill: 'Nghe và điền từ còn thiếu', order: 'Nghe và xếp lại câu', reply: 'Nghe câu hỏi, chọn câu trả lời phù hợp' };
  function drawQ() {
    const q = G.qs[G.n], c = G.checked;
    $('#lsP').style.width = G.n / G.qs.length * 100 + '%';
    const zh = o => `<span class="font-zh">${esc(o.zh)}</span>${H.py(o.py) ? `<small>${H.py(o.py)}</small>` : ''}`;
    let b = `<h3 class="q-h">${T[q.k]}</h3><div class="ls-ask"><button class="spk" data-act="lsHear" data-r="1" aria-label="Nghe">🔊</button><button class="btn btn-out" data-act="lsHear" data-r="0.7">🐢 Nghe chậm</button></div>`;
    if (q.k === 'fill') b += `<div class="ls-gap font-zh">${esc(q.l.zh.slice(0, q.g.i))}<u>${c ? esc(q.g.w.zh) : '　'.repeat(q.g.w.zh.length)}</u>${esc(q.l.zh.slice(q.g.i + q.g.w.zh.length))}</div>`;
    if (q.k === 'order') b += `<div class="slot">${q.built.map((x, i) => `<button class="chip-w font-zh" data-act="lsUn" data-i="${i}">${q.bank[x]}</button>`).join('')}</div><div class="bank">${q.bank.map((x, i) => `<button class="chip-w font-zh ${q.built.includes(i) ? 'used' : ''}" data-act="lsPut" data-i="${i}">${x}</button>`).join('')}</div>`;
    else b += `<div class="ls-opts ${q.k === 'fill' ? 'two' : ''}">${q.opts.map((o, i) => `<button class="gm-opt ${c ? (o.ok ? 'ok' : G.sel === i ? 'bad' : 'dis') : ''}" data-act="lsAns" data-i="${i}">${o.t ? esc(o.t) : zh(o)}</button>`).join('')}</div>`;
    $('#lsB').innerHTML = b;
    const f = $('#lsF');
    if (!c) { f.className = 'ov-foot'; f.innerHTML = q.k === 'order' ? `<button class="btn btn-primary btn-full" data-act="lsCheck" ${q.built.length === q.bank.length ? '' : 'disabled'}>KIỂM TRA</button>` : '<div class="muted small center">Chọn một đáp án</div>'; return; }
    const a = q.k === 'reply' ? q.opts.find(o => o.ok) : null, show = x => `<div class="fb-d"><span class="font-zh">${esc(x.zh)}</span> • ${H.pyH(x.py)}<br>${esc(x.vi)}</div>`;
    f.className = 'ov-foot ' + (G.right ? 'correct' : 'wrong');
    f.innerHTML = `<div class="fb ${G.right ? 'ok' : 'err'}">${G.right ? '🎉 Chính xác!' : '❌ Chưa đúng'}${show(q.l)}${a ? show(a) : ''}</div><button class="btn btn-primary btn-full" data-act="lsNext">TIẾP TỤC</button>`;
  }
  function mark(ok) {
    G.checked = true; G.right = ok; if (ok) G.ok++; else { H.buzz(); if (!G.miss.includes(G.qs[G.n].l)) G.miss.push(G.qs[G.n].l); }
    H.sfx(ok ? 'ok' : 'err'); drawQ();
  }
  H.A.lsAns = el => { if (!G || G.checked) return; G.sel = +el.dataset.i; mark(G.qs[G.n].opts[G.sel].ok); };
  H.A.lsPut = el => { const q = G.qs[G.n], i = +el.dataset.i; if (G.checked || q.built.includes(i)) return; q.built.push(i); H.sfx('tap'); drawQ(); };
  H.A.lsUn = el => { if (G.checked) return; G.qs[G.n].built.splice(+el.dataset.i, 1); drawQ(); };
  H.A.lsCheck = () => { const q = G.qs[G.n]; if (!G.checked && q.built.length === q.bank.length) mark(q.built.map(i => q.bank[i]).join('') === hz(q.l.zh)); };
  H.A.lsNext = () => {
    if (!G || !G.checked) return;
    G.n++; G.checked = false; G.sel = null;
    if (G.n < G.qs.length) { drawQ(); $('#lsB').scrollTop = 0; return hear(); }
    hush();
    const pc = Math.round(G.ok / G.qs.length * 100), xp = Math.round(pc / 10), i = G.i;
    S.ls = S.ls || {}; S.ls[G.d.id] = Math.max(S.ls[G.d.id] || 0, pc);
    if (xp) H.addXp(xp); else H.save();
    H.sfx(pc >= 50 ? 'win' : 'err'); G.mode = 'end';
    H.showOv(`${head('📻 ' + esc(G.d.title))}<div class="ov-body center"><div class="gm-ico">${pc === 100 ? '🏆' : pc >= 50 ? '🎉' : '💪'}</div><h2>${pc === 100 ? 'Hoàn hảo!' : 'Xong bài nghe!'}</h2>
      <div class="fin-stats"><div><b>${G.ok}/${G.qs.length}</b><span>Câu đúng</span></div><div><b>${pc}%</b><span>Chính xác</span></div><div><b>+${xp}</b><span>XP</span></div></div>
      ${G.miss.length ? `<h3 class="h3 gm-left">Nghe lại (${G.miss.length})</h3>${G.miss.map((l, k) => `<div class="gm-miss"><button class="btn btn-out btn-sm" data-act="lsMiss" data-i="${k}" aria-label="Nghe">🔊</button><div><span class="font-zh">${esc(l.zh)}</span> • ${H.pyH(l.py)}<br>${esc(l.vi)}</div></div>`).join('')}` : ''}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="lsOpen" data-i="${i}">🔄 NGHE LẠI BÀI NÀY</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="lsMenu">CHỌN BÀI KHÁC</button></div>`);
  };
  H.A.lsMiss = el => play(G.miss[+el.dataset.i], 1);

  document.addEventListener('visibilitychange', () => { if (document.hidden && G) { if (G.playing) stopAll(); else hush(); } });
  const old = H.refreshOv;
  H.refreshOv = () => { if (G && $('#lsB')) { if (G.mode === 'play') drawPlay(); else if (G.mode === 'video') drawVideo(); else if (G.mode === 'quiz') drawQ(); } else if (old) old(); };
  H._LS = { get G() { return G; }, au, ALL, ready, person };
})();
