/* ===== TRÒ CHƠI TIẾNG ANH: Nghe – chọn từ (cặp dễ nhầm), Nghe – xếp câu. Từ và câu lấy tự động từ ielts-data.js ===== */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H, IE = H._ie, D = window.IELTS_DATA.stages, SYM = (window.IELTS_IPA || { sym: {} }).sym;
  const INFO = {
    ear: { ico: '👂', t: 'Nghe – chọn từ', unit: 'Từ đúng', how: ['Nghe app đọc một từ rồi chọn đúng từ vừa nghe trong hai từ dễ nhầm, ví dụ ship / sheep.', 'Có 15 câu và 3 mạng. Đúng liên tiếp được cộng thêm điểm.', 'Bấm 🐢 để nghe chậm. Sau mỗi câu sai có mẹo phát âm và nút nghe lại cả hai từ.'] },
    order: { ico: '🧩', t: 'Nghe – xếp câu', unit: 'Câu đúng', how: ['Nghe cả câu tiếng Anh rồi chạm các từ để xếp lại đúng thứ tự.', 'Nghe lại bao nhiêu lần cũng được, bấm 🐢 để nghe chậm.', 'Xếp đúng ngay lần đầu được trọn điểm, xếp lại được nửa điểm. Tối đa 10 câu mỗi ván.'] }
  };
  const rec = () => { const g = S.game = S.game || {}; return g.ie = Object.assign({ st: 0, ear: 0, order: {} }, g.ie || {}); };
  const best = (k, v) => { const r = rec(), o = k === 'order' ? r.order : r, i = k === 'order' ? r.st : k; if (v != null) o[i] = v; return o[i] || 0; };
  const acc = () => IE.ST.accent === 'en-US' ? 'en-US' : 'en-GB';

  /* Mỗi cặp chỉ lấy một lần (ship/sheep có ở cả /iː/ và /ɪ/). Giọng Anh-Mỹ nhiều nơi đọc caught = cot nên bỏ cặp đó. */
  const pairs = () => { const seen = new Set(); return Object.keys(SYM).map(s => ({ s, w: SYM[s].pair })).filter(p => { const k = p.w.slice().sort().join(); if (seen.has(k) || (acc() === 'en-US' && k === 'caught,cot')) return false; seen.add(k); return true; }); };
  const sents = i => [].concat((D[i].svo || []).map(x => ({ en: x.a, vi: x.vi })), ...D[i].speaking.map(x => [].concat(x.p1 || [], x.p3 || []).map(q => ({ en: q, vi: '' }))));

  let G = null, tm = 0;
  const stop = () => { clearTimeout(tm); G = null; IE.stop(); };
  const say = (t, r) => IE.say(t, acc(), r || 1);
  const head = (t, extra) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="igQuit" aria-label="Thoát">✕</button><div class="ov-title">${t}</div>${extra || ''}</div>`;
  const foot = (cls, html) => { const f = $('#igFoot'); f.className = 'ov-foot gm-foot ' + cls; f.innerHTML = html; };
  const next = '<button class="btn btn-primary btn-full" style="margin-top:8px" data-act="igNext">TIẾP TỤC</button>';
  const later = (f, ms) => { const g = G, i = G.i; clearTimeout(tm); tm = setTimeout(function go() { if (G !== g || g.i !== i) return; if (!$('#modal').classList.contains('hidden')) { tm = setTimeout(go, 400); return; } f(); }, ms); };
  const listen = '<div class="gm-ask"><button class="spk" data-act="igSay" data-r="1" aria-label="Nghe lại">🔊</button><button class="btn btn-out" data-act="igSay" data-r="0.7">🐢 Chậm</button></div>';

  function menu(k) {
    stop(); const r = rec(), I = INFO[k];
    if (k === 'order' && !IE.unlocked(r.st)) r.st = 0;
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body"><div class="center gm-ico">${I.ico}</div>
      <div class="card"><h3>Cách chơi</h3><ul class="gm-how">${I.how.map(x => `<li>${x}</li>`).join('')}</ul></div>
      ${k === 'order' ? `<h3 class="h3">Chọn chặng</h3><div class="chip-row gm-src">${D.map((s, i) => `<button class="chip ${r.st === i ? 'active' : ''}" data-act="igStage" data-i="${i}">${IE.unlocked(i) ? '' : '🔒 '}Stage ${i}</button>`).join('')}</div>` : ''}
      <h3 class="h3">Giọng đọc</h3><div class="chip-row gm-src">${[['en-GB', '🇬🇧 Anh-Anh'], ['en-US', '🇺🇸 Anh-Mỹ']].map(([v, t]) => `<button class="chip ${acc() === v ? 'active' : ''}" data-act="igAcc" data-k="${k}" data-v="${v}">${t}</button>`).join('')}</div>
      <p class="center"><b>🏆 Kỷ lục${k === 'order' ? ' Stage ' + r.st : ''}: ${best(k)} điểm</b></p></div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="igStart" data-k="${k}">▶ BẮT ĐẦU</button></div>`);
  }
  function start(k) {
    stop();
    const q = k === 'ear' ? shuffle(pairs()).slice(0, 15).map(p => ({ p, a: p.w[Math.random() < .5 ? 0 : 1], o: shuffle(p.w) })) : shuffle(sents(rec().st)).slice(0, 10);
    G = { k, q, i: -1, ok: 0, score: 0, combo: 0, life: 3, miss: [] };
    H.showOv(`${head(INFO[k].ico + ' <span id="igN"></span>', `${k === 'ear' ? '<span class="pill hearts" id="igLife"></span>' : ''}<span class="pill gems">⭐ <b id="igPt">0</b></span>`)}<div class="ov-body" id="igBox"></div><div id="igFoot"></div>`);
    step();
  }
  const text = x => G.k === 'ear' ? x.a : x.en;
  function stat() { $('#igPt').textContent = G.score; const l = $('#igLife'); if (l) l.textContent = '❤️'.repeat(G.life) + '🤍'.repeat(3 - G.life); }
  function step() {
    clearTimeout(tm); G.i++;
    if (G.i >= G.q.length || G.life <= 0) return finish();
    const x = G.x = G.q[G.i], nx = G.q[G.i + 1];
    G.done = false; G.tries = 0; G.state = '';
    $('#igN').textContent = `Câu ${G.i + 1}/${G.q.length}`; stat();
    if (G.k === 'ear') {
      $('#igBox').innerHTML = `${listen}<div class="gm-q"><small class="muted">Bạn vừa nghe từ nào?</small></div><div class="gm-opts">${x.o.map((w, i) => `<button class="gm-opt ig-opt" data-act="igPick" data-i="${i}"><b>${esc(w)}</b></button>`).join('')}</div>`;
      foot('', '<span class="muted">Nghe rồi chọn từ đúng</span>');
    } else {
      const w = x.w = x.en.replace(/[.?!]$/, '').split(' ');
      let b = shuffle(w); for (let n = 0; n < 9 && b.join(' ') === w.join(' '); n++) b = shuffle(w);
      G.bank = b.map(t => ({ t, used: false })); G.built = [];
      draw(); foot('', skip);
    }
    if (nx) IE.preSay(text(nx), acc());
    say(text(x));
  }

  /* ---------- Nghe – chọn từ ---------- */
  function pick(el) {
    if (!G || G.done || G.k !== 'ear') return;
    const x = G.x, w = x.o[+el.dataset.i], ok = w === x.a, other = x.p.w.find(y => y !== x.a), tip = SYM[x.p.s]; G.done = true;
    document.querySelectorAll('.ig-opt').forEach((b, i) => { b.disabled = true; if (x.o[i] === x.a) b.classList.add('ok'); else if (b === el) b.classList.add('bad'); });
    if (ok) {
      G.ok++; G.combo++; const p = 10 + Math.min(G.combo - 1, 5) * 2; G.score += p; stat(); H.sfx('ok');
      foot('correct', `<b>✅ Đúng! +${p} điểm${G.combo > 1 ? ' 🔥' + G.combo : ''}</b>`); later(step, 1000);
    } else {
      G.combo = 0; G.life--; G.miss.push(x); stat(); H.sfx('err'); H.buzz();
      foot('wrong', `<b>❌ Từ vừa đọc là “${esc(x.a)}”</b><div class="ig-cmp">${[x.a, other].map(sayBtn).join('')}</div><div class="small">/${esc(x.p.s)}/ trong “${esc(x.p.w[0])}”: ${esc(tip.mouth)}</div>${next}`);
    }
  }
  const sayBtn = t => `<button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(t)}" data-a="${acc()}" data-r="1">🔊 ${esc(t)}</button>`;

  /* ---------- Nghe – xếp câu ---------- */
  const skip = '<button class="btn btn-out btn-full" data-act="igSkip">Xem đáp án</button>';
  function draw() {
    const chip = (t, act, i, cls) => `<button class="chip-w ${cls || ''}" data-act="${act}" data-i="${i}">${esc(t)}</button>`, x = G.x;
    $('#igBox').innerHTML = `${listen}${x.vi ? `<p class="center muted small">${esc(x.vi)}</p>` : ''}
      <div class="slot gm-slot ig-slot ${G.state}">${G.built.map((b, k) => chip(G.bank[b].t, 'igUn', k)).join('')}</div>
      <div class="bank">${G.bank.map((y, i) => chip(y.t, 'igPut', i, y.used ? 'used' : '')).join('')}</div>`;
  }
  function put(el) {
    if (!G || G.done || G.k !== 'order') return;
    const i = +el.dataset.i; if (G.bank[i].used) return;
    G.bank[i].used = true; G.built.push(i); G.state = '';
    if (G.built.length < G.bank.length) return draw();
    if (G.built.map(b => G.bank[b].t).join(' ') === G.x.w.join(' ')) {
      const p0 = 10 + G.x.w.length, first = !G.tries; G.done = true; G.ok++; G.combo = first ? G.combo + 1 : 0;
      const p = first ? p0 + Math.min(G.combo - 1, 5) * 2 : Math.round(p0 / 2); G.score += p; G.state = 'ok'; H.sfx('ok'); stat(); draw(); say(G.x.en);
      foot('correct', `<b>✅ Đúng! +${p} điểm${G.combo > 1 ? ' 🔥' + G.combo : ''}</b><div>${esc(G.x.en)}</div>${next}`);
    } else {
      if (!G.tries++) G.miss.push(G.x);
      G.combo = 0; G.state = 'bad shake'; H.sfx('err'); H.buzz(); draw();
      foot('wrong', '<b>❌ Chưa đúng thứ tự</b><div>Nghe lại rồi chạm từ ở ô trên để gỡ ra xếp lại</div>' + skip);
    }
  }
  function un(el) { if (!G || G.done || G.k !== 'order') return; const k = +el.dataset.i; G.bank[G.built[k]].used = false; G.built.splice(k, 1); G.state = ''; draw(); }
  function show() {
    if (!G || G.done || G.k !== 'order') return;
    if (!G.tries++) G.miss.push(G.x);
    G.done = true; G.combo = 0; say(G.x.en); foot('wrong', `<b>Câu đúng:</b><div>${esc(G.x.en)}</div>${next}`);
  }

  function finish() {
    const g = G, I = INFO[g.k], lost = g.life <= 0, top = g.score > best(g.k); stop();
    if (top) best(g.k, g.score); const xp = Math.min(10, g.k === 'ear' ? Math.round(g.ok * 2 / 3) : g.ok); if (xp) H.addXp(xp); H.save(); H.sfx(g.ok && !lost ? 'win' : 'err');
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body center"><div class="gm-ico">${lost ? '💪' : top ? '🏆' : '🎉'}</div><h2>${lost ? 'Hết 3 mạng, thử lại nhé!' : top ? 'Kỷ lục mới!' : 'Hết ván!'}</h2>
      <div class="fin-stats" style="grid-template-columns:repeat(4,1fr)"><div><b>+${xp}</b><span>XP</span></div><div><b>${g.score}</b><span>Điểm</span></div><div><b>${g.ok}/${g.q.length}</b><span>${I.unit}</span></div><div><b>${best(g.k)}</b><span>Kỷ lục</span></div></div>
      ${g.miss.length ? `<h3 class="h3 gm-left">Cần nghe lại (${g.miss.length})</h3>${g.miss.map(x => `<div class="gm-miss">${g.k === 'ear' ? [x.a, x.p.w.find(y => y !== x.a)].map(sayBtn).join('') : `<button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(x.en)}" data-a="${acc()}" data-r="1" aria-label="Nghe">🔊</button><div>${esc(x.en)}</div>`}</div>`).join('')}` : ''}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="igStart" data-k="${g.k}">🔄 CHƠI LẠI</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="igMenu" data-k="${g.k}">${g.k === 'order' ? 'ĐỔI CHẶNG' : 'VỀ MÀN HÌNH TRÒ CHƠI'}</button></div>`);
  }
  const exit = () => { stop(); H.closeModal(); H.hideOv(); H.ieDraw(); };
  Object.assign(H.A, {
    igMenu: el => menu(el.dataset.k), igStart: el => start(el.dataset.k), igPick: pick, igPut: put, igUn: un, igSkip: show, igExit: exit,
    igNext: () => { if (G && G.done) step(); },
    igSay: el => { if (G) say(text(G.x), +el.dataset.r); },
    igAcc: el => { IE.setAccent(el.dataset.v); menu(el.dataset.k); },
    igStage: el => { const i = +el.dataset.i; if (!IE.unlocked(i)) return H.toast('🔒 Hoàn thành chặng trước để mở Stage ' + i); rec().st = i; H.save(); menu('order'); },
    igQuit: () => { if (!G) return exit(); H.modal('<h3>Thoát trò chơi?</h3><p class="muted">Nếu thoát, điểm ván này không được tính.</p><button class="btn btn-primary btn-full" data-act="closeModal">CHƠI TIẾP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="igExit">THOÁT</button>'); }
  });
  /* Nút vào trò chơi, hiện dưới danh sách chặng ở Lộ trình IELTS */
  H.ieGames = () => `<h3 class="h3">🎮 Trò chơi luyện nghe</h3>${[['ear', 'Phân biệt cặp dễ nhầm: ship / sheep, cat / cut…'], ['order', 'Nghe cả câu rồi xếp lại đúng thứ tự']].map(([k, sub]) => `<button class="ie-act" data-act="igMenu" data-k="${k}"><span class="ie-ico">${INFO[k].ico}</span><span style="flex:1;text-align:left"><b>${INFO[k].t}</b><br><small>${sub}</small></span><span>▶</span></button>`).join('')}`;
  H._ig = { get G() { return G; }, pairs, sents };
  if ($('#ieMain')) H.ieDraw();
})();
