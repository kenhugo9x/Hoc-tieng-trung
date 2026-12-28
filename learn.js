/* ===== HỌC: lộ trình, bài học, ôn tập SRS, ghép cặp, hội thoại, luyện nghe/thanh điệu ===== */
(function () {
  'use strict';
  const { $, $$, esc, rnd, shuffle, S } = H;
  let ovMode = null; // lesson | review | match | dialog | finish | menu

  /* ---------- Danh sách bài học ---------- */
  const LES = [];
  UNITS.forEach(u => {
    const n = u.words.length, k = Math.ceil(n / 6), base = Math.floor(n / k), ex = n % k;
    let p = 0;
    for (let i = 0; i < k; i++) {
      const sz = base + (i < ex ? 1 : 0);
      LES.push({ id: u.id + '-w' + (i + 1), u, kind: 'w', title: k > 1 ? 'Từ vựng ' + (i + 1) : 'Từ vựng', ico: '📖', words: u.words.slice(p, p + sz) });
      p += sz;
    }
    LES.push({ id: u.id + '-s', u, kind: 's', title: 'Mẫu câu', ico: '💬', sents: u.sents });
    LES.push({ id: u.id + '-t', u, kind: 't', title: 'Kiểm tra', ico: '🏆' });
  });
  LES.forEach((l, i) => l.idx = i);
  /* Nhãn HSK ước lượng cho nội dung có sẵn (không bịa nội dung cho bậc chưa có). Mốc mềm sau mỗi 15 bài trong từng nhóm. */
  H.LESSONS_PER_HSK_MILESTONE = 15;
  const hskOf = u => /^h\d_/.test(u.id) ? +u.id[1] : /^u[1-6]$/.test(u.id) ? 1 : /^u\d+$/.test(u.id) ? 2 : /^n[1-8]$/.test(u.id) ? 3 : 4;
  const bandOf = h => h <= 3 ? 'HSK_1_3' : h <= 6 ? 'HSK_4_6' : 'HSK_7_9';
  const BANDS = [['HSK_1_3', 'HSK 1–3'], ['HSK_4_6', 'HSK 4–6'], ['HSK_7_9', 'HSK 7–9']];
  const bcount = {};
  UNITS.forEach(u => { u.hskEstimate = 'HSK' + (hskOf(u) === 7 ? '7–9' : hskOf(u)); u.levelBand = bandOf(hskOf(u)); u.sourceType = 'community_collected'; });
  LES.forEach(l => { l.hskEstimate = l.u.hskEstimate; l.levelBand = l.u.levelBand; l.sourceType = 'community_collected'; bcount[l.levelBand] = (bcount[l.levelBand] || 0) + 1; l.bandOrd = bcount[l.levelBand]; });
  const isDone = l => S.done[l.id] != null;
  H.bandStats = () => BANDS.map(([k, t]) => {
    const ls = LES.filter(l => l.levelBand === k), d = ls.filter(isDone).length, M = H.LESSONS_PER_HSK_MILESTONE;
    return { k, t, done: d, actualCount: ls.length, isPartialPool: ls.length < 3 * M, milestones: Math.floor(d / M) };
  });
  const bandCard = () => {
    const st = H.bandStats(), got = [].concat.apply([], st.map(b => Array.from({ length: b.milestones }, (_, i) => b.k + ':' + (i + 1))));
    if (JSON.stringify(got) !== JSON.stringify(S.unlockedMilestones || [])) { S.unlockedMilestones = got; S.updatedAt = Date.now(); H.save(); }
    return `<div class="card"><h3>Tiến độ theo bậc <small>(HSK ước lượng)</small></h3>${st.map(b => `<div style="margin:8px 0"><div class="goal-row"><span>${b.t}</span><span>${b.actualCount ? b.done + ' / ' + b.actualCount + ' bài' : 'Đang cập nhật'}</span></div>
      <div class="goal-track"><div class="goal-fill" style="width:${b.actualCount ? Math.round(b.done / b.actualCount * 100) : 0}%"></div></div>
      <div class="muted small">${b.actualCount ? '🏁 Mốc ' + b.milestones + ' (mỗi ' + H.LESSONS_PER_HSK_MILESTONE + ' bài)' + (b.isPartialPool ? ' • đang cập nhật thêm' : '') : ''}</div></div>`).join('')}</div>`;
  };
  // Chặng bổ sung (u.extra, hsk.js) không khóa lại chặng cũ: bài cũ vẫn mở nếu bài cũ liền trước đã xong
  const prevCore = l => { let i = l.idx - 1; while (i >= 0 && LES[i].u.extra) i--; return LES[i]; };
  // Chặng u.late (hsk-bs.js) thêm sau vào cuối cấp: không khóa chặng kế tiếp, không kéo "Tiếp tục" của người đã học xa hơn quay lại
  const prevOld = l => { let i = l.idx - 1; while (i > 0 && LES[i].u.late) i--; return LES[i]; };
  const unlocked = l => isDone(l) || ((l.idx === 0 || isDone(LES[l.idx - 1]) || (!l.u.late && isDone(prevOld(l))) || (!l.u.extra && isDone(prevCore(l)))) && (H.full() || l.idx < H.TRIAL));
  // Người đã học qua chặng bổ sung thì "Tiếp tục" vẫn ở chỗ đang học, không bị kéo lùi
  const currentLesson = () => {
    const f = LES.find(l => !isDone(l) && !(l.u.late && LES.some(x => x.idx > l.idx && isDone(x)))) || LES.find(l => !isDone(l));
    if (!f || !f.u.extra || !LES.some(l => l.idx > f.idx && !l.u.extra && isDone(l))) return f;
    return LES.find(l => !l.u.extra && !isDone(l)) || f;
  };
  H.LES = LES; H._L = () => L;

  /* ---------- Tab HỌC ---------- */
  H.views.learn = function () {
    H.syncTop();
    const cur = currentLesson();
    const pct = Math.min(100, Math.round(S.dailyXp / S.goal * 100));
    let h = `<div class="card home-top">
      <div class="goal-bar"><span style="font-size:20px">🎯</span><div style="flex:1">
        <div class="goal-row"><span>Mục tiêu hôm nay</span><span style="color:var(--secondary)">${S.dailyXp} / ${S.goal} XP</span></div>
        <div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div></div></div>
      <div class="panda-box" data-act="tip"><div class="panda-emoji">🐼</div><div class="panda-text">${esc(rnd(TIPS))}</div></div>
      ${H.full() ? '' : '<div class="trial-bar">🎁 Bạn đang ở chế độ <b>trải nghiệm</b> (chỉ ' + H.TRIAL + ' bài đầu). Tạo tài khoản và đồng ý điều khoản để học đầy đủ.<button class="btn btn-primary btn-sm" data-act="trialUp">Tạo tài khoản</button></div>'}
      ${cur ? `<button class="btn btn-primary btn-full cta" data-act="lesson" data-id="${cur.id}">▶ Tiếp tục: ${esc(cur.u.title)} • ${esc(cur.title)}</button>` : '<div class="panda-box"><div class="panda-emoji">🏆</div><div class="panda-text">Bạn đã hoàn thành toàn bộ lộ trình! Hãy ôn tập SRS mỗi ngày để nhớ lâu nhé.</div></div>'}</div>
      ${H.levelBanner ? H.levelBanner() : ''}
      ${bandCard()}
      <details class="quick-box"><summary class="quick-title">⚡ Phản xạ nhanh <small>chạm để nghe</small></summary>
        <div class="quick-row">${PHRASES.map((p, i) => `<button class="quick-btn" data-act="phrase" data-i="${i}">${p.ico} ${esc(p.label)}</button>`).join('')}</div></details>`;
    $('#tab-learn').innerHTML = h + '<div id="roadmap"></div>';
    drawRoad();
  };

  /* Lộ trình gom theo cấp HSK: mỗi lần mở một cấp, trong cấp chỉ bung bài của chặng đang học hoặc chặng người dùng chạm vào */
  const lvOf = u => hskOf(u), lvName = n => n === 7 ? 'HSK 7–9' : 'HSK ' + n;
  const LV = [...new Set(UNITS.map(lvOf))].sort((a, b) => a - b);
  const LS = new Map(UNITS.map(u => [u, []])); LES.forEach(l => LS.get(l.u).push(l));
  let openLv = 0, openU = {}, curU = '';   // openLv: 0 = thu gọn hết (mặc định khi mở app), chạm vào cấp nào thì mở cấp đó
  H.hskLevels = () => LV.map(n => ({ n, t: lvName(n), units: UNITS.filter(u => lvOf(u) === n) }));
  function drawRoad() {
    const box = $('#roadmap'); if (!box) return;
    const cur = currentLesson(), cu = cur ? cur.u : null;
    if (cu && cu.id !== curU) { curU = cu.id; openU = { [cu.id]: true }; if (openLv) openLv = lvOf(cu); }   // sang chặng mới: nếu đang mở thì mở đúng chỗ đang học, đang thu gọn thì giữ nguyên
    const lv = openLv;
    const no = new Map(UNITS.map((u, i) => [u, i + 1]));
    box.innerHTML = H.hskLevels().map(L => {
      const on = L.n === lv;
      return `<button class="lv-head ${on ? 'on' : ''}" id="lv-${L.n}" data-act="lvOpen" data-n="${L.n}" aria-expanded="${on}"><span><b>${L.t}</b>${cu && lvOf(cu) === L.n ? ' <i>đang học</i>' : ''}</span><span class="lv-ar">${on ? '▾' : '▸'}</span></button>` + (on ? L.units.map(u => unitHtml(u, no.get(u), cur)).join('') : '');
    }).join('');
  }
  function unitHtml(u, no, cur) {
    const ls = LS.get(u), dn = ls.filter(isDone).length, on = !!openU[u.id];
    let h = `<div class="unit-banner" id="unit-${u.id}" style="--c:${u.color}" data-act="unitOpen" data-id="${u.id}" role="button" tabindex="0" aria-expanded="${on}"><div><h2>Chặng ${no}: ${esc(u.title)}${u.isNew ? ' 🆕' : ''}</h2></div><div class="ub-r"><span>${dn === ls.length ? '✅ ' : ''}${dn}/${ls.length}</span><b>${u.ico}</b><span>${on ? '▾' : '▸'}</span></div></div>`;
    if (!on) return h;
    h += '<div class="path">';
    ls.forEach(l => {
      const off = [0, -34, -52, -34, 0, 34, 52, 34][l.idx % 8];
      const st = isDone(l) ? 'done' : (unlocked(l) ? (l === cur ? 'current' : 'open') : 'locked');
      h += `<div class="node-wrap${st === 'current' ? ' has-tip' : ''}" style="transform:translateX(${off}px)">
          ${st === 'current' ? '<div class="start-tip">BẮT ĐẦU</div>' : ''}
          <button class="node ${st} ${l.kind === 't' ? 'test' : ''}" data-act="lesson" data-id="${l.id}" aria-label="${esc(u.title + ' ' + l.title)}">${st === 'done' ? '✅' : st === 'locked' ? '🔒' : l.ico}</button>
          <div class="node-label">${esc(l.title)}</div></div>`;
      if (l.bandOrd % H.LESSONS_PER_HSK_MILESTONE === 0) h += `<div class="muted small center" style="margin:6px 0">🏁 Mốc ${l.bandOrd} bài (${BANDS.find(b => b[0] === l.levelBand)[1]})</div>`;
    });
    return h + '</div>';
  }
  H.A.lvOpen = el => {
    const n = +el.dataset.n, was = el.getAttribute('aria-expanded') === 'true';
    openLv = was ? 0 : n; drawRoad();
    const e = $('#lv-' + n); if (e) e.scrollIntoView({ block: 'start' });
  };
  H.A.unitOpen = el => { const id = el.dataset.id; openU[id] = !openU[id]; drawRoad(); };
  H.showUnit = id => { const u = UNITS.find(x => x.id === id); if (!u) return; openLv = lvOf(u); openU[id] = true; drawRoad(); };
  H.pathState = () => ({ cur: (currentLesson() || {}).id, open: LES.filter(unlocked).map(l => l.id) });

  H.A.tip = () => H.views.learn();
  H.A.phrase = el => { const p = PHRASES[+el.dataset.i]; H.speak(p.zh, 0.88); H.toast('🔊 ' + p.zh); };
  H.A.lesson = el => {
    const l = LES.find(x => x.id === el.dataset.id);
    if (!l) return;
    if (!H.full() && l.idx >= H.TRIAL && !isDone(l)) return H.A.trialUp(true);
    if (!unlocked(l)) return H.toast('🔒 Hãy hoàn thành bài trước đó nhé!');
    H.tickHearts();
    if (S.hearts <= 0) return heartsOut();
    const rs = (S.resume || {})[l.id];
    if (rs && rs.q && rs.i > 0 && rs.i < rs.q.length) {   // đang học dở: học tiếp từ chỗ đã dừng
      startSession({ title: l.u.title + ' • ' + l.title, qs: rs.q, def: l, resume: rs });
      H.toast('▶️ Học tiếp từ câu ' + (rs.i + 1) + '/' + rs.q.length);
    } else startSession({ title: l.u.title + ' • ' + l.title, qs: genLesson(l), def: l });
    if (l.kind !== 'w' && H.preVoice) H.preVoice(l.u.sents.map(s => s.zh));   // tải trước MP3 câu mẫu của chặng
  };

  /* ---------- Sinh câu hỏi ---------- */
  function distract(w, pl, n = 3) {
    // Từ trong hsk.js có nhiều từ gần nghĩa (那儿/那里, 病/生病…): không đưa làm đáp án nhiễu cho nhau
    const mean = x => x.vi.replace(/\(.*?\)/g, '').toLowerCase().split(/[\/,]/).map(t => t.trim()).filter(Boolean), mw = mean(w), hx = x => /^h\d_/.test(x.u);
    const ok = x => x.zh !== w.zh && x.vi !== w.vi && x.py !== w.py && !((hx(w) || hx(x)) && mean(x).some(t => mw.includes(t)));
    let c = shuffle(pl.filter(ok));
    if (c.length < n) c = c.concat(shuffle(H.WORDS.filter(x => ok(x) && !c.includes(x))));
    return c.slice(0, n);
  }
  const mkQ = (t, w, pl) => ({ t, w, opts: shuffle([w, ...distract(w, pl)]) });
  function mkBuild(s, dir) {
    const u = H.UMAP.get(s.u);
    const others = [...new Set(u.sents.filter(x => x !== s).flatMap(x => x.t).filter(t => !s.t.includes(t)))];
    return { t: 'build', s, dir, bank: shuffle([...s.t, ...shuffle(others).slice(0, 2)]) };
  }
  const TY = ['pickvi', 'pickzh', 'listen'];
  function genLesson(l) {
    const qs = [], pl = l.u.words;
    if (l.kind === 'w') {
      const ws = l.words;
      for (let i = 0; i < ws.length; i += 3) {
        const ch = ws.slice(i, i + 3);
        ch.forEach(w => qs.push({ t: 'intro', it: w }));
        shuffle(ch).forEach((w, j) => qs.push(mkQ(TY[(i + j) % 3], w, pl)));
      }
      shuffle(ws).forEach((w, i) => qs.push(mkQ(TY[(i + 1) % 3], w, pl)));
      if (ws.length >= 4) qs.push({ t: 'match', ws: shuffle(ws).slice(0, 5) });
    } else if (l.kind === 's') {
      l.sents.forEach(s => { qs.push({ t: 'intro', it: { zh: s.zh, py: s.py, vi: s.vi, ico: '💬', sent: true } }); qs.push(mkBuild(s, 'vi')); });
      shuffle(l.sents).slice(0, 3).forEach(s => qs.push(mkBuild(s, 'listen')));
      qs.push({ t: 'speak', s: rnd(l.sents) });
    } else {
      const ws = shuffle(l.u.words).slice(0, 8), ss = shuffle(l.u.sents).slice(0, 3);
      const mix = ws.map((w, i) => mkQ(TY[i % 3], w, pl)).concat(ss.map((s, i) => mkBuild(s, i % 2 ? 'listen' : 'vi')));
      qs.push(...shuffle(mix));
      qs.push({ t: 'match', ws: shuffle(l.u.words).slice(0, 5) });
    }
    return qs;
  }

  /* ---------- Engine bài học ---------- */
  let L = null;
  function startSession(o) {
    L = Object.assign({ i: 0, passed: 0, bad: 0, t0: Date.now(), checked: false, sel: null, built: [], bank: null, advance: false, out: false }, o);
    L.q = o.qs.slice(); L.need = o.qs.length; L.weak = new Set();
    if (o.resume) { const r = o.resume; L.need = r.need; L.i = r.i; L.passed = r.passed; L.bad = r.bad; L.weak = new Set(r.weak || []); L.t0 = Date.now() - (r.el || 0); }
    ovMode = 'lesson';
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quit" aria-label="Thoát">✕</button>
      <div class="progress"><i id="lp"></i></div><button class="btn btn-out pybtn" data-act="togglePy"></button>
      ${o.practice ? '' : '<span class="pill hearts">❤️ <b id="lh"></b></span>'}</div>
      <div class="ov-body" id="lb"></div>
      <div class="ov-foot" id="lf"><div id="lfb" class="fb hidden"></div><button id="lbtn" class="btn btn-primary btn-full" data-act="lbtn"></button></div>`);
    H.syncTop();
    renderQ();
  }
  const optCls = (i, correct) => L.checked ? (correct ? 'ok' : (L.sel === i ? 'bad' : 'dis')) : (L.sel === i ? 'sel' : '');
  const spkBtn = (t, big) => `<button class="${big ? 'spk' : 'btn btn-out btn-sm'}" data-act="say" data-t="${esc(t)}" aria-label="Nghe">🔊</button>`;

  function renderQ() {
    const q = L.q[L.i];
    L.checked = false; L.sel = null; L.built = []; L.advance = false; L.spOk = false;
    L.bank = q.t === 'build' ? q.bank.map(t => ({ t, used: false })) : null;
    $('#lp').style.width = Math.round(L.passed / L.need * 100) + '%';
    $('#lf').className = 'ov-foot';
    $('#lfb').className = 'fb hidden';
    const btn = $('#lbtn');
    btn.disabled = !['intro', 'speak'].includes(q.t); btn.textContent = ['speak', 'intro'].includes(q.t) ? 'BỎ QUA' : 'KIỂM TRA';
    $('#lb').scrollTop = 0;
    drawQ();
    if (q.t === 'intro') H.speak(q.it.zh);
    else if (q.t === 'listen') H.speak(q.w.zh);
    else if (q.t === 'tone') H.speak(q.ch[q.ans]);
    else if (q.t === 'build' && q.dir === 'listen') H.speak(q.s.zh);
  }

  function drawQ() {
    const q = L.q[L.i], b = $('#lb');
    if (q.t === 'intro') {
      const it = q.it;
      b.innerHTML = `<h3 class="q-h">${it.sent ? 'Câu mới' : 'Từ mới'}</h3><div class="intro"><div class="intro-ico">${it.ico}</div>
        <div class="zh font-zh ${it.sent ? 'md' : 'xl'}">${esc(it.zh)}</div><div class="py">${H.pyH(it.py)}</div><div class="vi">${esc(it.vi)}</div>
        <div class="row"><button class="btn btn-out" data-act="say" data-t="${esc(it.zh)}">🔊 Nghe</button><button class="btn btn-out" data-act="say" data-t="${esc(it.zh)}" data-r="0.55">🐢 Chậm</button></div>
        <button class="btn btn-secondary" data-act="mic" data-t="${esc(it.zh)}">🎤 Đọc theo</button><div id="micOut" class="muted small">Bấm 🎤 và đọc to để kiểm tra phát âm</div></div>`;
    } else if (q.t === 'pickvi') {
      b.innerHTML = `<h3 class="q-h">Từ này nghĩa là gì?</h3><div class="prompt"><div class="zh font-zh lg">${esc(q.w.zh)}</div><div class="py">${H.py(q.w.py)}</div>${spkBtn(q.w.zh)}</div>
        <div class="opts">${q.opts.map((o, i) => `<button class="opt ${optCls(i, o.zh === q.w.zh)}" data-act="sel" data-i="${i}">${esc(o.vi)}</button>`).join('')}</div>`;
    } else if (q.t === 'pickzh') {
      b.innerHTML = `<h3 class="q-h">Chọn hình ảnh đúng cho nghĩa sau:</h3><div class="prompt"><div class="vi-big">${esc(q.w.vi)}</div></div>
        <div class="qgrid">${q.opts.map((o, i) => `<div class="qcard ${optCls(i, o.zh === q.w.zh)}" data-act="sel" data-i="${i}"><div class="big-emoji">${o.ico}</div><div class="zh font-zh">${esc(o.zh)}</div><div class="py">${H.py(o.py)}</div></div>`).join('')}</div>`;
    } else if (q.t === 'listen') {
      b.innerHTML = `<h3 class="q-h">Nghe và chọn từ đúng</h3><div class="prompt center">${spkBtn(q.w.zh, true)}<div><button class="btn btn-out" data-act="say" data-t="${esc(q.w.zh)}" data-r="0.55">🐢 Chậm</button></div></div>
        <div class="qgrid">${q.opts.map((o, i) => `<div class="qcard ${optCls(i, o.zh === q.w.zh)}" data-act="sel" data-i="${i}"><div class="zh font-zh">${esc(o.zh)}</div><div class="py">${H.py(o.py)}</div></div>`).join('')}</div>`;
    } else if (q.t === 'tone') {
      b.innerHTML = `<h3 class="q-h">Nghe và chọn thanh điệu đúng</h3><div class="prompt center">${spkBtn(q.ch[q.ans], true)}<div class="muted">Âm: <b>${esc(q.base)}</b></div></div>
        <div class="qgrid">${q.py.map((p, i) => `<div class="qcard ${optCls(i, i === q.ans)}" data-act="sel" data-i="${i}"><div class="zh">${H.pyH(p)}</div><div class="py muted">Thanh ${i + 1}</div></div>`).join('')}</div>`;
    } else if (q.t === 'build') {
      const listen = q.dir === 'listen';
      const tpy = t => t === '得' && /děi/i.test(q.s.py) ? 'děi' : H.pyOf(t);   // 得 đọc děi (phải) hay de (trợ từ) tùy câu
      b.innerHTML = `<h3 class="q-h">${listen ? 'Nghe và ghép lại câu' : 'Dịch sang tiếng Trung'}</h3>
        <div class="prompt ${listen ? 'center' : ''}">${listen ? spkBtn(q.s.zh, true) : `<div class="vi-big">${esc(q.s.vi)}</div>`}</div>
        <div class="slot">${L.built.map((bi, k) => `<button class="chip-w font-zh" data-act="unb" data-k="${k}">${esc(L.bank[bi].t)}${H.py(tpy(L.bank[bi].t)) ? `<small>${H.pyH(tpy(L.bank[bi].t))}</small>` : ''}</button>`).join('')}</div>
        <div class="bank">${L.bank.map((x, i) => `<button class="chip-w font-zh ${x.used ? 'used' : ''}" data-act="bnk" data-i="${i}">${esc(x.t)}${H.py(tpy(x.t)) ? `<small>${H.pyH(tpy(x.t))}</small>` : ''}</button>`).join('')}</div>`;
    } else if (q.t === 'match') {
      b.innerHTML = `<h3 class="q-h">Chạm để ghép chữ Hán với nghĩa</h3><div id="mbox"></div>`;
      mountMatch($('#mbox'), q.ws, () => { L.checked = true; L.advance = true; $('#lf').className = 'ov-foot correct'; $('#lbtn').disabled = false; $('#lbtn').textContent = 'TIẾP TỤC'; H.sfx('ok'); },
        () => { L.bad++; S.bad++; });
    } else if (q.t === 'speak') {
      b.innerHTML = `<h3 class="q-h">Luyện nói – đọc to câu sau</h3><div class="speak-card"><div class="zh font-zh md">${esc(q.s.zh)}</div><div class="py">${H.pyH(q.s.py)}</div><div class="vi">${esc(q.s.vi)}</div>
        <button class="btn btn-secondary mic" data-act="mic" data-t="${esc(q.s.zh)}">🎤</button><div id="micOut" class="muted">Bấm 🎤 và đọc to câu trên để chấm thanh điệu</div>
        <button class="btn btn-out" data-act="say" data-t="${esc(q.s.zh)}">🔊 Nghe mẫu</button></div>`;
    }
  }

  H.A.sel = el => { if (L.checked) return; L.sel = +el.dataset.i; $('#lbtn').disabled = false; H.sfx('tap'); drawQ(); };
  H.A.bnk = el => { if (L.checked) return; const i = +el.dataset.i; if (L.bank[i].used) return; L.bank[i].used = true; L.built.push(i); H.speak(L.bank[i].t); $('#lbtn').disabled = false; drawQ(); };
  H.A.unb = el => { if (L.checked) return; const k = +el.dataset.k; L.bank[L.built[k]].used = false; L.built.splice(k, 1); if (!L.built.length) $('#lbtn').disabled = true; drawQ(); };
  H.A.lbtn = () => {
    if (!L) return;
    const q = L.q[L.i];
    if (q.t === 'speak' || q.t === 'intro') {   // từ/câu mới + câu luyện nói: chưa đọc đạt mà bỏ qua thì đưa về cuối bài để đọc lại (1 lần)
      if (q.t === 'intro') { if (L.spOk) L.weak.delete(q.it.zh); else L.weak.add(q.it.zh); }
      if (L.spOk || q.again) L.advance = true;
      else { L.advance = false; q.again = true; L.q.push(q); H.toast('🔁 Chưa đọc đạt — sẽ quay lại cuối bài để bạn đọc lại'); }
      return next();
    }
    if (q.t === 'match') { if (L.checked) next(); return; }
    if (!L.checked) check(); else next();
  };

  function check() {
    const q = L.q[L.i];
    let ok = false, detail = '', say = '';
    if (q.t === 'build') {
      if (!L.built.length) return;
      ok = L.built.map(i => L.bank[i].t).join('') === q.s.t.join('');
      detail = `<span class="font-zh">${esc(q.s.zh)}</span> • ${H.pyH(q.s.py)}<br>${esc(q.s.vi)}`; say = q.s.zh;
    } else {
      if (L.sel == null) return;
      if (q.t === 'tone') { ok = L.sel === q.ans; detail = `${esc(q.ch[q.ans])} • ${H.pyH(q.py[q.ans])}`; say = q.ch[q.ans]; }
      else { ok = q.opts[L.sel].zh === q.w.zh; detail = `<span class="font-zh">${esc(q.w.zh)}</span> • ${H.pyH(q.w.py)} • ${esc(q.w.vi)}`; say = q.w.zh; }
    }
    L.checked = true; L.advance = ok;
    $('#lf').className = 'ov-foot ' + (ok ? 'correct' : 'wrong');
    const fb = $('#lfb'); fb.className = 'fb ' + (ok ? 'ok' : 'err');
    fb.innerHTML = (ok ? '🎉 Chính xác!' : '❌ Đáp án đúng:') + `<div class="fb-d">${detail}</div>`;
    $('#lbtn').textContent = 'TIẾP TỤC';
    H.sfx(ok ? 'ok' : 'err');
    if (ok) S.ok++;
    else {
      S.bad++; L.bad++; L.q.push(q); H.buzz();
      $('#lb').classList.add('shake'); setTimeout(() => { const b = $('#lb'); b && b.classList.remove('shake'); }, 400);
      if (!L.practice) { H.loseHeart(); if (S.hearts <= 0) L.out = true; }
    }
    drawQ();
    const at = L, idx = L.i;
    setTimeout(() => { if (L === at && L.i === idx && L.checked) H.speak(say); }, 250);
    H.save();
  }

  function next() {
    if (L.advance) L.passed++;
    if (L.out) { ovMode = null; H.hideOv(); return heartsOut(); }
    L.i++;
    if (L.i >= L.q.length) finishSession(); else { saveResume(); renderQ(); }
  }
  function saveResume() {   // lưu tiến độ bài đang học để thoát ra vào lại không phải học từ đầu
    if (!L || !L.def || L.practice) return;
    try { S.resume = S.resume || {}; S.resume[L.def.id] = { q: JSON.parse(JSON.stringify(L.q)), i: L.i, passed: L.passed, bad: L.bad, need: L.need, weak: [...L.weak], el: Date.now() - L.t0 }; H.save(); } catch (e) { }
  }

  H.A.quit = () => {
    if (ovMode === 'lesson' && L && L.i > 0) {
      H.modal('<h3>Thoát bài học?</h3><p class="muted">Tiến độ được lưu, lần sau bạn học tiếp từ chỗ này.</p><button class="btn btn-primary btn-full" data-act="closeModal">Ở LẠI HỌC</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="quitNow">THOÁT</button>');
    } else H.A.quitNow();
  };
  H.A.quitNow = () => { H.closeModal(); stopMatchTimer(); ovMode = null; H.hideOv(); H.rerender(); };

  function fmtTime(ms) { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function showFinish(o) {
    ovMode = 'finish';
    H.showOv(`<div class="fin"><div class="fin-ico">${o.ico || '🎉'}</div><h2>${esc(o.title || 'Hoàn thành!')}</h2>${o.sub ? `<p class="muted">${esc(o.sub)}</p>` : ''}
      <div class="fin-stats"><div><b>+${o.xp}</b><span>XP</span></div><div><b>${o.acc}%</b><span>Chính xác</span></div><div><b>${o.time}</b><span>Thời gian</span></div></div>
      <button class="btn btn-primary btn-full" data-act="finClose">TIẾP TỤC</button></div>`);
    H.sfx('win');
  }
  H.A.finClose = () => { ovMode = null; H.hideOv(); H.rerender(); };

  function finishSession() {
    const scored = L.need - L.q.slice(0, L.need).filter(q => q.t === 'intro').length;
    const acc = Math.max(0, Math.round(100 * scored / (scored + L.bad)));
    const time = fmtTime(Date.now() - L.t0);
    let xp = 0, sub = '';
    if (L.def) {
      const first = !isDone(L.def);
      xp = (first ? 12 : 6) + (L.bad === 0 ? 5 : 0);
      S.done[L.def.id] = Math.max(S.done[L.def.id] || 0, acc);
      S.lessons++;
      const gem = first ? (L.bad === 0 ? 8 : 4) : 1; S.gems += gem;
      if (S.resume) delete S.resume[L.def.id];
      let weakN = 0; L.weak.forEach(zh => { if (H.WMAP.has(zh)) { H.srsAdd(zh); weakN++; } });   // chỉ đưa vào Ôn tập những từ chưa đọc đạt
      sub = `+${gem} 💎` + (L.def.kind === 't' ? ' • Hoàn thành chặng!' : '') + (weakN ? ` • ${weakN} từ chưa đọc đạt đã thêm vào Ôn tập` : '');
    } else xp = L.xpFn ? L.xpFn(acc, L.bad) : 8;
    H.addXp(xp);
    showFinish({ xp, acc, time, sub, title: L.bad === 0 ? 'Hoàn hảo! 🌟' : 'Hoàn thành!' });
    L = null;
  }

  function heartsOut() {
    H.modal(`<h3>💔 Hết tim rồi!</h3><p class="muted">Tim hồi 1 cái mỗi 10 phút (còn khoảng <b>${H.heartEta()} phút</b>). Bạn cũng có thể:</p>
      <button class="btn btn-primary btn-full" data-act="refill" ${S.gems < 30 ? 'disabled' : ''}>HỒI ĐẦY TIM (30 💎) — bạn có ${S.gems}</button>
      <button class="btn btn-secondary btn-full" style="margin-top:8px" data-act="goPractice">ÔN TẬP ĐỂ NHẬN +1 ❤️</button>
      <button class="btn btn-out btn-full" style="margin-top:8px" data-act="closeModal">ĐỂ SAU</button>`);
    H.rerender();
  }
  H.A.refill = () => { if (S.gems < 30) return; S.gems -= 30; S.hearts = 5; S.heartTs = 0; H.save(); H.closeModal(); H.toast('❤️ Đã hồi đầy tim!'); H.rerender(); };
  H.A.goPractice = () => { H.closeModal(); H.go('practice'); };

  /* ---------- Ghép cặp (dùng chung) ---------- */
  function mountMatch(box, ws, onDone, onMistake) {
    const L1 = shuffle(ws.map(w => ({ w }))), R1 = shuffle(ws.map(w => ({ w })));
    let sel = null, n = 0;
    const draw = () => {
      const c = (x, side, i) => `${x.m ? 'm' : ''} ${x.bad ? 'bad' : ''} ${sel && sel.s === side && sel.i === i ? 'sel' : ''}`;
      box.innerHTML = `<div class="match"><div class="col">${L1.map((x, i) => `<button class="mcard ${c(x, 'L', i)}" data-m="L${i}"><span class="font-zh zh">${esc(x.w.zh)}</span><small>${H.py(x.w.py)}</small></button>`).join('')}</div>
        <div class="col">${R1.map((x, i) => `<button class="mcard ${c(x, 'R', i)}" data-m="R${i}"><span>${x.w.ico} ${esc(x.w.vi)}</span></button>`).join('')}</div></div>`;
    };
    box.onclick = e => {
      const b = e.target.closest('[data-m]'); if (!b) return;
      const s = b.dataset.m[0], i = +b.dataset.m.slice(1), item = (s === 'L' ? L1 : R1)[i];
      if (item.m) return;
      if (s === 'L') H.speak(item.w.zh);
      if (!sel || sel.s === s) { sel = { s, i }; return draw(); }
      const prev = (sel.s === 'L' ? L1 : R1)[sel.i];
      if (prev.w.zh === item.w.zh) {
        prev.m = item.m = true; n++; sel = null; H.sfx('ok'); draw();
        if (n >= ws.length) onDone();
      } else {
        H.sfx('err'); H.buzz(); prev.bad = item.bad = true; sel = null; draw(); onMistake && onMistake();
        setTimeout(() => { prev.bad = item.bad = false; if (box.isConnected) draw(); }, 450);
      }
    };
    draw();
  }

  let mTimer = null, mSec = 0;
  const stopMatchTimer = () => { clearInterval(mTimer); mTimer = null; };
  H.A.openMatch = () => {
    stopMatchTimer(); mSec = 0; ovMode = 'match';
    const lr = H.learned(), pool = lr.length >= 5 ? lr : H.WORDS;
    const ws = shuffle(pool).slice(0, 5);
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quit">✕</button><div class="ov-title">🎮 Ghép cặp thần tốc</div><button class="btn btn-out pybtn" data-act="togglePy"></button><span class="pill gems">⏱️ <b id="mt">0s</b></span></div>
      <div class="ov-body"><div id="mbox"></div></div><div class="ov-foot" id="mf"><button class="btn btn-primary btn-full" data-act="openMatch">🔄 ĐỔI BỘ TỪ MỚI</button></div>`);
    H.syncTop();
    let bad = 0;
    mountMatch($('#mbox'), ws, () => {
      stopMatchTimer(); const xp = mSec < 30 ? 10 : 6; H.addXp(xp); H.sfx('win'); $('#mf').className = 'ov-foot correct';
      H.toast(`🎉 Xong trong ${mSec}s! +${xp} XP`);
    }, () => bad++);
    mTimer = setInterval(() => { mSec++; const e = $('#mt'); if (e) e.textContent = mSec + 's'; else stopMatchTimer(); }, 1000);
  };

  /* ---------- Ôn tập SRS (flashcard) ---------- */
  let R = null;
  H.A.review = () => {
    const due = H.due();
    if (!H.learned().length) return H.toast('Hãy hoàn thành bài từ vựng đầu tiên để có từ ôn tập nhé!');
    let list = due;
    if (!list.length) list = shuffle(H.learned()).slice(0, 10), H.toast('Chưa có từ đến hạn – ôn thêm ngẫu nhiên 10 từ.');
    R = { q: list.slice(0, 15).map(w => ({ w, mode: Math.random() < 0.5 ? 'zh' : 'vi' })), i: 0, flip: false, n: 0, t0: Date.now(), fail: 0 };
    R.n = R.q.length; ovMode = 'review';
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quit">✕</button><div class="progress"><i id="rp"></i></div><button class="btn btn-out pybtn" data-act="togglePy"></button></div>
      <div class="ov-body" id="rb"></div><div class="ov-foot" id="rf"></div>`);
    H.syncTop(); drawReview();
  };
  function drawReview() {
    if (!R) return;
    if (R.i >= R.q.length) {
      const acc = Math.max(0, Math.round(100 * R.n / (R.n + R.fail))), xp = Math.max(5, R.n * 2);
      if (S.hearts < 5) { S.hearts++; }
      H.addXp(xp);
      const t = fmtTime(Date.now() - R.t0); R = null;
      return showFinish({ xp, acc, time: t, title: 'Ôn tập xong!', ico: '🧠', sub: '+1 ❤️ nhờ ôn tập' });
    }
    const c = R.q[R.i], w = c.w;
    $('#rp').style.width = Math.round(R.i / R.q.length * 100) + '%';
    const ex = H.SENTS.find(s => s.zh.includes(w.zh));
    const pad = `<div class="pad-wrap"><div class="pad-guide font-zh ${c.mode === 'zh' ? '' : 'off'}">${esc(w.zh)}</div><canvas id="rpad"></canvas></div>
      <div class="row"><button class="btn btn-out" data-act="padClear">🔄 Xoá nét</button><button class="btn btn-secondary" data-act="mic" data-t="${esc(w.zh)}">🎤 Đọc</button></div><div id="micOut" class="muted small"></div>`;
    const front = c.mode === 'zh'
      ? `<div class="zh font-zh xl">${esc(w.zh)}</div><div class="py">${H.py(w.py)}</div><button class="spk" data-act="say" data-t="${esc(w.zh)}">🔊</button><div class="muted">Nghĩa là gì? Có thể chép lại chữ vào khung dưới ✍️</div>${pad}`
      : `<div class="intro-ico">${w.ico}</div><div class="vi-big">${esc(w.vi)}</div><div class="muted">✍️ Viết chữ Hán vào khung, dùng bút cảm ứng sẽ đẹp hơn (hoặc 🎤 đọc to), rồi bấm Hiện đáp án</div>${pad}`;
    const back = `<div class="rv-back"><div class="zh font-zh xl">${esc(w.zh)}</div><div class="py">${H.pyH(w.py)}</div><div class="vi">${w.ico} ${esc(w.vi)}</div>
      ${ex ? `<div class="ex"><span class="font-zh">${esc(ex.zh)}</span><br>${H.pyH(ex.py)}<br><i>${esc(ex.vi)}</i></div>` : ''}
      <button class="btn btn-out" data-act="say" data-t="${esc(w.zh)}">🔊 Nghe</button></div>`;
    $('#rb').innerHTML = `<div class="rv-card">${R.flip ? back : front}</div>`;
    $('#rf').innerHTML = R.flip
      ? `<div class="grade"><button class="g0" data-act="grade" data-g="0">😵<small>Quên</small></button><button class="g1" data-act="grade" data-g="1">😕<small>Khó</small></button><button class="g2" data-act="grade" data-g="2">🙂<small>Nhớ</small></button><button class="g3" data-act="grade" data-g="3">🤩<small>Dễ</small></button></div>`
      : `<button class="btn btn-primary btn-full" data-act="flip">HIỆN ĐÁP ÁN</button>`;
    if (!R.flip) initPad($('#rpad'));
    if (!R.flip && c.mode === 'zh') H.speak(w.zh);
  }
  function initPad(cv) {
    if (!cv) return;
    const wrap = cv.parentElement, W = wrap.clientWidth || 300, Ht = 170, dpr = window.devicePixelRatio || 1;
    cv.width = W * dpr; cv.height = Ht * dpr; cv.style.width = W + 'px'; cv.style.height = Ht + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = document.body.classList.contains('dark') ? '#F8FAFC' : '#1E293B';
    let on = false, last = null;
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    cv.onpointerdown = e => { on = true; last = pos(e); cv.setPointerCapture(e.pointerId); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(last.x + .1, last.y + .1); ctx.stroke(); e.preventDefault(); };
    cv.onpointermove = e => { if (!on) return; const p = pos(e); ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; e.preventDefault(); };
    cv.onpointerup = cv.onpointercancel = () => { on = false; };
    H._padClear = () => ctx.clearRect(0, 0, W, Ht);
  }
  H.A.padClear = () => H._padClear && H._padClear();
  H.A.flip = () => { R.flip = true; drawReview(); H.speak(R.q[R.i].w.zh); };
  H.A.grade = el => {
    const g = +el.dataset.g, c = R.q[R.i];
    H.srsGrade(c.w.zh, g);
    if (g === 0) { R.fail++; R.q.push({ w: c.w, mode: c.mode === 'zh' ? 'vi' : 'zh' }); H.sfx('err'); } else H.sfx('ok');
    if (g === 0 && !S.hard.includes(c.w.zh)) S.hard.push(c.w.zh);
    R.i++; R.flip = false; H.save(); drawReview();
  };

  /* ---------- Hội thoại WeChat ---------- */
  let D = null;
  H.A.dialogMenu = () => {
    ovMode = 'menu';
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quitNow">✕</button><div class="ov-title">💬 Chọn kịch bản</div></div>
      <div class="ov-body">${DIALOGS.map((d, i) => `<button class="list-btn" data-act="dialog" data-i="${i}"><span class="lb-ico">${d.ico}</span><div><b>${esc(d.title)}</b><small>${d.steps.length} lượt hội thoại thực chiến</small></div></button>`).join('')}</div>`);
  };
  H.A.dialog = el => {
    const d = DIALOGS[+el.dataset.i];
    D = { d, i: 0, hist: [{ who: 'bot', ...d.steps[0] }], opts: shuffle(d.steps[0].opts), done: false, wrong: -1 };
    ovMode = 'dialog';
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quitNow">✕</button><div class="ov-title">${d.ico} ${esc(d.title)}</div><button class="btn btn-out pybtn" data-act="togglePy"></button></div>
      <div class="ov-body chat" id="cb"></div><div class="ov-foot" id="cf"></div>`);
    H.syncTop(); drawDialog(); H.speak(d.steps[0].zh);
  };
  function drawDialog() {
    if (!D) return;
    $('#cb').innerHTML = `<div class="chat-list">${D.hist.map(m => `<div class="bubble ${m.who}"><div class="font-zh bz">${esc(m.zh)} <button class="mini" data-act="say" data-t="${esc(m.zh)}" aria-label="Nghe">🔊</button></div>${H.py(m.py) ? `<div class="bp">${H.pyH(m.py)}</div>` : ''}<div class="bv">${esc(m.vi)}</div></div>`).join('')}</div>`;
    $('#cb').scrollTop = 1e6;
    $('#cf').innerHTML = D.done
      ? `<div class="fb ok">🎉 Hoàn thành hội thoại! +15 XP</div><button class="btn btn-primary btn-full" data-act="quitNow">XONG</button>`
      : `<div class="pick-h">Chọn câu trả lời phù hợp:</div>` + D.opts.map((o, i) => `<button class="chat-opt ${D.wrong === i ? 'bad' : ''}" data-act="pickDlg" data-i="${i}"><div class="font-zh">${esc(o.zh)}</div>${H.py(o.py) ? `<div class="bp">${H.pyH(o.py)}</div>` : ''}</button>`).join('');
  }
  H.A.pickDlg = el => {
    const o = D.opts[+el.dataset.i];
    if (!o.ok) { D.wrong = +el.dataset.i; H.sfx('err'); H.buzz(); H.toast('Chưa phù hợp, thử câu khác nhé!'); return drawDialog(); }
    D.wrong = -1; H.sfx('ok');
    D.hist.push({ who: 'user', zh: o.zh, py: o.py, vi: o.vi });
    H.speak(o.zh);
    D.i++;
    const st = D.d.steps[D.i];
    if (st) {
      D.opts = shuffle(st.opts); D.hist.push({ who: 'bot', ...st });
      setTimeout(() => H.speak(st.zh), 900);
    } else { D.done = true; H.addXp(15); H.sfx('win'); }
    drawDialog();
  };

  /* ---------- Mic ---------- */
  H.A.selfok = () => { H.sfx('ok'); H.toast('Tốt lắm! 👍'); };
  H.A.selfno = () => { H.toast('Nghe lại rồi đọc thêm lần nữa nhé 💪'); };
  H.A.playRec = () => { if (H.lastRec) { const a = new Audio(H.lastRec); a.play().catch(() => { }); } };
  H.A.recSay = () => H.speak(H.micT || '', 0.8);
  const pyOfTarget = zh => H.pyOf(zh) || (H.TPY && H.TPY[zh]) || ((H.SENTS.find(s => s.zh === zh) || {}).py) || '';
  const renderGrade = (g, asr) => {
    if (!g.ok) return g.reason === 'nopy' ? '🎙️ Đã ghi âm (câu này chưa có pinyin để chấm).' : '🤫 Chưa nghe rõ giọng bạn. Hãy đọc to hơn, gần micro hơn rồi ghi lại.';
    const r = asr && asr.r, lvl = r ? (r.score >= 0.75 ? 'good' : r.score >= 0.45 ? 'near' : 'bad') : null;
    let verdict = g.verdict; if (verdict === 'good' && lvl === 'bad') verdict = 'near';
    const head = { good: '🌟 Chuẩn rồi!', near: '👍 Gần chuẩn – đạt!', retry: '🔁 Chưa đúng thanh điệu, thử lại nhé.' }[verdict];
    H.sfx(verdict === 'retry' ? 'err' : 'ok');
    let line = '';
    if (asr) {
      if (asr.err) line = '<span class="muted small">⚠️ Chưa nhận chữ được trên máy này (chỉ chấm thanh điệu).</span><br>';
      else if (!r) line = '🗣️ Máy chưa nhận ra chữ nào – hãy đọc to, rõ hơn.<br>';
      else if (lvl === 'good') line = '🗣️ Nghe được “' + esc(r.said) + '” – <b>đúng chữ</b> ✅<br>';
      else if (lvl === 'near') line = '🗣️ Nghe được “' + esc(r.said) + '” – <b>gần đúng chữ</b> 🟡<br>';
      else line = '🗣️ Nghe giống “' + esc(r.said) + '” (' + esc(r.saidPy) + ') – hơi khác từ cần đọc ❌<br>';
    }
    const rows = g.rows.map(x => {
      const sy = H.pyH(x.sy);
      if (x.skip || x.score >= 1) return '<span class="t0">' + sy + ' ✅</span>';
      const mark = x.score >= 0.6 ? '🟡' : '❌';
      return mark + ' ' + sy + ': cần <b>' + H.tone.TNAME[x.want] + '</b>' + (x.got ? ', bạn đọc giống thanh ' + x.got : '');
    });
    return '<b>' + head + '</b><br>' + line + rows.join('<br>') + '<br><span class="muted small">' + (asr && !asr.err ? 'Chấm chữ theo cách đọc + thanh điệu.' : 'Chấm theo thanh điệu (không kiểm tra từng âm).') + '</span>';
  };
  H.A.rec = async el => {
    const out = $('#micOut') || {};
    const say = h => { if ('innerHTML' in out) out.innerHTML = h; };
    if (el && el.dataset && el.dataset.t) H.micT = el.dataset.t;
    if (!window.MediaRecorder || !navigator.mediaDevices) return say('⚠️ Máy/trình duyệt này không hỗ trợ ghi âm.');
    let st;
    try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { return say('🚫 Chưa có quyền micro. Vào Cài đặt → Ứng dụng → Chrome → Quyền → Micro → Cho phép.'); }
    const chunks = [], mr = new MediaRecorder(st);
    mr.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    mr.onstop = async () => {
      const t0 = Date.now(); st.getTracks().forEach(t => t.stop());
      if (H.lastRec) URL.revokeObjectURL(H.lastRec);
      const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
      H.lastRec = URL.createObjectURL(blob);
      say('⏳ Đang chấm...');
      let html, gg = null;
      try {
        const AC = window.AudioContext || window.webkitAudioContext, ac = new AC();
        const buf = await ac.decodeAudioData(await blob.arrayBuffer()); try { ac.close(); } catch (e) { }
        const py = pyOfTarget(H.micT);
        const g = py ? H.tone.grade(buf, py) : { ok: false, reason: 'nopy' }; gg = g;
        let asr = null;
        if (g.ok && S.set.asr && H.asr) {
          say('⏳ Đang nhận chữ...');
          try { const txt = await H.asr.recognize(buf); asr = { r: H.asr.score(txt, py) }; } catch (e) { asr = { err: true }; }
        }
        html = renderGrade(g, asr);
      } catch (e) { html = '🎙️ Đã ghi âm nhưng chưa chấm được trên máy này. Hãy nghe lại và so với giọng mẫu.'; }
      if (H.sqHook && $('#sqCard')) {   // luyện nói: chờ vài giây rồi hiện kết quả + giải thích ngữ pháp
        let w = H.sqHook.pad - (Date.now() - t0);
        while (w > 0 && $('#sqCard')) { say('⏳ Đang phân tích thanh điệu… ' + Math.ceil(w / 1000) + 's'); await new Promise(r => setTimeout(r, Math.min(1000, w))); w = H.sqHook.pad - (Date.now() - t0); }
        if ($('#sqCard')) return H.sqHook.done(html, gg);
        return;
      }
      say(html + '<br><button class="btn" data-act="recSay">🔊 Nghe mẫu</button> <button class="btn" data-act="playRec">▶️ Nghe lại bạn</button> <button class="btn" data-act="rec">🔁 Ghi lại</button>');
      const lb = $('#lbtn');   // câu luyện nói trong bài học: đọc đạt thì nút đổi thành TIẾP TỤC
      if (lb && lb.textContent === 'BỎ QUA' && gg && gg.ok && gg.verdict !== 'retry') { lb.textContent = 'TIẾP TỤC'; if (L) L.spOk = true; const f = $('#lf'); if (f) f.className = 'ov-foot correct'; }
    };
    const sc = H.syls(pyOfTarget(H.micT)).length;
    let n = sc ? Math.min(8, Math.max(3, Math.ceil(1.5 + sc * 0.8))) : 4;
    say('🔴 Đang ghi âm... hãy đọc to (' + n + 's)');
    mr.start();
    const iv = setInterval(() => { n--; if (n > 0) say('🔴 Đang ghi âm... hãy đọc to (' + n + 's)'); else { clearInterval(iv); if (mr.state !== 'inactive') mr.stop(); } }, 1000);
  };
  H.A.mic = el => H.A.rec(el);

  /* ---------- Phiên luyện tập nhanh ---------- */
  H.A.toneGame = () => {
    const qs = [];
    for (let i = 0; i < 10; i++) { const s = rnd(TONE_SETS); qs.push({ t: 'tone', base: s.base, ch: s.ch, py: s.py, ans: Math.floor(Math.random() * 4) }); }
    startSession({ title: 'Thanh điệu', qs, practice: true, xpFn: acc => Math.max(4, Math.round(acc / 10)) });
  };
  H.A.listenGame = () => {
    const lr = H.learned(), ws = shuffle(lr.length >= 4 ? lr : H.WORDS.filter(w => w.u === 'u1')).slice(0, 7);
    const qs = ws.map(w => mkQ('listen', w, lr.length >= 4 ? lr : H.WORDS));
    const units = UNITS.filter(u => LES.some(l => l.u === u && isDone(l)));
    const ss = shuffle((units.length ? units : [UNITS[0]]).flatMap(u => u.sents)).slice(0, 3);
    ss.forEach(s => qs.push(mkBuild(s, 'listen')));
    startSession({ title: 'Luyện nghe', qs: shuffle(qs), practice: true, xpFn: acc => Math.max(5, Math.round(acc / 8)) });
  };
  H.A.hardGame = () => {
    const ws = S.hard.map(z => H.WMAP.get(z)).filter(Boolean);
    if (!ws.length) return H.toast('Chưa có từ khó. Bấm ☆ ở Kho từ vựng hoặc chọn “Quên” khi ôn tập nhé!');
    const qs = shuffle(ws).slice(0, 10).map((w, i) => mkQ(TY[i % 3], w, H.WORDS));
    startSession({ title: 'Từ khó', qs, practice: true, xpFn: acc => Math.max(5, Math.round(acc / 8)) });
  };

  /* ---------- Tab ÔN TẬP ---------- */
  H.views.practice = function () {
    H.syncTop();
    const due = H.due().length, lr = H.learned().length;
    const card = (ico, t, d, act, extra = '') => `<button class="list-btn" data-act="${act}"><span class="lb-ico">${ico}</span><div><b>${t}</b><small>${d}</small></div>${extra}</button>`;
    $('#tab-practice').innerHTML = `<h2 class="h2">🎯 Luyện tập</h2>
      ${card('🧠', 'Ôn tập thông minh (SRS)', due ? `${due} từ đến hạn • ${lr} từ đã học` : (lr ? `Đã ôn xong hôm nay! • ${lr} từ đã học` : 'Học bài từ vựng đầu tiên để bắt đầu'), 'review', due ? `<span class="badge">${due}</span>` : '')}
      ${card('🗣️', 'Luyện nói theo chủ đề', `${H.SQ_COUNT ? H.SQ_COUNT() : 0} câu hỏi: app hỏi, bạn nói, app chấm & giải thích ngữ pháp`, 'sqMenu')}
      ${card('🔀', 'Phân biệt từ đồng âm', `${H.HOM_COUNT ? H.HOM_COUNT() : 0} chữ dễ nhầm: 配/陪, 检/减, 再/在...`, 'homStart')}
      ${card('💬', 'Hội thoại WeChat', `${DIALOGS.length} kịch bản: quán ăn, sếp, công xưởng, hỏi đường…`, 'dialogMenu')}
      ${card('🎬', 'Video hội thoại', `${H.LS_COUNT()} đoạn hoạt hình có giọng đọc và phụ đề`, 'lsVideos')}
      ${card('📻', 'Bài nghe hội thoại', 'Nghe MP3 rồi điền từ, xếp câu, chọn nghĩa', 'lsMenu')}
      ${card('📰', 'Bài 4 kỹ năng', `Nghe, nói, đọc, viết theo bản tin • ${H.SKILL_COUNT()} bài, 3 trình độ`, 'skMenu')}
      ${card('📝', 'Thi thử HSK', 'Đề đủ Nghe + Đọc, có đồng hồ, chấm điểm và giải thích', 'exMenu" data-l="zh')}
      ${card('🎮', 'Ghép cặp thần tốc', 'Ghép chữ Hán với nghĩa càng nhanh càng tốt', 'openMatch')}
      ${card('🪂', 'Nghe – bắt chữ', 'Nghe âm, chạm đúng chữ đang rơi', 'gmCatch')}
      ${card('⏱️', 'Xếp câu đua giờ', 'Xếp từ thành câu trước khi hết 90 giây', 'gmBuild')}
      ${card('🃏', 'Lật thẻ nhớ', 'Lật tìm cặp chữ Hán và nghĩa', 'gmFlip')}
      ${card('⚔️', 'Đấu trùm cuối cấp', 'Ôn tổng hợp từng cấp HSK để hạ trùm', 'gmBoss')}
      ${card('🎧', 'Luyện nghe', 'Nghe từ và câu, chọn/ghép đáp án', 'listenGame')}
      ${card('🎵', 'Luyện thanh điệu', 'Nghe & phân biệt 4 thanh (mā má mǎ mà)', 'toneGame')}
      ${card('⭐', 'Ôn từ khó', S.hard.length ? `${S.hard.length} từ bạn đã đánh dấu / hay quên` : 'Chưa có từ khó nào', 'hardGame')}
      <h3 class="h3">⚡ Sổ tay cứu nguy <small>chạm để nghe</small></h3>
      <div class="phrase-list">${PHRASES.map((p, i) => `<button class="phrase" data-act="phrase" data-i="${i}"><span>${p.ico}</span><div><div class="font-zh pz">${esc(p.zh)}</div><div class="bp">${H.py(p.py) ? H.pyH(p.py) : ''}</div><div class="bv">${esc(p.label)}</div></div></button>`).join('')}</div>`;
  };

  H.refreshOv = () => {
    if (ovMode === 'lesson' && L) drawQ();
    else if (ovMode === 'review' && R) drawReview();
    else if (ovMode === 'dialog') drawDialog();
  };
})();
