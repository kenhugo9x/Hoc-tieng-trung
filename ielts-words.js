/* ===== TỪ VỰNG IELTS THEO CHỦ ĐỀ: bài học nhỏ 12 từ, ôn ngắt quãng, tra cứu. Dữ liệu: ielts-lex.js + từ cốt lõi trong ielts-data.js =====
 * Lưu riêng ở khóa ielts_lex: { done: { 'cấp:chủ đề': [số bài] }, srs: { từ: [bậc, ngày đến hạn] } }. Không tính vào điều kiện mở chặng. */
(function () {
  'use strict';
  const { $, esc, shuffle } = H, IE = H._ie, D = window.IELTS_DATA.stages, KEY = 'ielts_lex', LEN = 12, PAGE = 60, DAY = 864e5;
  const GAP = [1, 3, 7, 14, 30, 60, 120];   // số ngày chờ theo bậc nhớ
  const EX = {}, SENT = D.map(() => []);
  window.IELTS_LEX_EX.split('\n').forEach(l => { const [lv, w, en, vi] = l.split('|'); EX[w] = en + ' – ' + vi; SENT[lv - 1].push({ en, vi }); });
  const TH = [];   // mọi chủ đề: { si, id, t, ico, ws }
  D.forEach((s, si) => TH.push({ si, id: (si + 1) + ':core', t: 'Từ cốt lõi của chặng', ico: '⭐', ws: s.vocab.map(x => ({ w: x.w, p: x.p, vi: x.vi, ex: x.ex })) }));
  window.IELTS_LEX.forEach(([lv, t, ico, s]) => TH.push({ si: lv - 1, id: lv + ':' + t, t, ico, ws: s.split('\n').map(l => { const [w, p, vi] = l.split('|'); return { w, p, vi, ex: EX[w] || '' }; }) }));
  const BY = new Map(); TH.forEach(t => t.ws.forEach(x => { x.si = t.si; if (!BY.has(x.w)) BY.set(x.w, x); }));
  const of = si => TH.filter(t => t.si === si), wordsOf = si => [].concat(...of(si).map(t => t.ws));
  const nLes = t => Math.max(1, t.ws.length % LEN < 5 ? Math.floor(t.ws.length / LEN) : Math.ceil(t.ws.length / LEN));
  const lesWs = (t, i) => t.ws.slice(i * LEN, i === nLes(t) - 1 ? undefined : (i + 1) * LEN);

  /* ---------- Lưu trữ ---------- */
  const clean = o => { o = o && typeof o === 'object' ? o : {}; const r = { done: {}, srs: {} }; Object.keys(o.done || {}).forEach(k => { if (Array.isArray(o.done[k])) r.done[k] = o.done[k].filter(Number.isInteger); }); Object.keys(o.srs || {}).forEach(w => { const v = o.srs[w]; if (Array.isArray(v) && Number.isInteger(v[0]) && Number.isInteger(v[1])) r.srs[w] = [Math.max(0, Math.min(GAP.length - 1, v[0])), v[1]]; }); return r; };
  let L; try { L = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { L = clean(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { } };
  const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
  const isDone = (t, i) => (L.done[t.id] || []).includes(i), doneOf = t => (L.done[t.id] || []).filter(i => i < nLes(t)).length;
  const due = () => Object.keys(L.srs).filter(w => BY.has(w) && L.srs[w][1] <= today()).sort((a, b) => L.srs[a][1] - L.srs[b][1]).map(w => BY.get(w));
  const known = si => wordsOf(si).filter(x => L.srs[x.w]).length;
  const grade = (w, ok) => { const s = L.srs[w], t = today(); if (!s) L.srs[w] = [0, t + 1]; else if (ok) { if (s[1] <= t) { s[0] = Math.min(GAP.length - 1, s[0] + 1); s[1] = t + GAP[s[0]]; } } else { s[0] = 0; s[1] = t + 1; } };

  /* Hai từ trùng hoặc gần nghĩa không được cùng làm đáp án của một câu */
  const mean = x => x.vi.replace(/\(.*?\)/g, '').toLowerCase().split(/[\/,;]/).map(t => t.trim()).filter(Boolean);
  const stem = w => w.toLowerCase().replace(/[^a-z]/g, '').slice(0, 5);
  const clash = (a, b) => a.w.toLowerCase() === b.w.toLowerCase() || a.p === b.p || stem(a.w) === stem(b.w) || mean(a).some(x => mean(b).some(y => (' ' + x + ' ').includes(' ' + y + ' ') || (' ' + y + ' ').includes(' ' + x + ' ')));
  const pick = (list, n, start) => { const o = start ? [start] : []; for (const x of list) { if (o.length >= n) break; if (!o.some(y => clash(x, y))) o.push(x); } return o; };

  /* ---------- Màn chủ đề của một chặng ---------- */
  let V = null, openT = '';
  const head = (t, act, extra) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="${act}" aria-label="Quay lại">✕</button><b style="flex:1">${t}</b>${extra || ''}</div>`;
  function themes(si) {
    V = null; IE.stop(); const ts = of(si), a = ts.reduce((n, t) => n + doneOf(t), 0), b = ts.reduce((n, t) => n + nLes(t), 0);
    H.showOv(head('📚 Từ vựng Stage ' + si, 'ie_close') + `<div class="ov-body"><div class="goal-track"><div class="goal-fill" style="width:${a / b * 100}%"></div></div><p class="small muted">${a}/${b} bài • đã học ${known(si)}/${wordsOf(si).length} từ • mỗi bài khoảng 12 từ. Phần này học thêm tùy thích, không ảnh hưởng điều kiện mở chặng.</p>
      ${ts.map((t, k) => { const n = nLes(t), d = doneOf(t); return `<details class="card iw-th" ${openT === t.id ? 'open' : ''}><summary><span class="ie-ico">${t.ico}</span><span style="flex:1"><b>${esc(t.t)}</b><br><small class="muted">${t.ws.length} từ • ${d}/${n} bài</small></span><span>${d === n ? '✅' : '▾'}</span></summary>
        <div class="iw-ls">${Array.from({ length: n }, (_, i) => `<button class="btn ${isDone(t, i) ? 'btn-secondary' : 'btn-outline'} btn-sm" data-act="iwOpen" data-t="${TH.indexOf(t)}" data-i="${i}">${isDone(t, i) ? '✅' : '▶'} Bài ${i + 1}</button>`).join('')}</div></details>`; }).join('')}<p class="small muted">Danh sách từ A1–B2: The CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies. Phiên âm: ipa-dict (MIT). Từ C1, nghĩa và câu ví dụ do app tự soạn. Cách chia chặng chỉ để tham khảo.</p></div>`);
  }

  /* ---------- Học thẻ từ ---------- */
  function lesson(t, i) { openT = t.id; V = { t, i, ws: lesWs(t, i), n: 0 }; cardDraw(); }
  function cardDraw() {
    const x = V.ws[V.n], last = V.n === V.ws.length - 1;
    H.showOv(head(V.t.ico + ' ' + esc(V.t.t) + ' • Bài ' + (V.i + 1), 'iwBack', `<span class="muted small">${V.n + 1}/${V.ws.length}</span>`) + `<div class="ov-body center"><div class="card iw-card"><h2>${esc(x.w)}</h2><div class="muted">/${esc(x.p)}/</div>
        <div class="gm-ask"><button class="spk" data-act="ie_say" data-t="${esc(x.w)}" aria-label="Nghe">🔊</button><button class="btn btn-out" data-act="ie_say" data-t="${esc(x.w)}" data-r="0.7">🐢 Chậm</button></div>
        <p class="iw-vi">${esc(x.vi)}</p>${x.ex ? `<p class="small muted">${esc(x.ex)}</p>` : ''}${star(x)}</div></div>
      <div class="ov-foot"><div class="two"><button class="btn btn-out" data-act="iwStep" data-d="-1" ${V.n ? '' : 'disabled'}>← Trước</button><button class="btn btn-primary" data-act="${last ? 'iwQuiz' : 'iwStep'}" data-d="1">${last ? '▶ LUYỆN TẬP' : 'Tiếp →'}</button></div>${last ? '' : '<button class="btn btn-out btn-full btn-sm" style="margin-top:8px" data-act="iwQuiz">Bỏ qua, luyện tập luôn</button>'}</div>`);
    IE.say(x.w); const nx = V.ws[V.n + 1]; if (nx) IE.preSay(nx.w);
  }
  const star = x => `<button class="btn btn-out btn-sm" data-act="ie_save" data-w="${esc(x.w)}" data-p="${esc(x.p)}" data-vi="${esc(x.vi)}" data-ex="${esc(x.ex || '')}">${IE.saved(x.w) ? '⭐ Đã lưu' : '☆ Lưu từ'}</button>`;

  /* ---------- Luyện tập / ôn tập: nghĩa, chọn từ, nghe, gõ từ. Câu sai được hỏi lại ở cuối ---------- */
  const TY = ['vi', 'en', 'ear', 'type'];
  const quiz = (ws, o) => { V = Object.assign({ q: shuffle(ws).map((w, i) => ({ w, ty: TY[i % 4] })), at: 0, ok: 0, total: ws.length, bad: new Set() }, o); ask(); };
  const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z']+/g, ' ').trim();
  function ask() {
    const q = V.q[V.at]; if (!q) return end();
    const x = q.w; V.lock = false; let ty = q.ty; if (ty === 'type' && !/^[a-z]{3,9}$/.test(x.w)) ty = 'en';
    const say = ty === 'vi' || ty === 'ear'; V.ty = ty;
    if (ty !== 'type') { const pool = (V.pool || []).concat(shuffle(wordsOf(x.si))); V.o = shuffle(pick(shuffle(pool.slice(0, 60)).concat(pool), 4, x)); }
    H.showOv(head(V.title, 'iwBack', `<div class="progress" style="max-width:110px"><i style="width:${V.at / V.q.length * 100}%"></i></div><span class="muted small">${V.at + 1}/${V.q.length}</span>`) + `<div class="ov-body ie-qb"><small class="muted">${{ vi: 'Từ này nghĩa là gì?', en: 'Chọn từ đúng nghĩa', ear: 'Nghe rồi chọn từ đúng', type: 'Gõ từ tiếng Anh' }[ty]}</small>
      <h3 class="iw-q">${ty === 'vi' ? `${esc(x.w)} <small class="muted">/${esc(x.p)}/</small>` : ty === 'ear' ? '' : esc(x.vi)}</h3>${say ? `<button class="btn btn-outline btn-sm" data-act="ie_say" data-t="${esc(x.w)}">🔊 Nghe</button>` : ''}
      ${ty === 'type' ? `<p class="muted small">Gợi ý: ${esc(x.w[0])}${' _'.repeat(x.w.length - 1)} (${x.w.length} chữ cái)</p><input id="iwIn" class="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ vào đây…"><button class="btn btn-primary btn-full" data-act="iwType">KIỂM TRA</button>`
      : `<div class="iw-o">${V.o.map((o, i) => `<button class="opt" data-act="iwPick" data-i="${i}">${esc(ty === 'vi' ? o.vi : o.w)}</button>`).join('')}</div>`}<div id="iwFb"></div></div>`);
    if (say) IE.say(x.w); const nx = V.q[V.at + 1]; if (nx) IE.preSay(nx.w.w);
  }
  function mark(ok, yours) {
    V.lock = true; const q = V.q[V.at], x = q.w, again = q.again;
    if (ok) { if (!again) V.ok++; } else { if (!V.bad.has(x.w)) { V.bad.add(x.w); IE.addMis(x.si, 'Từ vựng', V.ty === 'vi' ? x.w : x.vi, yours, V.ty === 'vi' ? x.vi : x.w); } if (!again) V.q.push({ w: x, ty: 'vi', again: 1 }); }
    if (!again) { grade(x.w, ok); save(); }
    H.sfx(ok ? 'ok' : 'err'); if (V.ty === 'en' || V.ty === 'type') IE.say(x.w);
    $('#iwFb').innerHTML = `<div class="iw-fb ${ok ? 'okc' : 'badc'}">${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'}</div><div class="card"><b>${esc(x.w)}</b> <span class="muted small">/${esc(x.p)}/</span><div>${esc(x.vi)}</div>${x.ex ? `<div class="small muted">${esc(x.ex)}</div>` : ''}${star(x)}</div><button class="btn btn-primary btn-full" data-act="iwNext">TIẾP TỤC</button>`;
    const n = $('[data-act=iwNext]'); n.scrollIntoView({ block: 'nearest' });
  }
  function end() {
    const v = V, pct = Math.round(v.ok / v.total * 100); let xp;
    if (v.t) { const had = isDone(v.t, v.i); if (!had) (L.done[v.t.id] = L.done[v.t.id] || []).push(v.i); xp = IE.winDay('x' + v.t.id + ':' + v.i, had ? 4 : 12); }
    else xp = IE.winDay('srs', 10);
    save(); H.sfx('win'); const left = due().length, nx = v.t && v.i + 1 < nLes(v.t);
    H.showOv(head(v.title, 'iwBack') + `<div class="ov-body center"><div style="font-size:56px">🎉</div><h2>${v.ok}/${v.total} đúng ngay lần đầu (${pct}%)</h2>${xp ? `<p class="okc"><b>+${xp} XP</b></p>` : ''}
      <p class="muted">${v.t ? 'Từ trong bài đã vào lịch ôn: app sẽ nhắc lại sau 1, 3, 7, 14, 30 ngày…' : left ? `Còn ${left} từ đến hạn hôm nay.` : 'Bạn đã ôn hết từ đến hạn hôm nay.'}</p>${v.bad.size ? `<h3 class="h3 gm-left">Cần xem lại (${v.bad.size})</h3><div class="gm-left">${[...v.bad].map(w => IE.wordRow(BY.get(w))).join('')}</div>` : ''}</div>
      <div class="ov-foot">${nx ? `<button class="btn btn-primary btn-full" data-act="iwOpen" data-t="${TH.indexOf(v.t)}" data-i="${v.i + 1}">BÀI TIẾP THEO</button>` : !v.t && left ? '<button class="btn btn-primary btn-full" data-act="iwRev">ÔN TIẾP</button>' : ''}<button class="btn ${nx || (!v.t && left) ? 'btn-out' : 'btn-primary'} btn-full" style="margin-top:8px" data-act="iwBack">XONG</button></div>`);
    V = { t: v.t, fin: 1 };
  }
  const answer = el => { if (!V || V.lock || !V.o) return; const o = V.o[+el.dataset.i], x = V.q[V.at].w, ok = o === x; document.querySelectorAll('[data-act=iwPick]').forEach((b, i) => { b.disabled = true; if (V.o[i] === x) b.classList.add('ok'); else if (b === el) b.classList.add('bad'); }); mark(ok, V.ty === 'vi' ? o.vi : o.w); };
  const typed = () => { const i = $('#iwIn'); if (!V || V.lock || !i) return; const s = norm(i.value); if (!s) return H.toast('Hãy gõ từ trước nhé'); i.disabled = true; $('[data-act=iwType]').remove(); mark(s === norm(V.q[V.at].w.w), i.value.trim()); };
  const review = () => { const ws = due().slice(0, 20); if (!ws.length) return H.toast('Hôm nay chưa có từ nào đến hạn ôn'); quiz(ws, { title: '🔁 Ôn tập hôm nay' }); };
  const leave = () => { const t = V && V.t; V = null; IE.stop(); H.closeModal(); if (t) themes(t.si); else H.A.ie_close(); };
  Object.assign(H.A, {
    iwThemes: el => { const si = +el.dataset.i; if (!IE.unlocked(si)) return H.toast('🔒 Hoàn thành chặng trước để mở Stage ' + si); themes(si); },
    iwOpen: el => { const t = TH[+el.dataset.t]; if (IE.unlocked(t.si)) lesson(t, +el.dataset.i); },
    iwStep: el => { if (!V || !V.ws) return; V.n = Math.max(0, Math.min(V.ws.length - 1, V.n + +el.dataset.d)); cardDraw(); },
    iwQuiz: () => { if (V && V.ws) quiz(V.ws, { t: V.t, i: V.i, pool: V.t.ws, title: V.t.ico + ' Luyện tập' }); },
    iwPick: answer, iwType: typed, iwNext: () => { if (V && V.lock) { V.at++; ask(); } }, iwRev: review, iwOut: leave,
    iwBack: () => { if (V && V.q && !V.fin && V.at) return H.modal('<h3>Thoát bài luyện?</h3><p class="muted">Các từ đã trả lời vẫn được lưu lịch ôn, nhưng bài chưa tính hoàn thành.</p><button class="btn btn-primary btn-full" data-act="closeModal">LÀM TIẾP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="iwOut">THOÁT</button>'); leave(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'iwIn') typed(); });

  /* ---------- Phần gắn vào các tab IELTS ---------- */
  const revBtn = () => { const n = due().length; return n ? `<button class="btn btn-primary btn-full" style="margin-bottom:12px" data-act="iwRev">🔁 ÔN TẬP HÔM NAY (${n} TỪ)</button>` : ''; };
  const stageBtn = si => { const ts = of(si); return `<button class="ie-act" data-act="iwThemes" data-i="${si}"><span class="ie-ico">📚</span><span style="flex:1;text-align:left"><b>Từ vựng theo chủ đề</b><br><small>${ts.length} chủ đề • ${wordsOf(si).length} từ • ${ts.reduce((n, t) => n + doneOf(t), 0)}/${ts.reduce((n, t) => n + nLes(t), 0)} bài</small></span><span>▶</span></button>`; };
  let tab = 0, sel = '', qs = '', shown = PAGE;
  const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const list = () => { const k = plain(qs.trim()); if (!k) return sel ? TH.find(t => t.id === sel).ws : wordsOf(tab); const r = x => { const w = plain(x.w), v = plain(x.vi); return w === k ? 0 : w.startsWith(k) ? 1 : w.includes(k) ? 2 : (' ' + v.replace(/[,()]/g, ' ') + ' ').includes(' ' + k + ' ') ? 3 : v.includes(k) ? 4 : 9; }; return [].concat(...TH.map(t => t.ws)).map(x => [r(x), x]).filter(y => y[0] < 9).sort((a, b) => a[0] - b[0]).map(y => y[1]); };
  const rows = () => { const l = list(); return `<p class="small muted">${qs.trim() ? `Tìm trong cả 5 chặng: ${l.length} từ` : l.length + ' từ'}</p>${l.slice(0, shown).map(IE.wordRow).join('')}${l.length > shown ? `<button class="btn btn-outline btn-full" data-act="iwMore">Xem thêm (còn ${l.length - shown} từ)</button>` : ''}${l.length ? '' : '<div class="card muted">Không tìm thấy từ nào.</div>'}`; };
  H.ieLexTab = si => { if (si !== tab) { tab = si; sel = ''; shown = PAGE; } return `${revBtn()}<input id="iwSearch" class="search" placeholder="Tìm từ tiếng Anh hoặc nghĩa…" autocomplete="off" value="${esc(qs)}"><select id="iwSel" class="search" aria-label="Chủ đề"><option value="">Tất cả chủ đề của Stage ${si}</option>${of(si).map(t => `<option value="${esc(t.id)}" ${sel === t.id ? 'selected' : ''}>${t.ico} ${esc(t.t)} (${t.ws.length})</option>`).join('')}</select><div id="iwRows">${rows()}</div>`; };
  const redraw = () => { const b = $('#iwRows'); if (b) b.innerHTML = rows(); };
  H.A.iwMore = () => { shown += PAGE; redraw(); };
  document.addEventListener('input', e => { if (e.target.id === 'iwSearch') { qs = e.target.value; shown = PAGE; redraw(); } });
  document.addEventListener('change', e => { if (e.target.id === 'iwSel') { sel = e.target.value; qs = ''; shown = PAGE; $('#iwSearch').value = ''; redraw(); } });
  H.ieLex = { rev: revBtn, stage: stageBtn, pack: () => L, load: o => { L = clean(o); save(); }, reset: () => { L = clean(); try { localStorage.removeItem(KEY); } catch (e) { } }, themes: TH, wordsOf, sents: SENT, pick, clash, due, state: () => L, V: () => V, today };
  if ($('#ieMain') && $('#ielts').dataset.built) H.ieDraw();
})();
