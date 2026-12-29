/* ===== VIDEO HỘI THOẠI TIẾNG ANH: hoạt hình + phụ đề + giọng Anh-Anh/Anh-Mỹ, đóng vai, bài tập nghe. Nội dung: ielts-dialogs.js, nhân vật: listen.js ===== */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H, IE = H._ie, D = window.IELTS_DATA.stages, person = H._LS.person;
  const two = s => s.split('\n').map(x => x.split('|'));
  const ALL = window.IELTS_DIALOGS.map(d => ({ d, key: two(d.key), qs: two(d.qs), lines: two(d.l).map(([r, en, vi], i) => ({ r, en, vi, n: i + 1, id: d.id })) }));
  const acc = () => IE.ST.accent === 'en-US' ? 'us' : 'gb', src = l => `audio/en/d/${l.id}/${l.n}-${acc()}.mp3`;
  const rec = () => { const g = S.game = S.game || {}; g.ie = g.ie || {}; return g.ie.dl = g.ie.dl || {}; };

  /* ---------- Phát MP3 (tải thành blob để xem lại được khi không có mạng) ---------- */
  const au = new Audio(), blobs = new Map(); let token = 0, warned = false, G = null;
  const load = s => { if (!blobs.has(s)) blobs.set(s, fetch(s).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b.type ? b : new Blob([b], { type: 'audio/mpeg' }))).catch(() => { blobs.delete(s); return ''; })); return blobs.get(s); };
  const hush = () => { token++; au.pause(); au.onended = au.onerror = null; IE.stop(); };
  function play(l, rate, done) {
    hush(); const t = token; let used = false;
    const end = () => { if (t === token) { au.onended = au.onerror = null; if (done) done(); } };
    const back = () => { if (t !== token || used) return; used = true; if (!warned) { warned = true; H.toast('Chưa tải được file MP3, tạm dùng giọng đọc của máy.'); } au.pause(); IE.say(l.en, null, rate); setTimeout(end, 1200 + l.en.length * 75 / rate); };
    const late = setTimeout(back, 8000);
    load(src(l)).then(u => {
      clearTimeout(late); if (t !== token || used) return; if (!u) return back();
      au.src = u; au.playbackRate = au.defaultPlaybackRate = rate; au.preservesPitch = au.webkitPreservesPitch = true; au.onended = end; au.onerror = back;
      const p = au.play(); if (p) p.catch(e => { if (t !== token || e.name === 'AbortError') return; if (e.name === 'NotAllowedError') { H.toast('Bấm ▶ để nghe'); if (G && G.playing) pause(); } else back(); });
    });
  }

  /* ---------- Danh sách ---------- */
  const head = (t, act, x = '') => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="${act}" aria-label="Quay lại">✕</button><div class="ov-title">${t}</div>${x}</div>`;
  let only = null;   // null: cả 5 chặng; số: chỉ một chặng
  function menu(st) {
    hush(); G = null; only = st; const r = rec();
    H.showOv(`${head('🎬 Video hội thoại tiếng Anh', 'itQuit')}<div class="ov-body"><p class="muted small">Xem nhân vật nói chuyện, phụ đề chạy theo giọng đọc. Sau đó đóng vai để tập nói và làm bài tập nghe. Đoạn đã xem một lần thì lần sau xem được cả khi không có mạng.</p>
      ${D.map((s, si) => st != null && st !== si ? '' : `<h3 class="h3">${IE.unlocked(si) ? s.ico : '🔒'} ${esc(s.name)}</h3><div class="lv-grid">${ALL.map(({ d }, i) => d.st !== si ? '' : `<button class="lv-card ${IE.unlocked(si) ? '' : 'it-lock'}" data-act="itOpen" data-i="${i}"><div class="lv-th" style="background:linear-gradient(${d.bg})">${person(d.a)}${person(d.b)}<i>${IE.unlocked(si) ? '▶' : '🔒'}</i></div><b>${d.ico} ${esc(d.t)}${r[d.id] != null ? ` <small class="muted">${r[d.id]}%</small>` : ''}</b></button>`).join('')}</div>`).join('')}</div>`);
  }

  /* ---------- Video ---------- */
  function open(i) {
    const { d, lines } = ALL[i]; if (!IE.unlocked(d.st)) return H.toast('🔒 Hoàn thành chặng trước để mở Stage ' + d.st);
    hush(); G = { mode: 'video', i, d, lines, cur: 0, playing: true, rate: 1, sub: 2, role: false }; lines.forEach(l => load(src(l)));
    H.showOv(`${head(d.ico + ' ' + esc(d.t), 'itMenu', '<button class="btn btn-out btn-sm" data-act="itAcc" id="itAcc" aria-label="Đổi giọng"></button>')}<div class="lv-stage" data-act="itPlay" style="background:linear-gradient(${d.bg})"><div class="lv-deco">${d.deco.split(' ').map(x => `<span>${x}</span>`).join('')}</div>
      <div class="lv-p" id="itA"><em>${d.a.t}</em>${person(d.a)}</div><div class="lv-p" id="itB"><em>${d.b.t}</em>${person(d.b)}</div><div class="lv-big" id="itBig"></div></div>
      <div class="lv-sub it-sub" id="itS"></div><div class="ov-foot"><div class="lv-bar">${lines.map((l, k) => `<button data-act="itTo" data-i="${k}" aria-label="Câu ${k + 1}"><i></i></button>`).join('')}</div><div class="ls-ctl" id="itC"></div><div class="ls-ctl"><button class="btn btn-out" data-act="itText">📄 Lời thoại</button><button class="btn btn-out" data-act="itRole" id="itR"></button></div><button class="btn btn-primary btn-full" data-act="itQuiz">✏️ LÀM BÀI TẬP</button></div>`);
    scene(0);
  }
  function draw() {
    const l = G.lines[G.cur], on = G.playing && G.talk, w = G.wait;
    $('#itA').className = 'lv-p' + (l.r === 'a' ? on ? ' talk' : '' : ' off'); $('#itB').className = 'lv-p' + (l.r === 'b' ? on ? ' talk' : '' : ' off');
    $('#itBig').textContent = w ? '🎤' : G.playing ? '' : G.over ? '↻' : '▶'; $('#itAcc').textContent = acc() === 'us' ? '🇺🇸 Mỹ' : '🇬🇧 Anh'; $('#itR').textContent = G.role ? '🎭 Thôi đóng vai' : '🎭 Đóng vai';
    $('#itS').className = 'lv-sub it-sub ' + (l.r === 'a' ? 'bot' : 'user');
    $('#itS').innerHTML = (w ? '<small class="okc">🎤 Đến lượt bạn, hãy nói to câu này</small>' : `<small>${esc(G.d[l.r].t)}</small>`) + (G.sub || w ? `<div class="it-en">${esc(l.en)}</div>${G.sub === 2 ? `<div class="lv-vi">${esc(l.vi)}</div>` : ''}` : '<div class="muted">Đang tắt phụ đề</div>');
    document.querySelectorAll('.lv-bar button').forEach((b, k) => { b.className = k < G.cur || G.over ? 'done' : k === G.cur ? 'now' : ''; });
    $('#itC').innerHTML = w ? '<button class="btn btn-out" data-act="itHear">🔊 Nghe mẫu</button><button class="btn btn-secondary" data-act="itSaid">Nói xong →</button>'
      : `<button class="btn btn-secondary" data-act="itPlay">${G.playing ? '⏸ Dừng' : G.over ? '↻ Xem lại' : '▶ Phát'}</button><button class="btn btn-out" data-act="itRate">${G.rate < 1 ? '🐢 Chậm' : '🐇 Thường'}</button><button class="btn btn-out" data-act="itSub">💬 ${['Tắt', 'Anh', 'Anh–Việt'][G.sub]}</button>`;
  }
  const pause = () => { hush(); G.playing = G.wait = false; draw(); };
  function scene(i) {
    const g = G; hush(); G.cur = i; G.over = G.wait = false;
    if (G.role && G.lines[i].r === 'b') { G.wait = true; G.talk = false; return draw(); }
    G.talk = true; draw();
    play(G.lines[i], G.rate, () => { const t = token; G.talk = false; draw(); setTimeout(() => { if (G === g && t === token && G.playing) after(); }, 600); });
  }
  const after = () => { if (G.cur + 1 < G.lines.length) return scene(G.cur + 1); G.playing = G.wait = false; G.over = true; draw(); };
  const isV = () => G && G.mode === 'video';

  /* ---------- Bài tập nghe ---------- */
  const T = { ask: 'Trả lời câu hỏi về đoạn hội thoại', mean: 'Nghe và chọn nghĩa đúng', fill: 'Nghe và điền từ còn thiếu', order: 'Nghe và xếp lại câu' };
  const wd = s => s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || [], low = s => s.toLowerCase();
  const NAMES = new Set(ALL.flatMap(({ d }) => [d.a.t, d.b.t]).concat('Canada', 'London', 'David', 'Brown', 'Rome').map(low));
  const bank = si => [...new Set(ALL.filter(x => x.d.st === si).flatMap(x => x.lines).flatMap(l => wd(l.en)).filter(w => /^[a-z]{4,}$/.test(w)))];
  function makeQs(i) {
    const { d, lines, qs } = ALL[i], W = bank(d.st), other = ALL.filter(x => x.d.st === d.st).flatMap(x => x.lines);
    let nO = 0, nK = 0;
    const ls = shuffle(lines).map(l => {
      const ws = wd(l.en), one = !/[.?!…] /.test(l.en); let k = ws.length > 3 && ws.length < (one ? 11 : 10) && nO < 3 ? (nO++, 'order') : ['fill', 'mean'][nK++ % 2]; const c = ws.filter(w => /^[a-z]{4,}$/.test(w) && !NAMES.has(w) && ws.indexOf(w) === ws.lastIndexOf(w));
      if (k === 'fill' && !c.length) k = 'mean';
      if (k === 'mean') return { k, l, o: shuffle([l].concat(shuffle(other.filter(x => x !== l && x.vi !== l.vi)).slice(0, 2)).map(x => ({ t: x.vi, ok: x === l }))) };
      if (k === 'fill') { const w = shuffle(c).sort((a, b) => b.length - a.length)[Math.random() < .6 ? 0 : c.length > 1 ? 1 : 0]; return { k, l, w, o: shuffle([w].concat(shuffle(W.filter(x => x.slice(0, 4) !== w.slice(0, 4) && !ws.includes(x) && Math.abs(x.length - w.length) < 4)).slice(0, 3)).map(x => ({ t: x, ok: x === w }))) }; }
      const a = ws.map((w, j) => j || /^I\b/.test(w) || NAMES.has(low(w)) ? w : low(w)); let b = shuffle(a.map((_, j) => j)); for (let n2 = 0; n2 < 9 && b.map(j => a[j]).join(' ') === a.join(' '); n2++) b = shuffle(b);
      return { k, l, a, bank: b.map(j => a[j]), built: [] };
    });
    return qs.map(q => ({ k: 'ask', q: q[0], o: shuffle(q.slice(1).map((t, j) => ({ t, ok: !j }))) })).concat(ls);
  }
  function quiz() { const i = G.i, r = G.rate; hush(); G = { mode: 'quiz', i, d: ALL[i].d, lines: ALL[i].lines, rate: r, n: 0, ok: 0, qs: makeQs(i), miss: [] }; H.showOv(`${head('✏️ <span id="itN"></span>', 'itBack')}<div class="ov-body" id="itQ"></div><div class="ov-foot" id="itF"></div>`); ask(); }
  const hear = r => { const q = G.qs[G.n]; if (q.l) return play(q.l, r || 1); const g = G, n = G.n; const go = i => { if (G === g && G.n === n && i < G.lines.length) play(G.lines[i], r || 1, () => { const t = token; setTimeout(() => { if (t === token) go(i + 1); }, 400); }); }; go(0); };
  function ask() { G.sel = null; G.done = false; drawQ(); $('#itQ').scrollTop = 0; if (G.qs[G.n].l) hear(); else hush(); }
  function drawQ() {
    const q = G.qs[G.n], c = G.done; $('#itN').textContent = `Câu ${G.n + 1}/${G.qs.length}`;
    let h = `<h3 class="q-h">${T[q.k]}</h3><div class="ls-ask"><button class="spk" data-act="itHearQ" data-r="1" aria-label="Nghe">🔊</button><button class="btn btn-out" data-act="itHearQ" data-r="0.75">🐢 Nghe chậm</button></div>`;
    if (q.k === 'ask') h += `<p class="center"><b>${esc(q.q)}</b></p>`;
    if (q.k === 'fill') h += `<div class="ls-gap it-gap">${esc(q.l.en).replace(new RegExp('\\b' + q.w + '\\b'), `<u>${c ? q.w : '______'}</u>`)}</div>`;
    if (q.k === 'order') h += `<div class="slot">${q.built.map((b, i) => `<button class="chip-w" data-act="itUn" data-i="${i}">${esc(q.bank[b])}</button>`).join('')}</div><div class="bank">${q.bank.map((b, i) => `<button class="chip-w ${q.built.includes(i) ? 'used' : ''}" data-act="itPut" data-i="${i}">${esc(b)}</button>`).join('')}</div>`;
    else h += `<div class="ls-opts ${q.k === 'fill' ? 'two' : ''}">${q.o.map((o, i) => `<button class="gm-opt ${c ? (o.ok ? 'ok' : G.sel === i ? 'bad' : 'dis') : ''}" data-act="itAns" data-i="${i}">${esc(o.t)}</button>`).join('')}</div>`;
    $('#itQ').innerHTML = h; const f = $('#itF');
    if (!c) { f.className = 'ov-foot'; f.innerHTML = q.k === 'order' ? `<button class="btn btn-primary btn-full" data-act="itCheck" ${q.built.length === q.bank.length ? '' : 'disabled'}>KIỂM TRA</button>` : `<div class="muted small center">${q.k === 'ask' ? 'Bấm 🔊 để nghe lại cả đoạn' : 'Chọn một đáp án'}</div>`; return; }
    f.className = 'ov-foot ' + (G.right ? 'correct' : 'wrong');
    f.innerHTML = `<div class="fb ${G.right ? 'ok' : 'err'}">${G.right ? '🎉 Chính xác!' : '❌ Chưa đúng'}<div class="fb-d">${q.l ? `<b>${esc(q.l.en)}</b><br>${esc(q.l.vi)}` : `Đáp án: <b>${esc(q.o.find(o => o.ok).t)}</b>`}</div></div><button class="btn btn-primary btn-full" data-act="itNext">TIẾP TỤC</button>`;
  }
  function mark(ok) { const q = G.qs[G.n]; G.done = true; G.right = ok; if (ok) G.ok++; else { H.buzz(); if (q.l) G.miss.push(q.l); IE.addMis(G.d.st, 'Hội thoại', q.q || q.l.en, q.o ? q.o[G.sel].t : q.built.map(b => q.bank[b]).join(' '), q.o ? q.o.find(o => o.ok).t : q.a.join(' ')); } H.sfx(ok ? 'ok' : 'err'); drawQ(); }
  function finish() {
    hush(); const g = G, pc = Math.round(g.ok / g.qs.length * 100), r = rec(), had = r[g.d.id] >= 60, xp = pc >= 60 ? IE.winDay('dl:' + g.d.id, had ? 4 : 12) : 0;
    r[g.d.id] = Math.max(r[g.d.id] || 0, pc); H.save(); H.sfx(pc >= 60 ? 'win' : 'err'); G.mode = 'end';
    H.showOv(`${head(g.d.ico + ' ' + esc(g.d.t), 'itMenu')}<div class="ov-body center"><div class="gm-ico">${pc === 100 ? '🏆' : pc >= 60 ? '🎉' : '💪'}</div><h2>${pc === 100 ? 'Hoàn hảo!' : pc >= 60 ? 'Xong bài hội thoại!' : 'Xem lại video rồi thử lần nữa nhé!'}</h2>
      <div class="fin-stats"><div><b>${g.ok}/${g.qs.length}</b><span>Câu đúng</span></div><div><b>${pc}%</b><span>Chính xác</span></div><div><b>+${xp}</b><span>XP</span></div></div>${keys(g.i)}
      ${g.miss.length ? `<h3 class="h3 gm-left">Nghe lại (${g.miss.length})</h3>${g.miss.map(row).join('')}` : ''}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="itOpen" data-i="${g.i}">🎬 XEM LẠI VIDEO</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="itMenu">CHỌN ĐOẠN KHÁC</button></div>`);
  }
  const row = l => `<div class="gm-miss"><button class="btn btn-out btn-sm" data-act="itLine" data-i="${l.n - 1}" aria-label="Nghe">🔊</button><div><b>${esc(l.en)}</b><br>${esc(l.vi)}</div></div>`;
  const keys = i => `<div class="card gm-left"><h3>💡 Mẫu câu nên nhớ</h3>${ALL[i].key.map(k => `<p><b>${esc(k[0])}</b><br><span class="small muted">${esc(k[1])}</span></p>`).join('')}</div>`;

  const quit = () => { hush(); G = null; H.hideOv(); H.ieDraw(); };
  Object.assign(H.A, {
    itList: el => menu(el.dataset.i === undefined ? null : +el.dataset.i), itMenu: () => menu(only), itOpen: el => open(+el.dataset.i), itQuit: quit,
    itPlay: () => { if (!isV() || G.wait) return; if (G.playing) return pause(); G.playing = true; scene(G.over ? 0 : G.cur); },
    itTo: el => { if (isV()) { G.playing = true; scene(+el.dataset.i); } },
    itRate: () => { if (isV()) { G.rate = G.rate < 1 ? 1 : 0.75; au.playbackRate = G.rate; draw(); } },
    itSub: () => { if (isV()) { G.sub = (G.sub + 2) % 3; draw(); } },
    itRole: () => { if (!isV()) return; G.role = !G.role; G.playing = true; if (G.role) H.toast('Bạn đóng vai ' + G.d.b.t + '. App nói câu của ' + G.d.a.t + ', bạn nói câu còn lại.'); scene(0); },
    itHear: () => { if (isV()) play(G.lines[G.cur], G.rate); }, itSaid: () => { if (isV() && G.wait) { hush(); after(); } },
    itAcc: () => { if (!isV()) return; IE.setAccent(acc() === 'us' ? 'en-GB' : 'en-US'); G.lines.forEach(l => load(src(l))); if (G.playing && !G.wait) scene(G.cur); else draw(); },
    itText: () => { if (!isV()) return; if (G.playing) pause(); H.modal(`<h3>📄 ${esc(G.d.t)}</h3><div class="it-tx">${G.lines.map(l => `<div class="small muted">${esc(G.d[l.r].t)}</div>` + row(l)).join('')}${keys(G.i)}</div><button class="btn btn-primary btn-full" data-act="itTextX">ĐÓNG</button>`); },
    itTextX: () => { hush(); H.closeModal(); if (isV()) draw(); },
    itLine: el => { if (G) play(G.lines[+el.dataset.i], 1); }, itQuiz: () => { if (G) quiz(); },
    itHearQ: el => { if (G && G.qs) hear(+el.dataset.r); }, itAns: el => { if (!G || G.done || !G.qs) return; G.sel = +el.dataset.i; hush(); mark(G.qs[G.n].o[G.sel].ok); },
    itPut: el => { const q = G.qs[G.n], i = +el.dataset.i; if (G.done || q.built.includes(i)) return; q.built.push(i); H.sfx('tap'); drawQ(); },
    itUn: el => { if (G.done) return; G.qs[G.n].built.splice(+el.dataset.i, 1); drawQ(); },
    itCheck: () => { const q = G.qs[G.n]; if (!G.done && q.built.length === q.bank.length) mark(q.built.map(b => q.bank[b]).join(' ') === q.a.join(' ')); },
    itNext: () => { if (!G || !G.done) return; G.n++; if (G.n < G.qs.length) ask(); else finish(); },
    itBack: () => { hush(); H.modal('<h3>Thoát bài tập?</h3><p class="muted">Kết quả bài này sẽ không được lưu.</p><button class="btn btn-primary btn-full" data-act="closeModal">LÀM TIẾP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="itLeave">THOÁT</button>'); },
    itLeave: () => { H.closeModal(); menu(only); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && G) { if (isV() && G.playing && !G.wait) pause(); else hush(); } });

  /* Nút vào: cuối Lộ trình (cả 5 chặng) và trong từng chặng */
  const btn = (i, sub) => `<button class="ie-act" data-act="itList" ${i == null ? '' : `data-i="${i}"`}><span class="ie-ico">🎬</span><span style="flex:1;text-align:left"><b>Video hội thoại</b><br><small>${sub}</small></span><span>▶</span></button>`;
  H.ieTalk = { stage: si => { const a = ALL.filter(x => x.d.st === si); return btn(si, `${a.length} đoạn hoạt hình có giọng đọc • đã qua ${a.filter(x => rec()[x.d.id] >= 60).length}/${a.length}`); } };
  const old = H.ieGames; H.ieGames = () => '<h3 class="h3">🎬 Hội thoại</h3>' + btn(null, ALL.length + ' đoạn hoạt hình có giọng đọc, phụ đề, đóng vai') + old();
  H._it = { get G() { return G; }, ALL, au, src, makeQs };
  if ($('#ielts').dataset.built) H.ieDraw();
})();
