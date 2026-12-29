/* ===== TRÒ CHƠI: Nghe – bắt chữ, Xếp câu đua giờ, Lật thẻ nhớ, Đấu trùm cuối cấp ===== */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H;
  const LV = [['1', 'HSK 1'], ['2', 'HSK 2'], ['3', 'HSK 3'], ['4', 'HSK 4'], ['5', 'HSK 5'], ['6', 'HSK 6'], ['7–9', 'HSK 7–9']];
  const INFO = {
    catch: { act: 'gmCatch', what: 'từ', unit: 'Từ đúng', ico: '🪂', t: 'Nghe – bắt chữ', how: ['Nghe app đọc một từ, chạm đúng chữ đang rơi trước khi nó chạm đáy.', 'Có 20 từ và 3 mạng, càng về sau chữ rơi càng nhanh.', 'Bắt đúng liên tiếp được cộng thêm điểm. Bấm 💡 để xem pinyin (được nửa điểm).'] },
    build: { act: 'gmBuild', what: 'câu', unit: 'Câu đúng', ico: '⏱️', t: 'Xếp câu đua giờ', how: ['Xem nghĩa tiếng Việt, chạm các từ để xếp thành câu tiếng Trung.', 'Bạn có 90 giây. Đúng được cộng 5 giây, sai hoặc bỏ qua bị trừ 5 giây.', 'Câu càng dài điểm càng cao, tối đa 20 câu mỗi ván.'] },
    flip: { act: 'gmFlip', what: 'từ', unit: 'Cặp đúng', ico: '🃏', t: 'Lật thẻ nhớ', how: ['Các thẻ đang úp gồm chữ Hán và nghĩa. Mỗi lượt lật 2 thẻ, trúng cặp thì thẻ mở luôn.', 'Lật trúng liên tiếp được cộng thêm điểm, lật sai bị trừ 1 điểm.', 'Xong càng nhanh càng được cộng nhiều điểm thời gian.'] },
    boss: { act: 'gmBoss', what: 'cấp', unit: 'Câu đúng', ico: '⚔️', t: 'Đấu trùm cuối cấp', how: ['Ôn tổng hợp cả cấp: nghĩa của từ, chữ Hán, nghe từ và nghe câu.', 'Trả lời đúng là đánh trúng trùm, cứ 3 câu đúng liên tiếp được một đòn mạnh gấp đôi.', 'Sai hoặc hết giờ thì trùm đánh lại. Bạn có 5 máu, trùm càng yếu thì thời gian càng ngắn.'] }
  };
  const rec = () => S.game = Object.assign({ src: '', catch: 0, build: 0, n: 6, lv: '1', boss: {}, won: {} }, S.game || {});

  /* ---------- Nguồn từ / câu ---------- */
  // Chữ đơn nhiều âm: giọng máy có thể đọc âm khác với pinyin trong bài nên không dùng làm từ cần nghe
  const POLY = new Set('得长还行乐重都地了着过只为好干当发种数少看教觉空几分便倒中間间转传调应背切假处难相兴系差炸卷盛藏曾朝弹称奇划冲降角尽量落闷宁铺强舍似吐吓咽扎正挑和的大'.split(''));
  const same = p => p.toLowerCase().replace(/[\s'’\-]/g, '');
  const unitOk = src => src === 'my' ? null : u => u.hskEstimate === 'HSK' + src;
  function words(src) {
    const f = unitOk(src);
    return (f ? UNITS.filter(f).flatMap(u => u.words) : H.learned()).filter(w => /^[\u4e00-\u9fff]{1,4}$/.test(w.zh));
  }
  function sents(src) {
    const f = unitOk(src) || (u => H.LES.some(l => l.u === u && S.done[l.id] != null));
    return UNITS.filter(f).flatMap(u => u.sents).filter(s => s.t.length >= 3 && s.t.length <= 9);
  }
  const short = src => words(src).filter(w => w.vi.length <= 24);   // nghĩa dài không vừa mặt thẻ
  const enough = (k, src) => k === 'boss' ? false : k === 'build' ? sents(src).length >= 5 : (k === 'flip' ? short(src) : words(src)).length >= 12;
  /* Hai từ gần nghĩa (vui / vui vẻ) không được nằm chung một ván hay một câu hỏi */
  const mean = x => x.vi.replace(/\(.*?\)/g, '').toLowerCase().split(/[\/,;]/).map(t => t.trim()).filter(Boolean);
  const clash = (a, b) => a.zh === b.zh || same(a.py) === same(b.py) || a.vi === b.vi || mean(a).some(x => mean(b).some(y => (' ' + x + ' ').includes(' ' + y + ' ') || (' ' + y + ' ').includes(' ' + x + ' ')));
  function pick(list, n, start) {
    const o = start ? [start] : [];
    for (const x of list) { if (o.length >= n) break; if (!o.some(y => clash(x, y))) o.push(x); }
    return o;
  }

  /* ---------- Màn chọn ---------- */
  let G = null, raf = 0;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; G = null; };
  const head = (t, extra) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="gmQuit" aria-label="Thoát">✕</button><div class="ov-title">${t}</div>${extra || ''}</div>`;
  const learnedPct = lv => { const w = words(lv); return Math.round(w.filter(x => S.srs[x.zh]).length / w.length * 100); };
  // Kỷ lục: lật thẻ tính riêng theo số cặp, đấu trùm tính riêng theo cấp
  const best = (k, v) => { const r = rec(), o = k === 'boss' ? r.boss : r, i = k === 'boss' ? r.lv : k === 'flip' ? 'flip' + r.n : k; if (v != null) o[i] = v; return o[i] || 0; };
  function menu(k) {
    stop();
    const r = rec(), I = INFO[k], my = enough(k, 'my'), boss = k === 'boss', B = BOSS[r.lv];
    if (!boss && (!r.src || (r.src === 'my' && !my))) r.src = my ? 'my' : '1';
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body"><div class="center gm-ico">${boss ? B[0] : I.ico}</div>${boss ? `<p class="center gm-bn"><b>Trùm HSK ${r.lv}: ${B[1]}</b><br><span class="muted small">${r.won[r.lv] ? '👑 Bạn đã hạ trùm này' : 'Hạ lần đầu được thưởng +20 💎'} • đã học ${learnedPct(r.lv)}% cấp này</span></p>` : ''}
      <div class="card"><h3>Cách chơi</h3><ul class="gm-how">${I.how.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <h3 class="h3">Chọn ${I.what} để chơi</h3>
      <div class="chip-row gm-src">${(my ? [['my', '⭐ Đã học']] : []).concat(LV).map(([v, t]) => `<button class="chip ${(boss ? r.lv : r.src) === v ? 'active' : ''}" data-act="gmSrc" data-k="${k}" data-v="${v}">${boss && r.won[v] ? '👑 ' : ''}${t}</button>`).join('')}</div>
      ${k === 'flip' ? `<h3 class="h3">Số cặp thẻ</h3><div class="chip-row gm-src">${[6, 8, 10].map(n => `<button class="chip ${r.n === n ? 'active' : ''}" data-act="gmSize" data-n="${n}">${n} cặp</button>`).join('')}</div>` : ''}
      ${my || boss ? '' : `<p class="muted small">Học thêm vài bài để mở mục “Đã học”.</p>`}
      <p class="center"><b>🏆 Kỷ lục: ${best(k)} điểm</b></p></div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="gmStart" data-k="${k}">${boss ? '⚔️ VÀO TRẬN' : '▶ BẮT ĐẦU'}</button></div>`);
  }
  H.A.gmCatch = () => menu('catch');
  H.A.gmBuild = () => menu('build');
  H.A.gmFlip = () => menu('flip');
  H.A.gmBoss = () => menu('boss');
  H.A.gmSize = el => { rec().n = +el.dataset.n; H.save(); menu('flip'); };
  H.A.gmSrc = el => { rec()[el.dataset.k === 'boss' ? 'lv' : 'src'] = el.dataset.v; H.save(); menu(el.dataset.k); };
  H.A.gmStart = el => { const k = el.dataset.k; stop(); ({ catch: startCatch, build: startBuild, flip: startFlip, boss: startBoss })[k](k === 'boss' ? rec().lv : rec().src); };
  H.A.gmQuit = () => {
    if (G) H.modal('<h3>Thoát trò chơi?</h3><p class="muted">Trò chơi đang tạm dừng. Nếu thoát, điểm ván này không được tính.</p><button class="btn btn-primary btn-full" data-act="closeModal">CHƠI TIẾP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="gmExit">THOÁT</button>');
    else H.A.gmExit();
  };
  H.A.gmExit = () => { stop(); if (H.stopVoice) H.stopVoice(); try { speechSynthesis.cancel(); } catch (e) { } H.closeModal(); H.hideOv(); H.rerender(); };

  /* Vòng lặp chung: tự dừng khi mở hộp thoại hoặc chuyển sang app khác */
  function run(tick) {
    let last = 0;
    const g = G;
    const f = now => {
      if (G !== g || !$('#gmBox')) return;
      const dt = last ? Math.min(now - last, 100) : 0; last = now;
      if ($('#modal').classList.contains('hidden')) tick(dt);
      if (G === g) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
  }
  const card = x => `<span class="font-zh">${esc(x.zh)}</span> • ${H.pyH(x.py)}<br>${esc(x.vi)}`;
  function foot(cls, html) { const f = $('#gmFoot'); f.className = 'ov-foot gm-foot ' + cls; f.innerHTML = html; }

  function finish() {
    const g = G, k = g.k, I = INFO[k], xp = Math.min(10, k === 'build' ? g.ok : k === 'flip' ? g.ok - 1 : Math.round(g.ok / 2)), top = g.score > best(k);
    stop();
    if (top) best(k, g.score);
    if (xp) H.addXp(xp); else H.save();
    H.sfx(g.ok && !g.lost ? 'win' : 'err');
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body center"><div class="gm-ico">${g.lost ? '💪' : top ? '🏆' : g.ok ? '🎉' : '💪'}</div>
      <h2>${g.title || (top ? 'Kỷ lục mới!' : g.ok ? 'Hết ván!' : 'Thử lại nhé!')}</h2><p class="muted">${g.end}</p>
      <div class="fin-stats"><div><b>${g.score}</b><span>Điểm</span></div><div><b>${g.ok}</b><span>${I.unit}</span></div><div><b>+${xp}</b><span>XP</span></div></div>
      <p class="muted">${top ? '🏆 Kỷ lục mới' : 'Kỷ lục'}: <b>${best(k)}</b> điểm</p>
      ${g.miss.size ? `<h3 class="h3 gm-left">Cần xem lại (${g.miss.size})</h3>${[...g.miss].map(x => `<div class="gm-miss"><button class="btn btn-out btn-sm" data-act="say" data-t="${esc(x.zh)}" aria-label="Nghe">🔊</button><div>${card(x)}</div></div>`).join('')}` : ''}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="gmStart" data-k="${k}">🔄 CHƠI LẠI</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="${I.act}">ĐỔI CẤP</button></div>`);
  }

  /* ---------- 1. Nghe – bắt chữ ---------- */
  const N = 20;
  const noVoice = () => { try { const v = speechSynthesis.getVoices(); return v.length > 0 && !v.some(x => /^zh/i.test(x.lang)); } catch (e) { return true; } };
  function startCatch(src) {
    const pool = words(src);
    G = { k: 'catch', pool, q: shuffle(pool.filter(w => !(w.zh.length === 1 && POLY.has(w.zh)))).slice(0, N), i: -1, ok: 0, score: 0, combo: 0, life: 3, miss: new Set(), end: '' };
    if (G.q.length < 5) { stop(); return H.toast('Chưa đủ từ để chơi, hãy chọn cấp khác nhé!'); }
    H.showOv(`${head('🪂 <span id="gmN"></span>', '<span class="pill hearts" id="gmLife"></span><span class="pill gems">⭐ <b id="gmPt">0</b></span>')}
      <div class="gm-ask"><button class="spk" data-act="gmSay" aria-label="Nghe lại">🔊</button><div id="gmHint"></div></div>
      <div class="gm-board" id="gmBox"></div><div id="gmFoot"></div>`);
    const box = $('#gmBox'), hit = e => { const b = e.target.closest('[data-g]'); if (b) tap(+b.dataset.g); };
    box.addEventListener('pointerdown', hit); box.addEventListener('click', hit);   // click: dùng được cả bằng bàn phím
    wave(); run(fall);
  }
  function wave() {
    G.i++;
    if (G.life <= 0) { G.end = 'Bạn đã hết 3 mạng.'; return finish(); }
    if (G.i >= G.q.length) { G.end = `Bạn đã đi hết ${G.q.length} từ.`; return finish(); }
    const w = G.q[G.i], used = new Set([same(w.py)]), opts = [w];
    // Đáp án nhiễu: khác âm với nhau; ưu tiên từ cùng số chữ để không đoán được theo độ dài
    const cand = shuffle(G.pool);
    for (const x of cand.filter(x => x.zh.length === w.zh.length).concat(cand)) {
      if (opts.length > 3) break;
      if (!used.has(same(x.py)) && !opts.includes(x)) { used.add(same(x.py)); opts.push(x); }
    }
    G.w = w; G.wait = 0; G.t = 0; G.hint = false; G.dur = Math.max(3800, 7000 - Math.floor(G.i / 4) * 800);
    G.tiles = shuffle(opts).map(x => ({ w: x, d: 350 + Math.random() * 1100 }));
    const box = $('#gmBox');
    box.innerHTML = G.tiles.map((x, i) => `<button class="gm-tile font-zh len${x.w.zh.length}" data-g="${i}" style="left:${i * 25}%"><span>${esc(x.w.zh)}</span></button>`).join('');
    G.tiles.forEach((x, i) => { x.el = box.children[i]; });
    $('#gmN').textContent = `Từ ${G.i + 1}/${G.q.length}`;
    $('#gmHint').innerHTML = '<button class="btn btn-out btn-sm" data-act="gmHint">💡 Pinyin</button>';
    foot('', '<span class="muted">Nghe rồi chạm đúng chữ đang rơi</span>');
    stat(); place();
    H.speak(w.zh);
    if (noVoice()) H.A.gmHint();
  }
  const stat = () => { $('#gmLife').textContent = '❤️'.repeat(G.life) + '🤍'.repeat(3 - G.life); $('#gmPt').textContent = G.score; };
  function place() {
    const h = $('#gmBox').clientHeight;
    let low = false;
    G.tiles.forEach(x => {
      const p = (G.t - x.d) / G.dur, th = x.el.offsetHeight;
      x.el.style.transform = `translateY(${Math.min(p, 1) * h - th}px)`;
      if (x.w === G.w && p >= 1) low = true;
    });
    return low;
  }
  function fall(dt) {
    if (G.wait > 0) { G.wait -= dt; if (G.wait <= 0) wave(); return; }
    G.t += dt;
    if (place()) result(false, null);
  }
  function tap(i) {
    if (!G || G.k !== 'catch' || G.wait > 0 || !$('#modal').classList.contains('hidden')) return;
    result(G.tiles[i].w === G.w, G.tiles[i]);
  }
  function result(ok, t) {
    G.tiles.forEach(x => x.el.classList.add(x.w === G.w ? 'ok' : x === t ? 'bad' : 'dis'));
    if (ok) {
      G.ok++; G.combo++;
      const p = Math.round((10 + Math.min(G.combo - 1, 5) * 2) / (G.hint ? 2 : 1)); G.score += p;
      H.sfx('ok'); foot('correct', `<b>✅ +${p}${G.combo > 1 ? ' 🔥' + G.combo : ''}</b><div>${card(G.w)}</div>`);
    } else {
      G.life--; G.combo = 0; G.miss.add(G.w); H.sfx('err'); H.buzz();
      foot('wrong', `<b>${t ? '❌ Chưa đúng' : '⌛ Rơi mất rồi'}</b><div>${card(G.w)}</div>`);
      H.speak(G.w.zh);
    }
    stat(); G.wait = ok ? 1000 : 2400;
  }
  H.A.gmSay = () => { if (G && G.w) H.speak(G.w.zh); };
  H.A.gmHint = () => { if (!G || G.wait > 0) return; G.hint = true; $('#gmHint').innerHTML = `<b class="gm-py">${H.pyH(G.w.py)}</b>`; };

  /* ---------- 2. Xếp câu đua giờ ---------- */
  const FULL = 90000;
  const SKIP = '<button class="btn btn-out btn-full" data-act="gmSkip">BỎ QUA (−5 giây)</button>';
  const WHO = new Set(['我', '你', '您', '他', '她', '我们', '你们', '他们', '她们', '咱们', '大家']);
  const WHEN = new Set(['今天', '明天', '昨天', '后天', '前天', '现在', '早上', '上午', '中午', '下午', '晚上', '今晚', '周末', '最近', '以前', '以后', '今年', '明年', '去年', '每天', '刚才', '平时']);
  // “我今天…” và “今天我…” đều đúng: đưa về cùng một dạng trước khi so
  const canon = a => (WHO.has(a[0]) && WHEN.has(a[1]) ? [a[1], a[0], ...a.slice(2)] : a).join('');
  function startBuild(src) {
    G = { k: 'build', q: shuffle(sents(src)).slice(0, N), i: -1, ok: 0, score: 0, combo: 0, miss: new Set(), left: FULL, end: '' };
    H.showOv(`${head('⏱️ <span id="gmN"></span>', '<button class="btn btn-out pybtn" data-act="togglePy"></button><span class="pill gems">⭐ <b id="gmPt">0</b></span>')}
      <div class="gm-time"><i id="gmBar"></i><b id="gmSec"></b></div><div class="ov-body" id="gmBox"></div><div id="gmFoot"></div>`);
    H.syncTop(); nextS(); run(clock);
  }
  function nextS() {
    G.i++;
    if (G.left <= 0) { G.end = 'Hết giờ!'; return finish(); }
    if (G.i >= G.q.length) { G.end = `Bạn đã đi hết ${G.q.length} câu.`; return finish(); }
    const s = G.s = G.q[G.i];
    let b = shuffle(s.t);
    for (let n = 0; n < 9 && canon(b) === canon(s.t); n++) b = shuffle(s.t);
    G.bank = b.map(t => ({ t, used: false })); G.built = []; G.wait = 0; G.state = '';
    $('#gmN').textContent = `Câu ${G.i + 1}/${G.q.length}`;
    foot('', SKIP);
    draw();
  }
  function draw() {
    const tpy = t => t === '得' && /děi/i.test(G.s.py) ? 'děi' : H.pyOf(t);
    const chip = (t, act, i, cls) => `<button class="chip-w font-zh ${cls || ''}" data-act="${act}" data-i="${i}">${esc(t)}${H.py(tpy(t)) ? `<small>${H.pyH(tpy(t))}</small>` : ''}</button>`;
    $('#gmBox').innerHTML = `<div class="prompt"><div class="vi-big">${esc(G.s.vi)}</div></div>
      <div class="slot gm-slot ${G.state}">${G.built.map((b, k) => chip(G.bank[b].t, 'gmUn', k)).join('')}</div>
      <div class="bank">${G.bank.map((x, i) => chip(x.t, 'gmPut', i, x.used ? 'used' : '')).join('')}</div>`;
    $('#gmPt').textContent = G.score;
  }
  function clock(dt) {
    if (G.wait > 0) { G.wait -= dt; if (G.wait <= 0) nextS(); return; }
    G.left = Math.max(0, G.left - dt); bar();
    if (G.left <= 0) { G.miss.add(G.s); G.end = 'Hết giờ!'; finish(); }
  }
  function bar() {
    const b = $('#gmBar'); b.style.width = G.left / FULL * 100 + '%'; b.className = G.left < 15000 ? 'low' : '';
    $('#gmSec').textContent = Math.ceil(G.left / 1000) + 's';
  }
  const lose = () => { G.left = Math.max(0, G.left - 5000); G.combo = 0; G.miss.add(G.s); H.sfx('err'); bar(); };
  H.A.gmPut = el => {
    if (!G || G.wait > 0) return;
    const i = +el.dataset.i; if (G.bank[i].used) return;
    G.bank[i].used = true; G.built.push(i); G.state = '';
    if (G.built.length < G.bank.length) { H.speak(G.bank[i].t); return draw(); }
    if (canon(G.built.map(b => G.bank[b].t)) === canon(G.s.t)) {
      G.ok++; G.combo++; const p = G.bank.length * 5 + Math.min(G.combo - 1, 5) * 2; G.score += p;
      G.left = Math.min(FULL, G.left + 5000); G.state = 'ok'; G.wait = 1600;
      H.sfx('ok'); H.speak(G.s.zh); bar(); draw();
      foot('correct', `<b>✅ +${p} điểm, +5 giây${G.combo > 1 ? ' 🔥' + G.combo : ''}</b><div>${card(G.s)}</div>`);
    } else { G.state = 'bad shake'; H.buzz(); lose(); draw(); foot('wrong', '<b>❌ Chưa đúng câu mẫu (−5 giây)</b><div>Chạm từ ở ô trên để gỡ ra xếp lại</div>' + SKIP); }
  };
  H.A.gmUn = el => { if (!G || G.wait > 0) return; const k = +el.dataset.i; G.bank[G.built[k]].used = false; G.built.splice(k, 1); G.state = ''; draw(); };
  H.A.gmSkip = () => { if (!G || G.wait > 0) return; lose(); G.wait = 2800; H.speak(G.s.zh); foot('wrong', `<b>Câu đúng:</b><div>${card(G.s)}</div>`); };

  /* ---------- 3. Lật thẻ nhớ ---------- */
  function startFlip(src) {
    const n = rec().n, ws = pick(shuffle(short(src)), n);
    if (ws.length < n) return H.toast('Chưa đủ từ để chơi, hãy chọn ít cặp hơn hoặc cấp khác nhé!');
    G = { k: 'flip', n, cards: shuffle(ws.flatMap(w => [{ w, zh: true }, { w, zh: false }])), open: [], ok: 0, score: 0, combo: 0, turns: 0, t: 0, wait: 0, miss: new Set(), end: '' };
    H.showOv(`${head('🃏 <span id="gmN"></span>', '<button class="btn btn-out pybtn" data-act="togglePy"></button><span class="pill gems">⏱️ <b id="gmSec">0s</b></span><span class="pill gems">⭐ <b id="gmPt">0</b></span>')}
      <div class="gm-cards n${n}" id="gmBox">${G.cards.map((c, i) => `<button class="gm-card" data-act="gmTurn" data-i="${i}"></button>`).join('')}</div>`);
    H.syncTop(); drawCards(); run(memo);
  }
  function drawCards() {
    const el = $('#gmBox').children;
    G.cards.forEach((c, i) => {
      const up = c.done || G.open.includes(i), b = el[i], py = c.zh && H.py(c.w.py);
      b.className = `gm-card ${up ? 'up' : ''} ${c.done ? 'ok' : ''} ${c.bad ? 'bad' : ''}`;
      b.setAttribute('aria-label', up ? (c.zh ? c.w.zh : c.w.vi) : 'Thẻ úp ' + (i + 1));
      b.innerHTML = !up ? '<span>🐼</span>' : c.zh ? `<b class="font-zh len${c.w.zh.length}">${esc(c.w.zh)}</b>${py ? `<small>${py}</small>` : ''}` : `<i>${c.w.ico}</i><em>${esc(c.w.vi)}</em>`;
      const em = up && b.querySelector('em');   // nghĩa dài: thu nhỏ chữ cho vừa thẻ
      for (let z = 12; em && z >= 8 && (b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight); z -= .5) { em.style.fontSize = z + 'px'; if (z < 10) em.style.overflowWrap = 'anywhere'; }
    });
    $('#gmN').textContent = `${G.ok}/${G.n} cặp`; $('#gmPt').textContent = G.score;
  }
  function memo(dt) {
    if (G.ok < G.n) { G.t += dt; $('#gmSec').textContent = Math.floor(G.t / 1000) + 's'; }
    if (G.wait <= 0) return;
    G.wait -= dt; if (G.wait > 0) return;
    if (G.ok >= G.n) {
      const s = Math.floor(G.t / 1000), bonus = Math.max(0, G.n * 10 - s); G.score += bonus;
      G.end = `Xong ${G.n} cặp trong ${s} giây, ${G.turns} lượt lật${bonus ? ` • thưởng nhanh +${bonus}` : ''}.`; return finish();
    }
    G.open.forEach(i => { G.cards[i].bad = false; }); G.open = []; drawCards();
  }
  H.A.gmTurn = el => {
    if (!G || G.k !== 'flip' || G.wait > 0) return;
    const i = +el.dataset.i, c = G.cards[i];
    if (c.done || G.open.includes(i)) return;
    G.open.push(i); if (c.zh) H.speak(c.w.zh);
    if (G.open.length < 2) { H.sfx('tap'); return drawCards(); }
    const a = G.cards[G.open[0]]; G.turns++;
    if (a.w === c.w) {
      a.done = c.done = true; G.open = []; G.ok++; G.combo++; G.score += 10 + Math.min(G.combo - 1, 5) * 2; H.sfx('ok');
      if (G.ok >= G.n) G.wait = 1300;
    } else {
      G.combo = 0; G.score = Math.max(0, G.score - 1); a.bad = c.bad = true; G.wait = 1300; H.sfx('err');
      if (G.cards.some(x => x !== a && x.w === a.w && x.seen)) G.miss.add(a.w);   // đã từng thấy thẻ kia mà vẫn chọn sai
      a.seen = c.seen = true;
    }
    drawCards();
  };

  /* ---------- 4. Đấu trùm cuối cấp ---------- */
  const BOSS = { '1': ['🐸', 'Ếch Con'], '2': ['🦊', 'Cáo Tinh Ranh'], '3': ['🐺', 'Sói Xám'], '4': ['🐻', 'Gấu Chiến'], '5': ['🦁', 'Sư Tử Vàng'], '6': ['🐲', 'Rồng Lửa'], '7–9': ['👹', 'Ma Vương'] };
  const HP = 20, ME = 5;
  function startBoss(lv) {
    const W = words(lv);
    G = { k: 'boss', lv, W, SS: UNITS.filter(unitOk(lv)).flatMap(u => u.sents).filter(s => s.vi.length <= 48), ws: shuffle(W), n: 0, hp: HP, me: ME, ok: 0, score: 0, combo: 0, miss: new Set(), wait: 0, end: '' };
    G.ss = shuffle(G.SS);
    H.showOv(`${head('⚔️ Trùm HSK ' + lv, '<button class="btn btn-out pybtn" data-act="togglePy"></button><span class="pill gems">⭐ <b id="gmPt">0</b></span>')}
      <div class="gm-arena"><div class="gm-boss" id="gmBoss">${BOSS[lv][0]}</div><div class="gm-hp"><div><b>${BOSS[lv][1]}</b><span id="gmHpT"></span></div><div class="gm-bar"><i id="gmHp" class="low"></i></div><div><b>Bạn</b><span id="gmMe"></span></div></div></div>
      <div class="gm-time"><i id="gmBar"></i><b id="gmSec"></b></div><div class="ov-body" id="gmBox"></div><div id="gmFoot"></div>`);
    H.syncTop(); ask(); run(fight);
  }
  function ask() {
    let ty = ['vi', 'zh', 'listen', 'vi', 'sent'][G.n++ % 5];
    const mute = noVoice();
    if (ty === 'listen' && mute) ty = 'zh';
    if (ty === 'sent') {
      const s = G.ss[Math.floor(G.n / 5) % G.ss.length], o = [s];
      for (const x of shuffle(G.SS)) { if (o.length > 3) break; if (!o.some(y => y.vi === x.vi || y.zh === x.zh)) o.push(x); }
      G.qu = { ty, a: s, opts: shuffle(o), mute };
    } else {
      let i = G.ws.findIndex(w => ty !== 'listen' || !(w.zh.length === 1 && POLY.has(w.zh)));
      if (i < 0) { G.ws = shuffle(G.W); i = G.ws.findIndex(w => ty !== 'listen' || !(w.zh.length === 1 && POLY.has(w.zh))); }
      const w = G.ws.splice(i, 1)[0], c = shuffle(G.W);
      G.qu = { ty, a: w, opts: shuffle(pick(c.filter(x => x.zh.length === w.zh.length).concat(c), 4, w)) };
    }
    if (!G.ws.length) G.ws = shuffle(G.W);
    G.full = G.left = (G.hp > 13 ? 15000 : G.hp > 6 ? 12000 : 10000) + (ty === 'sent' ? 6000 : 0);
    G.sel = null; G.wait = 0;
    foot('', '<span class="muted">Trả lời đúng để đánh trùm</span>');
    drawBoss(); $('#gmBox').scrollTop = 0;
    if (ty !== 'zh') H.speak(G.qu.a.zh);
  }
  function drawBoss() {
    const q = G.qu, sh = G.wait > 0, zh = x => `<span class="font-zh gm-z">${esc(x.zh)}</span>${H.py(x.py) && (q.ty !== 'listen' || sh) ? `<small>${H.py(x.py)}</small>` : ''}`;
    const spk = `<button class="spk" data-act="gmHear" aria-label="Nghe lại">🔊</button>`;
    const T = { vi: ['Từ này nghĩa là gì?', zh(q.a)], zh: ['Chữ Hán nào đúng nghĩa?', `<b class="gm-v">${esc(q.a.vi)}</b>`], listen: ['Nghe và chọn từ đúng', spk], sent: q.mute ? ['Câu này nghĩa là gì?', `<span class="font-zh gm-s">${esc(q.a.zh)}</span>`] : ['Nghe câu và chọn nghĩa đúng', spk] }[q.ty];
    $('#gmBox').innerHTML = `<div class="gm-q"><small class="muted">${T[0]}</small>${T[1]}</div><div class="gm-opts ${q.ty === 'sent' ? 'one' : ''}">${q.opts.map((x, i) =>
      `<button class="gm-opt ${sh ? (x === q.a ? 'ok' : i === G.sel ? 'bad' : 'dis') : ''}" data-act="gmAns" data-i="${i}">${q.ty === 'zh' || q.ty === 'listen' ? zh(x) : esc(x.vi)}</button>`).join('')}</div>`;
    $('#gmPt').textContent = G.score; $('#gmHp').style.width = G.hp / HP * 100 + '%'; $('#gmHpT').textContent = `${G.hp}/${HP}`;
    $('#gmMe').textContent = '❤️'.repeat(G.me) + '🤍'.repeat(ME - G.me);
  }
  function fight(dt) {
    if (G.wait > 0) {
      G.wait -= dt; if (G.wait > 0) return;
      if (G.hp <= 0) return win();
      if (G.me <= 0) { G.lost = true; G.title = 'Trùm thắng rồi!'; G.end = `Trùm chỉ còn ${G.hp}/${HP} máu. Ôn lại các mục dưới đây rồi phục thù nhé!`; return finish(); }
      return ask();
    }
    G.left = Math.max(0, G.left - dt);
    const b = $('#gmBar'); b.style.width = G.left / G.full * 100 + '%'; b.className = G.left < 4000 ? 'low' : ''; $('#gmSec').textContent = Math.ceil(G.left / 1000) + 's';
    if (G.left <= 0) hit(false);
  }
  function win() {
    const r = rec(), first = !r.won[G.lv];
    G.score += G.me * 10; G.title = 'Hạ trùm HSK ' + G.lv + '! 👑';
    if (first) { r.won[G.lv] = 1; S.gems += 20; }
    G.end = `Bạn còn ${G.me} máu, thưởng +${G.me * 10} điểm${first ? ' • lần đầu hạ trùm: +20 💎' : ''}.`; finish();
  }
  function hit(ok) {
    const a = G.qu.a, el = $('#gmBoss');
    if (ok) {
      G.ok++; G.combo++; const crit = G.combo % 3 === 0, d = Math.min(G.hp, crit ? 2 : 1), p = 10 + Math.min(G.combo - 1, 5) * 2;
      G.hp -= d; G.score += p; G.wait = 1300; H.sfx('ok');
      foot('correct', `<b>${crit ? '💥 Đòn mạnh! −2' : '⚔️ Trúng! −1'} máu trùm • +${p} điểm</b><div>${card(a)}</div>`);
    } else {
      G.me--; G.combo = 0; G.miss.add(a); G.wait = 2800; H.sfx('err'); H.buzz();
      foot('wrong', `<b>${G.sel == null ? '⌛ Hết giờ' : '❌ Chưa đúng'}, trùm đánh bạn −1 ❤️</b><div>${card(a)}</div>`); H.speak(a.zh);
    }
    el.className = 'gm-boss'; void el.offsetWidth; el.classList.add(ok ? 'hurt' : 'atk');
    drawBoss();
  }
  H.A.gmAns = el => { if (!G || G.k !== 'boss' || G.wait > 0) return; G.sel = +el.dataset.i; hit(G.qu.opts[G.sel] === G.qu.a); };
  H.A.gmHear = () => { if (G && G.qu) H.speak(G.qu.a.zh); };

  const old = H.refreshOv, DRAW = { build: draw, flip: drawCards, boss: drawBoss };   // bật/tắt pinyin khi đang chơi
  H.refreshOv = () => { if (G && DRAW[G.k] && $('#gmBox')) DRAW[G.k](); else if (old) old(); };
  H._G = () => G; H._ask = ask;
})();
