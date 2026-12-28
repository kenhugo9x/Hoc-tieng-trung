/* ===== BÀI 4 KỸ NĂNG (Ôn tập → Bài 4 kỹ năng): Nghe, Nói, Đọc, Viết theo bản tin PDF. Dữ liệu: BANTIN trong bantin.js ===== */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H;
  const SK = [['nghe', '🎧', 'Nghe'], ['noi', '🗣️', 'Nói'], ['doc', '📖', 'Đọc'], ['viet', '✍️', 'Viết']];
  const FIRST = 10, AGAIN = 3;   // XP lần đầu / làm lại (mỗi bài tối đa 1 lần làm lại được tính mỗi ngày)
  const rec = () => { const r = S.skill = S.skill || {}; r.done = r.done || {}; r.draft = r.draft || {}; return r; };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const key = (b, l, k) => b + ':' + l + ':' + k, hanN = t => (t.match(/[\u4e00-\u9fff]/g) || []).length;
  let G = null, tm = null;
  const stopT = () => { clearInterval(tm); tm = null; };
  const hush = () => { stopT(); try { speechSynthesis.cancel(); } catch (e) { } };
  H.SKILL_COUNT = () => BANTIN.reduce((n, b) => n + b.lv.length * SK.length, 0);

  function menu() {
    hush(); G = null; const dn = rec().done;
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="skClose" aria-label="Đóng">✕</button><b style="flex:1">📰 Bài 4 kỹ năng</b></div><div class="ov-body">
      ${BANTIN.map(b => `<h3 class="h3">Bản tin ${b.date}</h3>${b.lv.map((l, i) => `<div class="card"><h3>${esc(l.t)} <small>${SK.filter(s => dn[key(b.id, i, s[0])]).length}/4</small></h3>
        <div class="two">${SK.map(([k, ico, t]) => `<button class="btn btn-out" data-act="skOpen" data-b="${b.id}" data-l="${i}" data-k="${k}">${dn[key(b.id, i, k)] ? '✅' : ico} ${t}</button>`).join('')}</div></div>`).join('')}`).join('')}
      <p class="muted small center">Từ và câu mới của bản tin nằm trong tab Học, cuối phần HSK 3, HSK 4 và HSK 7–9.</p></div>`);
  }
  const line = (x, n) => {
    const [z, p, v] = x.s.split('|'), py = H.py(p);
    return `<div class="sq-gram"><div style="display:flex;gap:10px;align-items:center"><button class="btn btn-out btn-sm" data-act="say" data-t="${esc(z)}" aria-label="Nghe">🔊</button>${x.who ? `<b>${x.who}</b>` : ''}
      <div style="flex:1;min-width:0" id="skL${n}">${x.hide ? `<button class="btn btn-out btn-sm" data-act="skShow" data-n="${n}">👁 Hiện chữ</button>` : ''}<div class="${x.hide ? 'hidden' : ''}"><div class="font-zh" style="font-size:20px">${esc(z)}</div>${py ? `<div class="py small">${py}</div>` : ''}<div class="muted small">${esc(v)}</div></div></div></div></div>`;
  };
  const DRAW = {
    line, note: x => `<div class="sq-gram small">💡 ${esc(x.t)}</div>`,
    quiz: (x, n) => `<div class="card" id="skQ${n}" style="margin-top:10px"><b class="font-zh">${esc(x.q)}</b><div style="display:grid;gap:8px;margin-top:8px">${x.o.map((o, i) => `<button class="opt font-zh" data-act="skPick" data-n="${n}" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="sk-fb small" style="margin-top:8px"></div></div>`,
    order: (x, n) => `<div class="card" id="skQ${n}" style="margin-top:10px"><b>Xếp thành câu đúng</b><div class="sk-ans" style="display:flex;flex-wrap:wrap;gap:8px;min-height:50px;margin:10px 0;padding-bottom:8px;border-bottom:2px dashed var(--border)"></div><div class="sk-bank" style="display:flex;flex-wrap:wrap;gap:8px"></div><div class="sk-fb small" style="margin-top:8px"></div></div>`,
    say: x => `<div class="card" style="margin-top:10px"><b>🗣️ ${esc(x.t)}</b><button class="btn btn-secondary btn-full" style="margin-top:10px" data-act="skTimer" data-s="${x.sec}">⏱️ BẮT ĐẦU ${x.sec} GIÂY</button><p class="muted small">App chỉ đếm giờ, không ghi âm và không chấm phần này.</p></div>`,
    write: (x, n) => `<div class="card" style="margin-top:10px"><b>✍️ ${esc(x.t)}</b><textarea id="skW" class="font-zh" data-n="${n}" rows="7" style="width:100%;box-sizing:border-box;margin-top:10px;font-size:18px;padding:10px;border-radius:12px;border:2px solid var(--border);background:var(--surface);color:var(--text)" placeholder="用中文写…">${esc(rec().draft[G.key] || '')}</textarea><p class="small" id="skWn"></p><p class="muted small">App đếm số chữ${x.any ? ' và kiểm tra ' + x.any.join('/') : ''}, không chấm ngữ pháp.</p></div>`
  };
  function open(b, l, k) {
    hush(); const bt = BANTIN.find(x => x.id === b), lv = bt.lv[l], sk = SK.find(s => s[0] === k);
    G = { key: key(b, l, k), items: lv[k], st: {}, need: 0, ok: 0, fin: false };
    if (H.preVoice) H.preVoice(G.items.filter(x => x.s).map(x => x.s.split('|')[0]));   // tải trước MP3 của bài
    G.need = G.items.filter(x => x.k === 'quiz' || x.k === 'order').length;
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="skMenu" aria-label="Quay lại">←</button><b style="flex:1">${sk[1]} ${sk[2]} <small class="muted">${esc(lv.t)}</small></b></div>
      <div class="ov-body">${G.items.map((x, n) => DRAW[x.k](x, n)).join('')}</div>
      <div class="ov-foot"><button class="btn btn-primary btn-full" data-act="skDone">HOÀN THÀNH</button></div>`);
    G.items.forEach((x, n) => { if (x.k === 'order') { let w; do w = shuffle(x.w.map((_, i) => i)); while (w.every((v, i) => v === i)); G.st[n] = { bank: w, ans: [] }; drawOrder(n); } });
    const t = $('#skW'); if (t) { t.addEventListener('input', () => { rec().draft[G.key] = t.value; H.save(); count(); }); count(); }
  }
  const wState = () => { const t = $('#skW'); if (!t) return null; const x = G.items[+t.dataset.n], n = hanN(t.value), has = !x.any || x.any.some(c => t.value.includes(c)); return { x, n, has, min: Math.ceil(x.min * 0.6) }; };
  const count = () => { const w = wState(); $('#skWn').textContent = `${w.n}/${w.x.min} chữ` + (w.x.any ? (w.has ? ' • ✅ đã có ' : ' • chưa có ') + w.x.any.join('/') : ''); };
  function drawOrder(n) {
    const x = G.items[n], s = G.st[n], c = $('#skQ' + n), chip = (i, a) => `<button class="chip-w font-zh" data-act="skMove" data-n="${n}" data-i="${i}">${esc(x.w[i])}</button>`;
    c.querySelector('.sk-ans').innerHTML = s.ans.map(chip).join(''); c.querySelector('.sk-bank').innerHTML = s.bank.map(chip).join('');
    if (s.bank.length) { c.querySelector('.sk-fb').innerHTML = ''; return; }
    const ok = s.ans.every((v, i) => v === i);
    if (s.first == null) { s.first = ok; if (ok) G.ok++; }
    if (ok) s.done = true; H.sfx(ok ? 'ok' : 'err');
    const [z, p, v] = x.s.split('|');
    c.querySelector('.sk-fb').innerHTML = ok ? `<span class="okc">✅ Chính xác!</span> <button class="btn btn-out btn-sm" data-act="say" data-t="${esc(z)}" aria-label="Nghe">🔊</button><div class="py">${H.py(p)}</div><div>${esc(v)}</div><div class="muted">${esc(x.why)}</div>` : '<span class="badc">❌ Chưa đúng, chạm vào từ để xếp lại.</span>';
  }
  function done() {
    if (!G || G.fin) return;
    if (G.items.some((x, n) => (x.k === 'quiz' || x.k === 'order') && !(G.st[n] && G.st[n].done))) return H.toast('Hãy làm hết các câu hỏi trước nhé.');
    const w = wState();
    if (w && w.n < w.min) return H.toast(`Hãy viết ít nhất ${w.min} chữ Hán.`);
    if (w && !w.has) return H.toast('Bài cần có ít nhất một câu ' + w.x.any.join(' hoặc ') + '.');
    G.fin = true; hush();
    const r = rec(), old = r.done[G.key], xp = !old ? FIRST : old === today() ? 0 : AGAIN;
    r.done[G.key] = today(); H.save(); if (xp) H.addXp(xp); H.sfx('win');
    H.showOv(`<div class="fin"><div class="fin-ico">📰</div><h2>Hoàn thành!</h2>${G.need ? `<p class="muted">Đúng ngay lần đầu ${G.ok}/${G.need} câu</p>` : ''}
      <div class="fin-stats" style="grid-template-columns:1fr"><div><b>+${xp}</b><span>XP</span></div></div>${xp ? '' : '<p class="muted small">Hôm nay bài này đã được tính XP rồi.</p>'}<button class="btn btn-primary btn-full" data-act="skMenu">TIẾP TỤC</button></div>`);
  }
  Object.assign(H.A, {
    skMenu: menu, skDone: done, skOpen: el => open(el.dataset.b, +el.dataset.l, el.dataset.k),
    skClose: () => { hush(); G = null; H.hideOv(); H.rerender(); },
    skShow: el => { el.nextElementSibling.classList.remove('hidden'); el.remove(); },
    skPick: el => {
      const n = +el.dataset.n, x = G.items[n]; if (G.st[n]) return;
      const ok = +el.dataset.i === x.a; G.st[n] = { done: true }; if (ok) G.ok++;
      const c = $('#skQ' + n); el.classList.add(ok ? 'ok' : 'bad'); c.querySelectorAll('.opt')[x.a].classList.add('ok');
      c.querySelector('.sk-fb').innerHTML = `<span class="${ok ? 'okc' : 'badc'}">${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'}</span> <span class="font-zh">${esc(x.why)}</span>`; H.sfx(ok ? 'ok' : 'err');
    },
    skMove: el => {
      const n = +el.dataset.n, i = +el.dataset.i, s = G.st[n]; if (s.done) return;
      const f = s.bank.includes(i) ? [s.bank, s.ans] : [s.ans, s.bank]; f[0].splice(f[0].indexOf(i), 1); f[1].push(i); drawOrder(n);
    },
    skTimer: el => {
      if (tm) { stopT(); el.textContent = `⏱️ BẮT ĐẦU ${el.dataset.s} GIÂY`; return; }
      const end = Date.now() + el.dataset.s * 1000, tick = () => { const r = Math.ceil((end - Date.now()) / 1000); if (r <= 0) { stopT(); el.textContent = '✅ HẾT GIỜ, NÓI LẠI'; H.sfx('win'); } else el.textContent = `⏹ CÒN ${r} GIÂY`; };
      tm = setInterval(tick, 250); tick();
    }
  });
})();
