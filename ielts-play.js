/* ===== TRÒ CHƠI TỪ VỰNG TIẾNG ANH: Lật thẻ nhớ, Đấu trùm cuối chặng. Từ lấy từ ielts-words.js, chỉ chơi được chặng đã mở ===== */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H, IE = H._ie, X = H.ieLex, D = window.IELTS_DATA.stages, HP = 20, ME = 5;
  const INFO = {
    flip: { ico: '🃏', t: 'Lật thẻ nhớ', unit: 'Cặp đúng', sub: 'Ghép từ tiếng Anh với nghĩa', how: ['Các thẻ đang úp gồm từ tiếng Anh và nghĩa. Mỗi lượt lật 2 thẻ, trúng cặp thì thẻ mở luôn.', 'Lật trúng liên tiếp được cộng thêm điểm, lật sai bị trừ 1 điểm.', 'Xong càng nhanh càng được cộng nhiều điểm thời gian.'] },
    boss: { ico: '⚔️', t: 'Đấu trùm cuối chặng', unit: 'Câu đúng', sub: 'Ôn tổng hợp cả chặng, hạ trùm nhận 20 💎', how: ['Ôn tổng hợp cả chặng: nghĩa của từ, chọn từ, nghe từ và nghe câu.', 'Trả lời đúng là đánh trúng trùm, cứ 3 câu đúng liên tiếp được một đòn mạnh gấp đôi.', 'Sai hoặc hết giờ thì trùm đánh lại. Bạn có 5 máu, trùm càng yếu thì thời gian càng ngắn.'] }
  };
  const BOSS = [['🐌', 'Ốc Sên Lười'], ['🦉', 'Cú Mọt Sách'], ['🐊', 'Cá Sấu Đầm Lầy'], ['🦈', 'Cá Mập Trắng'], ['🐉', 'Rồng Cổ Đại']];
  const rec = () => { const g = S.game = S.game || {}; g.ie = g.ie || {}; return g.ie.wd = Object.assign({ st: 0, n: 6, flip: {}, boss: {}, won: {} }, g.ie.wd || {}); };
  const best = (k, v) => { const r = rec(), i = k === 'flip' ? r.n : r.st; if (v != null) r[k][i] = v; return r[k][i] || 0; };
  const words = si => X.wordsOf(si).filter(x => /^[A-Za-z' -]{2,18}$/.test(x.w));
  const short = si => words(si).filter(x => x.w.length <= 11 && x.vi.length <= 22);
  let G = null, tm = 0;
  const stop = () => { clearInterval(tm); G = null; IE.stop(); };
  const head = (t, extra) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="ipQuit" aria-label="Thoát">✕</button><div class="ov-title">${t}</div>${extra || ''}</div>`;
  /* Tự dừng khi mở hộp thoại hoặc ẩn app: mỗi nhịp chỉ tính tối đa 0,2 giây */
  const run = f => { const g = G; let last = Date.now(); clearInterval(tm); tm = setInterval(() => { if (G !== g || !$('#ipBox')) return clearInterval(tm); const n = Date.now(), dt = Math.min(n - last, 200); last = n; if ($('#modal').classList.contains('hidden') && !document.hidden) f(dt); }, 100); };

  function menu(k) {
    stop(); const r = rec(), I = INFO[k]; if (!IE.unlocked(r.st)) r.st = 0;
    const B = BOSS[r.st];
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body"><div class="center gm-ico">${k === 'boss' ? B[0] : I.ico}</div>${k === 'boss' ? `<h3 class="center">${B[1]}${r.won[r.st] ? ' 👑' : ''}</h3>` : ''}
      <div class="card"><h3>Cách chơi</h3><ul class="gm-how">${I.how.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <h3 class="h3">Chọn chặng</h3><div class="chip-row gm-src">${D.map((s, i) => `<button class="chip ${r.st === i ? 'active' : ''}" data-act="ipSt" data-k="${k}" data-i="${i}">${IE.unlocked(i) ? k === 'boss' && r.won[i] ? '👑 ' : '' : '🔒 '}Stage ${i}</button>`).join('')}</div>
      ${k === 'flip' ? `<h3 class="h3">Số cặp thẻ</h3><div class="chip-row gm-src">${[6, 8, 10].map(n => `<button class="chip ${r.n === n ? 'active' : ''}" data-act="ipSize" data-n="${n}">${n} cặp</button>`).join('')}</div>` : ''}
      <p class="center"><b>🏆 Kỷ lục ${k === 'flip' ? r.n + ' cặp' : 'Stage ' + r.st}: ${best(k)} điểm</b></p></div><div class="ov-foot"><button class="btn btn-primary btn-full" data-act="ipStart" data-k="${k}">▶ BẮT ĐẦU</button></div>`);
  }
  function finish() {
    const g = G, k = g.k, I = INFO[k], top = g.score > best(k), xp = Math.min(10, k === 'flip' ? g.ok - 1 : Math.round(g.ok / 2)); stop();
    if (top) best(k, g.score); if (xp > 0) H.addXp(xp); H.save(); H.sfx(g.lost ? 'err' : 'win');
    H.showOv(`${head(I.ico + ' ' + I.t)}<div class="ov-body center"><div class="gm-ico">${g.lost ? '💪' : top ? '🏆' : '🎉'}</div><h2>${g.title || (top ? 'Kỷ lục mới!' : 'Hoàn thành!')}</h2><p class="muted">${g.end}</p>
      <div class="fin-stats" style="grid-template-columns:repeat(4,1fr)"><div><b>+${Math.max(0, xp)}</b><span>XP</span></div><div><b>${g.score}</b><span>Điểm</span></div><div><b>${g.ok}</b><span>${I.unit}</span></div><div><b>${best(k)}</b><span>Kỷ lục</span></div></div>
      ${g.miss.size ? `<h3 class="h3 gm-left">Cần ôn lại (${g.miss.size})</h3><div class="gm-left">${[...g.miss].map(x => x.w ? IE.wordRow(x) : `<div class="card"><b>${esc(x.en)}</b><div class="small">${esc(x.vi)}</div></div>`).join('')}</div>` : ''}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="ipStart" data-k="${k}">🔄 CHƠI LẠI</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="ipMenu" data-k="${k}">ĐỔI CHẶNG</button></div>`);
  }

  /* ---------- Lật thẻ nhớ ---------- */
  function flip() {
    const r = rec(), n = r.n, ws = X.pick(shuffle(short(r.st)), n);
    G = { k: 'flip', n, cards: shuffle(ws.flatMap(w => [{ w, en: true }, { w, en: false }])), open: [], ok: 0, score: 0, combo: 0, turns: 0, t: 0, wait: 0, miss: new Set() };
    H.showOv(`${head('🃏 <span id="ipN"></span>', '<span class="pill gems">⏱️ <b id="ipSec">0s</b></span><span class="pill gems">⭐ <b id="ipPt">0</b></span>')}<div class="gm-cards ip-cards" id="ipBox">${G.cards.map((c, i) => `<button class="gm-card" data-act="ipTurn" data-i="${i}"></button>`).join('')}</div>`);
    cards(); run(memo);
  }
  function cards() {
    const el = $('#ipBox').children;
    G.cards.forEach((c, i) => {
      const up = c.done || G.open.includes(i), b = el[i];
      b.className = `gm-card ${up ? 'up' : ''} ${c.done ? 'ok' : ''} ${c.bad ? 'bad' : ''}`; b.setAttribute('aria-label', up ? (c.en ? c.w.w : c.w.vi) : 'Thẻ úp ' + (i + 1));
      b.innerHTML = !up ? '<span>🐼</span>' : c.en ? `<b class="${c.w.w.length > 8 ? 'ip-s' : 'ip-w'}">${esc(c.w.w)}</b>` : `<em>${esc(c.w.vi)}</em>`;
    });
    $('#ipN').textContent = `${G.ok}/${G.n} cặp`; $('#ipPt').textContent = G.score;
  }
  function memo(dt) {
    if (G.ok < G.n) { G.t += dt; $('#ipSec').textContent = Math.floor(G.t / 1000) + 's'; }
    if (G.wait <= 0) return; G.wait -= dt; if (G.wait > 0) return;
    if (G.ok >= G.n) { const s = Math.floor(G.t / 1000), b = Math.max(0, G.n * 10 - s); G.score += b; G.end = `Xong ${G.n} cặp trong ${s} giây, ${G.turns} lượt lật${b ? ` • thưởng nhanh +${b}` : ''}.`; return finish(); }
    G.open.forEach(i => { G.cards[i].bad = false; }); G.open = []; cards();
  }
  function turn(el) {
    if (!G || G.k !== 'flip' || G.wait > 0) return; const i = +el.dataset.i, c = G.cards[i]; if (c.done || G.open.includes(i)) return;
    G.open.push(i); if (c.en) IE.say(c.w.w); if (G.open.length < 2) { H.sfx('tap'); return cards(); }
    const a = G.cards[G.open[0]]; G.turns++;
    if (a.w === c.w) { a.done = c.done = true; G.open = []; G.ok++; G.combo++; G.score += 10 + Math.min(G.combo - 1, 5) * 2; H.sfx('ok'); if (G.ok >= G.n) G.wait = 1300; }
    else { G.combo = 0; G.score = Math.max(0, G.score - 1); a.bad = c.bad = true; G.wait = 1300; H.sfx('err'); if (G.cards.some(x => x !== a && x.w === a.w && x.seen)) G.miss.add(a.w); a.seen = c.seen = true; }
    cards();
  }

  /* ---------- Đấu trùm ---------- */
  function boss() {
    const st = rec().st, W = words(st), SS = X.sents[st];
    G = { k: 'boss', st, W, SS, ws: shuffle(W), ss: shuffle(SS), n: 0, hp: HP, me: ME, ok: 0, score: 0, combo: 0, miss: new Set(), wait: 0, end: '' };
    H.showOv(`${head('⚔️ Trùm Stage ' + st, '<span class="pill gems">⭐ <b id="ipPt">0</b></span>')}<div class="gm-arena"><div class="gm-boss" id="ipBoss">${BOSS[st][0]}</div><div class="gm-hp"><div><b>${BOSS[st][1]}</b><span id="ipHpT"></span></div><div class="gm-bar"><i id="ipHp" class="low"></i></div><div><b>Bạn</b><span id="ipMe"></span></div></div></div>
      <div class="gm-time"><i id="ipBar"></i><b id="ipSec"></b></div><div class="ov-body" id="ipBox"></div><div id="ipFoot"></div>`);
    ask(); run(fight);
  }
  const foot = (c, h) => { const f = $('#ipFoot'); f.className = 'ov-foot gm-foot ' + c; f.innerHTML = h; };
  function ask() {
    const ty = ['vi', 'en', 'listen', 'vi', 'sent'][G.n++ % 5];
    if (ty === 'sent') { const s = G.ss[Math.floor(G.n / 5) % G.ss.length]; G.qu = { ty, a: s, opts: shuffle([s].concat(shuffle(G.SS.filter(x => x !== s)).slice(0, 3))) }; }
    else { if (!G.ws.length) G.ws = shuffle(G.W); const w = G.ws.pop(); G.qu = { ty, a: w, opts: shuffle(X.pick(shuffle(G.W).slice(0, 80), 4, w)) }; }
    G.full = G.left = (G.hp > 13 ? 15000 : G.hp > 6 ? 12000 : 10000) + (ty === 'sent' ? 6000 : 0); G.sel = null; G.wait = 0;
    foot('', '<span class="muted">Trả lời đúng để đánh trùm</span>'); draw(); $('#ipBox').scrollTop = 0; if (ty !== 'en') hear();
  }
  const hear = () => { if (G && G.qu) IE.say(G.qu.a.w || G.qu.a.en); };
  function draw() {
    const q = G.qu, sh = G.wait > 0, spk = '<button class="spk" data-act="ipHear" aria-label="Nghe lại">🔊</button>';
    const T = { vi: ['Từ này nghĩa là gì?', `<b class="gm-v">${esc(q.a.w)}</b><small class="muted">/${esc(q.a.p)}/</small>`], en: ['Từ nào đúng nghĩa?', `<b class="gm-v">${esc(q.a.vi)}</b>`], listen: ['Nghe và chọn từ đúng', spk], sent: ['Nghe câu và chọn nghĩa đúng', spk + (sh ? `<b>${esc(q.a.en)}</b>` : '')] }[q.ty];
    $('#ipBox').innerHTML = `<div class="gm-q"><small class="muted">${T[0]}</small>${T[1]}</div><div class="gm-opts ${q.ty === 'sent' ? 'one' : ''}">${q.opts.map((x, i) => `<button class="gm-opt ${sh ? (x === q.a ? 'ok' : i === G.sel ? 'bad' : 'dis') : ''}" data-act="ipAns" data-i="${i}">${esc(q.ty === 'en' || q.ty === 'listen' ? x.w : x.vi)}</button>`).join('')}</div>`;
    $('#ipPt').textContent = G.score; $('#ipHp').style.width = G.hp / HP * 100 + '%'; $('#ipHpT').textContent = G.hp + '/' + HP; $('#ipMe').textContent = '❤️'.repeat(G.me) + '🤍'.repeat(ME - G.me);
  }
  function fight(dt) {
    if (G.wait > 0) {
      G.wait -= dt; if (G.wait > 0) return;
      if (G.hp <= 0) {
        const r = rec(), first = !r.won[G.st]; G.score += G.me * 10; G.title = 'Hạ trùm Stage ' + G.st + '! 👑'; if (first) { r.won[G.st] = 1; S.gems += 20; }
        G.end = `Bạn còn ${G.me} máu, thưởng +${G.me * 10} điểm${first ? ' • lần đầu hạ trùm: +20 💎' : ''}.`; return finish();
      }
      if (G.me <= 0) { G.lost = true; G.title = 'Trùm thắng rồi!'; G.end = `Trùm chỉ còn ${G.hp}/${HP} máu. Ôn lại các mục dưới đây rồi phục thù nhé!`; return finish(); }
      return ask();
    }
    G.left = Math.max(0, G.left - dt); const b = $('#ipBar'); b.style.width = G.left / G.full * 100 + '%'; b.className = G.left < 4000 ? 'low' : ''; $('#ipSec').textContent = Math.ceil(G.left / 1000) + 's';
    if (G.left <= 0) hit(false);
  }
  function hit(ok) {
    const a = G.qu.a, el = $('#ipBoss'), card = a.w ? `<b>${esc(a.w)}</b> /${esc(a.p)}/<br>${esc(a.vi)}` : `${esc(a.en)}<br>${esc(a.vi)}`;
    if (ok) { G.ok++; G.combo++; const crit = G.combo % 3 === 0, d = Math.min(G.hp, crit ? 2 : 1), p = 10 + Math.min(G.combo - 1, 5) * 2; G.hp -= d; G.score += p; G.wait = 1300; H.sfx('ok'); foot('correct', `<b>${crit ? '💥 Đòn mạnh! −2' : '⚔️ Trúng! −1'} máu trùm • +${p} điểm</b><div>${card}</div>`); }
    else { G.me--; G.combo = 0; G.miss.add(a); G.wait = 2800; H.sfx('err'); H.buzz(); foot('wrong', `<b>${G.sel == null ? '⌛ Hết giờ' : '❌ Chưa đúng'}, trùm đánh bạn −1 ❤️</b><div>${card}</div>`); hear(); }
    el.className = 'gm-boss'; void el.offsetWidth; el.classList.add(ok ? 'hurt' : 'atk'); draw();
  }

  const exit = () => { stop(); H.closeModal(); H.hideOv(); H.ieDraw(); };
  Object.assign(H.A, {
    ipMenu: el => menu(el.dataset.k), ipStart: el => { stop(); (el.dataset.k === 'flip' ? flip : boss)(); }, ipTurn: turn, ipHear: hear, ipExit: exit,
    ipSt: el => { const i = +el.dataset.i; if (!IE.unlocked(i)) return H.toast('🔒 Hoàn thành chặng trước để mở Stage ' + i); rec().st = i; H.save(); menu(el.dataset.k); },
    ipSize: el => { rec().n = +el.dataset.n; H.save(); menu('flip'); },
    ipAns: el => { if (!G || G.k !== 'boss' || G.wait > 0) return; G.sel = +el.dataset.i; hit(G.qu.opts[G.sel] === G.qu.a); },
    ipQuit: () => { if (!G) return exit(); H.modal('<h3>Thoát trò chơi?</h3><p class="muted">Trò chơi đang tạm dừng. Nếu thoát, điểm ván này không được tính.</p><button class="btn btn-primary btn-full" data-act="closeModal">CHƠI TIẾP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="ipExit">THOÁT</button>'); }
  });
  const old = H.ieGames;
  H.ieGames = () => old() + '<h3 class="h3">🎮 Trò chơi từ vựng</h3>' + Object.keys(INFO).map(k => `<button class="ie-act" data-act="ipMenu" data-k="${k}"><span class="ie-ico">${INFO[k].ico}</span><span style="flex:1;text-align:left"><b>${INFO[k].t}</b><br><small>${INFO[k].sub}</small></span><span>▶</span></button>`).join('');
  H._ip = { get G() { return G; }, words, short };
  if ($('#ielts').dataset.built) H.ieDraw();
})();
