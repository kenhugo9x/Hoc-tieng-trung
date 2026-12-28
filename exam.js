/* ===== THI THỬ (HSK + IELTS): đồng hồ, chấm điểm, xem lại câu sai. Đề nằm trong exam-hsk.js và exam-ielts.js =====
 * Bài đang làm lưu ở localStorage 'exam_run' (tắt app mở lại làm tiếp, giờ vẫn chạy). Bài làm gần nhất: 'exam_last'. Điểm cao nhất: S.exam.best (có trong sao lưu).
 * Điểm chỉ là ƯỚC LƯỢNG: HSK quy theo tỉ lệ câu đúng; IELTS đổi band theo bảng trung bình được công bố, mỗi đề thật lệch vài câu. */
(function () {
  'use strict';
  const { $, esc, S } = H, RK = 'exam_run', LK = 'exam_last';
  const XP1 = { full: 30, L: 30, R: 30, W: 20, S: 12 }, XP2 = 5;   // lần đầu / làm lại (1 lần mỗi ngày)
  const load = k => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const put = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); } catch (e) { } };
  const rec = () => { const r = S.exam = S.exam || {}; r.best = r.best || {}; r.day = r.day || {}; return r; };
  const day = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const exOf = id => EXAMS.find(e => e.id === id), unOf = (e, u) => e.units.find(x => x.id === u);
  const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  let R = load(RK), pg = 0, tick = null, lastE = null, view = '';
  if (R && !(exOf(R.e) && unOf(exOf(R.e), R.u))) { R = null; put(RK, null); }
  const save = () => put(RK, R);
  const cur = () => { const e = exOf(R.e), u = unOf(e, R.u); return { e, u, s: u.secs[R.si] }; };

  /* ---------- Chấm điểm ---------- */
  // [số câu đúng tối thiểu, band]
  const BL = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [11, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]];
  const BR = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]];
  const band = (k, n) => (k === 'R' ? BR : BL).find(x => n >= x[0])[1], bandT = b => b ? b.toFixed(1) : 'dưới 2.5';
  const norm = t => String(t == null ? '' : t).trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[£$]/g, '').replace(/\b(p\.?m\.?|a\.?m\.?)$/, '').replace(/[.,;!?]+$/, '').replace(/\s+/g, ' ').trim();
  const right = (q, v) => v != null && (Array.isArray(q.a) ? q.a.some(a => norm(a) === norm(v)) : +v === q.a);
  /* Trải phẳng câu hỏi của một môn: đánh số liên tục */
  const flat = u => { let n = 0; return u.secs.map(s => (s.parts || []).map(p => p.qs.map(q => ({ q, p, n: ++n })))); };
  const score = (e, u, ans) => {
    const F = flat(u), sec = u.secs.map((s, i) => { const L = F[i].flat(), ok = L.filter(x => right(x.q, ans[x.n])).length; return { name: s.name, ok, n: L.length, max: s.max, pt: s.max ? Math.round(ok / L.length * s.max) : 0 }; });
    const ok = sec.reduce((a, x) => a + x.ok, 0), n = sec.reduce((a, x) => a + x.n, 0);
    return e.kind === 'hsk' ? { sec, ok, n, v: sec.reduce((a, x) => a + x.pt, 0) } : { sec, ok, n, v: band(u.band, ok) };
  };
  H.EXAM = { score, band, right, flat, norm };

  /* ---------- Âm thanh bài nghe: mỗi phần chỉ phát 1 lần khi thi, nghe lại thoải mái khi xem đáp án ---------- */
  const au = new Audio(); let auK = '', auFree = false, urls = {}, tok = 0;
  const auStop = () => { tok++; au.pause(); auK = ''; };
  const hush = () => { if (H._ie) H._ie.stop(); try { speechSynthesis.cancel(); } catch (e) { } };
  const fetchAu = k => urls[k] ? Promise.resolve(urls[k]) : fetch('audio/ex/' + k + '.mp3').then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => urls[k] = URL.createObjectURL(b));
  const auBtn = k => { const p = R && R.pos[k]; return p === -1 ? '✅ Đã phát xong' : auK === k ? '🔊 Đang phát…' : p ? '▶ PHÁT TIẾP' : '▶ PHÁT BÀI NGHE (1 lần)'; };
  const auUi = () => { if (auFree) return; document.querySelectorAll('[data-ex-au]').forEach(b => { const k = b.dataset.exAu; b.textContent = auBtn(k); b.disabled = !!R && (R.pos[k] === -1 || auK === k); }); };
  const auPlay = (k, free) => {
    if (!free && (R.pos[k] === -1 || auK === k)) return; if (!free && auK) return H.toast('Phần khác đang phát, hãy nghe hết đã.');
    hush(); const t = ++tok; auK = k; auFree = !!free; auUi();
    fetchAu(k).then(u => { if (t !== tok) return; au.src = u; if (!free && R.pos[k] > 0) au.currentTime = R.pos[k]; return au.play(); })
      .catch(() => { if (t !== tok) return; auK = ''; auUi(); H.toast('⚠️ Chưa phát được bài nghe. Kiểm tra mạng rồi bấm lại, chưa tính là đã nghe.'); });
  };
  au.ontimeupdate = () => {
    if (!auK || auFree || !R) return; const b = $('#exBar'); if (b && b.dataset.k === auK && au.duration) b.style.width = au.currentTime / au.duration * 100 + '%';
    if (au.currentTime - (R.pos[auK] || 0) > 2) { R.pos[auK] = au.currentTime; save(); }
  };
  au.onended = () => { const k = auK; auK = ''; if (!auFree && R && k) { R.pos[k] = -1; save(); auUi(); } if (auFree) document.querySelectorAll('[data-act=exReplay]').forEach(b => b.textContent = '🔊 Nghe lại'); };
  au.onpause = () => { if (auK && !au.ended && !auFree) { auK = ''; auUi(); } };

  /* ---------- Hiển thị ---------- */
  const zh = (t, vi) => { const [a, b, c] = t.split('|'); return b ? `<span class="font-zh ex-zh">${esc(a)}</span><small class="muted ex-py">${esc(b)}</small>${vi && c ? `<small class="ex-vi">${esc(c)}</small>` : ''}` : esc(t); };
  const AB = 'ABCDEFGHIJ';
  const head = (t, r) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="exClose" aria-label="Đóng">✕</button><b style="flex:1">${t}</b>${r || ''}</div>`;
  const optsBox = (p, vi) => p.type !== 'match' ? '' : `<div class="card ex-opts ${p.big ? 'big' : ''}">${p.opts.map((o, i) => `<div><b>${AB[i]}</b> <span>${zh(o, vi)}</span></div>`).join('')}</div>`;
  const ask = (x) => {
    const { q, p, n } = x, v = R.ans[n], on = i => v === i ? 'sel' : '', bt = (i, t, c = '') => `<button class="opt ${c} ${on(i)}" data-act="exPick" data-n="${n}" data-v="${i}">${t}</button>`;
    const body = p.type === 'gap' ? `<input class="search ex-in" data-ex-in="${n}" value="${esc(v || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Đáp án câu ${n}">`
      : p.type === 'tf' ? `<div class="ex-row">${bt(1, '✓ Đúng')}${bt(0, '✗ Sai')}</div>`
      : p.type === 'match' ? `<div class="ex-row ex-let">${p.opts.map((o, i) => bt(i, AB[i])).join('')}</div>`
      : p.type === 'pic' ? `<div class="ex-row ex-pic">${q.o.map((o, i) => bt(i, `<small>${AB[i]}</small>${o}`)).join('')}</div>`
      : p.row ? `<div class="ie-tf">${q.o.map((o, i) => bt(i, o)).join('')}</div>` : `<div style="display:grid;gap:7px">${q.o.map((o, i) => bt(i, `${AB[i]}. ${zh(o)}`)).join('')}</div>`;
    return `<div class="ie-q" id="exQ${n}"><div><b>${n}.</b> ${q.pic ? `<span class="ex-big">${q.pic}</span>` : ''}${q.z ? zh(q.z) : q.q ? esc(q.q) : ''}</div>${body}</div>`;
  };
  const pages = (s, i, u) => { const F = flat(u)[i], o = []; s.parts.forEach((p, j) => { const k = p.h.split(' (')[0], l = o[o.length - 1]; if (l && l.k === k) l.ps.push([p, F[j]]); else o.push({ k, ps: [[p, F[j]]] }); }); return o; };
  const left = () => Math.max(0, Math.ceil((R.end - Date.now()) / 1000));
  const clock = () => { clearInterval(tick); tick = null; if (!R || !R.end) return; tick = setInterval(() => { if (!R || view !== 'run') return clearInterval(tick); const t = left(), c = $('#exClock'); if (c) { c.textContent = '⏱ ' + mmss(t); c.classList.toggle('low', t < 300); } if (t === 300) H.toast('⏰ Còn 5 phút'); if (!t) { H.toast('⏰ Hết giờ, app tự nộp bài.'); submit(); } }, 1000); };

  function run() {
    view = 'run'; const { e, u, s } = cur(), ck = R.end ? `<span class="pill" id="exClock">⏱ ${mmss(left())}</span>` : '';
    if (s.tasks) {
      H.showOv(head('✍️ ' + s.name, ck) + `<div class="ov-body">${s.tasks.map(t => `<div class="card"><h3>${esc(t.title)}</h3><p class="small">${esc(t.prompt)}</p>${t.table ? tb(t.table) : ''}<textarea class="search ex-in" rows="10" data-ex-in="${t.id}" spellcheck="false" placeholder="Viết bài ở đây…" style="width:100%;box-sizing:border-box">${esc(R.ans[t.id] || '')}</textarea><p class="small muted"><b id="exN_${t.id}">${words(R.ans[t.id])}</b>/${t.min} từ</p></div>`).join('')}
        <button class="btn btn-primary btn-full" data-act="exSubmit">NỘP BÀI</button></div>`); return clock();
    }
    if (s.speak) return speakV(s);
    const P = pages(s, R.si, u), p = P[pg = Math.min(pg, P.length - 1)], text = p.ps[0][0].text, a = p.ps[0][0].audio, all = flat(u)[R.si].flat(), done = all.filter(x => R.ans[x.n] != null && R.ans[x.n] !== '').length;
    H.showOv(head(esc(s.name) + ` <small class="muted" id="exDone">${done}/${all.length}</small>`, ck) + `<div class="ov-body" id="exBody"><div class="ex-tabs">${P.map((x, i) => `<button class="btn btn-sm ${i === pg ? 'btn-primary' : 'btn-out'}" data-act="exPg" data-i="${i}">${esc(x.k)}</button>`).join('')}</div>
      ${a ? `<div class="card"><button class="btn btn-secondary btn-full" data-act="exAu" data-ex-au="${a}">${auBtn(a)}</button><div class="goal-track" style="margin-top:8px"><div class="goal-fill" id="exBar" data-k="${a}" style="width:${R.pos[a] === -1 ? 100 : 0}%"></div></div><p class="small muted" style="margin:6px 0 0">Đọc trước câu hỏi rồi mới bấm phát. Giống thi thật, không tua lại được.</p></div>` : ''}
      ${text ? `<div class="ex-text" id="exText">${passage(text)}</div><button class="btn btn-out btn-sm" data-act="exWide">⤢ Phóng to / thu gọn bài đọc</button>` : ''}
      ${p.ps.map(([q, F]) => `<h3 class="h3">${esc(q.h)}</h3><p class="small muted">${esc(q.d)}</p>${q.title && q.type === 'gap' ? `<p><b>${esc(q.title)}</b></p>` : ''}${optsBox(q)}${F.map(ask).join('')}`).join('')}
      ${pg < P.length - 1 ? `<button class="btn btn-primary btn-full" data-act="exPg" data-i="${pg + 1}">TIẾP: ${esc(P[pg + 1].k)}</button>` : `<button class="btn btn-primary btn-full" data-act="exSubmit">${R.si < u.secs.length - 1 ? 'XONG ' + esc(s.name.toUpperCase()) + ' → ' + esc(u.secs[R.si + 1].name.toUpperCase()) : 'NỘP BÀI'}</button>`}</div>`);
    auUi(); clock();
  }
  const passage = t => { const L = t.split('\n\n'); return `<h3>${esc(L[0])}</h3>` + L.slice(1).map(x => { const m = x.match(/^([A-H])\n([^]*)$/); return m ? `<p><b>${m[1]}</b> ${esc(m[2])}</p>` : `<p>${esc(x)}</p>`; }).join(''); };
  const tb = t => `<div style="overflow-x:auto"><table class="ex-tb">${t.map((r, i) => '<tr>' + r.map(c => i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`).join('') + '</tr>').join('')}</table></div>`;
  const words = t => (String(t || '').match(/[A-Za-z0-9’'-]+/g) || []).length;

  function start(eid, uid) { auStop(); const e = exOf(eid), u = unOf(e, uid); R = { e: eid, u: uid, si: 0, ans: {}, pos: {}, end: u.secs[0].speak ? 0 : Date.now() + u.secs[0].min * 60000 }; pg = 0; save(); run(); }
  function submit() {
    auStop(); const { e, u } = cur();
    if (R.si < u.secs.length - 1) { R.si++; pg = 0; R.end = Date.now() + u.secs[R.si].min * 60000; save(); return run(); }
    clearInterval(tick); const key = e.id + ':' + u.id, r = rec(), L = load(LK) || {}, s = u.secs[0]; let v, enough;
    if (s.tasks) {
      const g = s.tasks.map(t => H.IELTS.grade(R.ans[t.id] || '', t)); enough = g.every((x, i) => x.n >= s.tasks[i].min * .6);
      v = enough ? Math.round((g[0].ov + g[1].ov * 2) / 3 * 2) / 2 : 0;
    } else { const x = score(e, u, R.ans); v = x.v; enough = Object.values(R.ans).filter(a => a !== '' && a != null).length >= x.n / 2; }
    L[key] = { ans: R.ans, d: day() }; put(LK, L);
    const o = r.best[key], xp = finish(key, u.id, enough); if (!o || v >= o.v) r.best[key] = { v, d: day() };
    H.save(); R = null; save(); lastE = e.id; result(e, u, xp, enough);
  }
  const finish = (key, uid, enough) => { if (!enough) return 0; const r = rec(), first = !r.day[key]; if (r.day[key] === day()) return 0; r.day[key] = day(); const n = first ? XP1[uid] : XP2; H.addXp(n); H.save(); return n; };

  /* ---------- Kết quả + xem lại ---------- */
  function result(e, u, xp, enough = true) {
    view = 'res'; const L = (load(LK) || {})[e.id + ':' + u.id]; if (!L) return menu(e.lang); const s = u.secs[0], x$ = xp ? ` <span class="okpill">+${xp} XP</span>` : '';
    const back = `<div class="two"><button class="btn btn-outline" data-act="exMenu" data-l="${e.lang}">← Danh sách đề</button><button class="btn btn-primary" data-act="exStart" data-e="${e.id}" data-u="${u.id}">🔁 Làm lại</button></div>`;
    if (s.tasks) {
      const g = s.tasks.map(t => H.IELTS.grade(L.ans[t.id] || '', t)), ok = g.every((a, i) => a.n >= s.tasks[i].min * .6), ov = Math.round((g[0].ov + g[1].ov * 2) / 3 * 2) / 2;
      H.showOv(head('✍️ Kết quả Writing') + `<div class="ov-body"><div class="card center"><h2>${ok ? 'Khoảng band ' + ov.toFixed(1) : 'Chưa đủ dài để ước lượng'}${x$}</h2><p class="small muted">⚠️ App chỉ đếm từ, từ nối và mẫu câu nên con số này rất thô, không thay giám khảo. Hãy so với bài mẫu bên dưới.</p></div>
        ${s.tasks.map((t, i) => `<div class="card"><h3>${esc(t.title)} <small>${g[i].n}/${t.min} từ</small></h3><ul class="small">${g[i].tips.map(a => `<li>${esc(a)}</li>`).join('') || '<li>Không có góp ý thêm.</li>'}</ul><details><summary><b>Bài của bạn</b></summary><p class="small" style="white-space:pre-line">${esc(L.ans[t.id] || '(trống)')}</p></details><details><summary><b>📄 Bài mẫu (app soạn)</b></summary><p class="small" style="white-space:pre-line">${esc(t.sample.t)}</p><p class="small muted">💡 ${esc(t.sample.n)}</p></details></div>`).join('')}${back}</div>`); return;
    }
    const r = score(e, u, L.ans), F = flat(u), hsk = e.kind === 'hsk', win = r.v >= e.pass;
    H.showOv(head('📊 Kết quả ' + esc(hsk ? e.title : u.name)) + `<div class="ov-body"><div class="card center"><h2>${hsk ? `${r.v}/${e.max} điểm` : 'Band ' + bandT(r.v)}${x$}</h2>${hsk ? `<p><b>${win ? '🎉 ĐẠT' : '💪 Chưa đạt'}</b> (cần ${e.pass})</p>` : `<p>Đúng ${r.ok}/40 câu</p>`}${hsk ? r.sec.map(a => `<p class="small">${esc(a.name)}: ${a.pt}/${a.max} điểm (đúng ${a.ok}/${a.n})</p>`).join('') : ''}
        ${enough ? '' : '<p class="small">Làm chưa tới nửa số câu nên chưa có XP.</p>'}<p class="small muted">${hsk ? 'Điểm ước lượng theo tỉ lệ câu đúng. HSK thật có cách quy đổi riêng.' : 'Band ước lượng theo bảng quy đổi trung bình. Đề thật có thể lệch 1–3 câu.'}</p></div>${back}
      <label class="small" style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="exOnly"> Chỉ hiện câu sai</label><div id="exRev">
      ${u.secs.map((sc, i) => sc.parts.map((p, j) => `<h3 class="h3">${esc(sc.name)} • ${esc(p.h)}</h3>${p.audio ? `<button class="btn btn-out btn-sm" data-act="exReplay" data-k="${p.audio}">🔊 Nghe lại</button>` : ''}${p.script ? `<details class="card"><summary><b>📄 Lời bài nghe</b></summary><p class="small" style="white-space:pre-line">${esc(p.script.replace(/^[ab]: /gm, m => p.script.includes('\nb: ') ? (m[0] === 'a' ? '— ' : '– ') : ''))}</p></details>` : ''}${p.text ? `<details class="card ex-full"><summary><b>📄 Bài đọc</b></summary>${passage(p.text)}</details>` : ''}${optsBox(p, true)}${F[i][j].map(x => rev(x, L.ans[x.n])).join('')}`).join('')).join('')}</div>${back}</div>`);
  }
  const show = (q, p, v) => v == null || v === '' ? '(bỏ trống)' : p.type === 'gap' ? esc(v) : p.type === 'tf' ? (+v ? '✓ Đúng' : '✗ Sai') : p.type === 'match' ? AB[v] : p.type === 'pic' ? AB[v] + ' ' + q.o[v] : (p.row ? '' : AB[v] + '. ') + esc(q.o[v].split('|')[0]);
  const rev = ({ q, p, n }, v) => { const ok = right(q, v); return `<div class="ie-q ex-r ${ok ? 'ok' : 'no'}"><div>${ok ? '✅' : '❌'} <b>${n}.</b> ${q.pic ? `<span class="ex-big">${q.pic}</span>` : ''}${q.say ? '🎧 ' + zh(q.say, true) : q.z ? zh(q.z, true) : esc(q.q || '')}</div>${p.type === 'pic' ? `<div class="small">${q.o.map((o, i) => AB[i] + ' ' + o).join('  ')}</div>` : ''}<div class="small">Bạn chọn: <b>${show(q, p, v)}</b>${ok ? '' : ` • Đáp án: <b style="color:var(--primary)">${p.type === 'gap' ? esc(q.a[0]) : show(q, p, q.a)}</b>`}</div>${q.ex ? `<div class="small muted">💡 ${esc(q.ex)}</div>` : ''}</div>`; };

  /* ---------- Speaking: ghi âm từng câu, chỉ giữ tạm trong bộ nhớ ---------- */
  let M = null, mUrl = {};
  const mStop = () => { const m = M; M = null; if (m) { clearInterval(m.iv); if (m.mr && m.mr.state !== 'inactive') m.mr.stop(); } };
  const mFree = () => { mStop(); Object.values(mUrl).forEach(u => URL.revokeObjectURL(u)); mUrl = {}; };
  function speakV(s) {
    const q1 = (t, vi, k, sec) => `<div class="ie-q"><div>${esc(t)} <button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(t)}" data-r="1">🔊</button></div><details class="small muted"><summary>Xem nghĩa</summary>${esc(vi)}</details><button class="btn btn-secondary btn-sm" data-act="exRec" data-k="${k}" data-s="${sec}">🎙️ TRẢ LỜI (${sec} giây)</button><div id="exA_${k}"></div></div>`;
    H.showOv(head('🗣️ Speaking') + `<div class="ov-body"><p class="small muted">Nghe câu hỏi, bấm 🎙️ rồi trả lời ngay. Bản ghi chỉ giữ tạm, đóng bài là mất. App không chấm được phần nói tiếng Anh.</p>${s.speak.map((p, i) => `<h3 class="h3">${esc(p.h)}</h3>` + (p.cue ? `<div class="card"><h3>${esc(p.cue.t)}</h3><details class="small muted"><summary>Xem nghĩa</summary>${esc(p.cue.vi)}</details><p class="small">You should say:</p><ul class="small">${p.cue.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul><textarea class="search ex-in" rows="3" placeholder="Ghi ý nhanh trong 1 phút chuẩn bị" style="width:100%;box-sizing:border-box"></textarea><button class="btn btn-secondary btn-full" style="margin-top:8px" data-act="exRec" data-k="c${i}" data-s="120" data-p="60">⏱ CHUẨN BỊ 1 PHÚT RỒI NÓI 2 PHÚT</button><div id="exA_c${i}"></div></div>` : p.qs.map((q, j) => q1(q[0], q[1], i + '_' + j, p.sec)).join(''))).join('')}
      <div class="card"><b>Nghe lại và tự kiểm</b><ul class="small"><li><b>Trôi chảy:</b> có ngập ngừng quá 3–4 giây không, có dùng từ nối không?</li><li><b>Từ vựng:</b> có lặp mãi một từ (good, very…) không?</li><li><b>Ngữ pháp:</b> chia thì đúng chưa, có câu dài (because, which, if) không?</li><li><b>Phát âm:</b> có đọc âm cuối (-s, -ed, -t) không?</li></ul></div><button class="btn btn-primary btn-full" data-act="exSpDone">HOÀN THÀNH</button></div>`);
  }
  async function recGo(b) {
    const k = b.dataset.k, sec = +b.dataset.s;
    if (M) { if (M.k === k) { if (M.talk) mStop(); else M.t = 0; } else H.toast('Hãy dừng câu đang ghi trước.'); return; }
    if (!window.MediaRecorder || !navigator.mediaDevices) return H.toast('⚠️ Máy hoặc trình duyệt này không hỗ trợ ghi âm.');
    hush(); const me = M = { k, t: +b.dataset.p || 0, talk: false }; let st;
    try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { M = null; return H.toast('🚫 Chưa có quyền micro. Hãy cho phép micro trong cài đặt trình duyệt.'); }
    const free = () => st.getTracks().forEach(t => t.stop()); if (M !== me || !b.isConnected) { free(); if (M === me) M = null; return; }
    const talk = () => {
      me.talk = true; me.t = sec; const ch = [], mr = me.mr = new MediaRecorder(st); mr.ondataavailable = e => { if (e.data.size) ch.push(e.data); };
      mr.onstop = () => { free(); if (!b.isConnected) return; if (mUrl[k]) URL.revokeObjectURL(mUrl[k]); mUrl[k] = URL.createObjectURL(new Blob(ch, { type: mr.mimeType || 'audio/webm' })); b.textContent = '🎙️ GHI LẠI'; const o = $('#exA_' + k); if (o) o.innerHTML = `<audio controls src="${mUrl[k]}" style="width:100%"></audio>`; };
      mr.start();
    };
    const ui = () => b.textContent = me.talk ? `⏹ DỪNG (${mmss(me.t)})` : `📝 Chuẩn bị ${mmss(me.t)} — bấm để nói luôn`;
    if (!me.t) talk(); ui();
    me.iv = setInterval(() => { if (M !== me) { clearInterval(me.iv); if (!me.talk) free(); return; } if (!b.isConnected) { if (!me.talk) free(); return mStop(); } me.t--; if (me.t <= 0) { if (me.talk) return mStop(); talk(); } ui(); }, 1000);
  }

  /* ---------- Danh sách đề ---------- */
  function menu(lang) {
    view = 'menu'; auStop(); mFree(); clearInterval(tick); lastE = lang; const B = rec().best, L = load(LK) || {};
    const go = R && exOf(R.e).lang === lang ? `<div class="card" style="border-color:var(--primary)"><b>Bài đang làm dở</b><p class="small">${esc(exOf(R.e).title)} • ${esc(cur().u.name)}${R.end ? ' • ' + (left() ? 'còn ' + mmss(left()) : 'đã hết giờ') : ''}</p><div class="two"><button class="btn btn-primary" data-act="exResume">▶ Làm tiếp</button><button class="btn btn-out" data-act="exDrop">Bỏ bài này</button></div></div>` : '';
    H.showOv(head(lang === 'zh' ? '📝 Thi thử HSK' : '📝 Thi thử IELTS') + `<div class="ov-body">${go}${EXAMS.filter(e => e.lang === lang).map(e => {
      const b = k => B[e.id + ':' + k], lr = b('L') && b('R');
      return `<div class="card"><h3>${esc(e.title)}</h3><p class="small muted">${esc(e.sub)}</p>${e.units.map(u => { const x = b(u.id), s = u.secs, tm = s.reduce((a, c) => a + c.min, 0); return `<div class="ex-u"><button class="ie-act ${x ? 'done' : ''}" data-act="exStart" data-e="${e.id}" data-u="${u.id}"><span class="ie-ico">${u.ico}</span><span style="flex:1;text-align:left"><b>${esc(u.name)}</b><br><small>${tm} phút${x ? ' • cao nhất ' + (e.kind === 'hsk' ? x.v + '/' + e.max : u.id === 'S' ? 'đã luyện' : u.id === 'W' ? (x.v ? 'khoảng ' + x.v.toFixed(1) : 'chưa đủ dài') : 'band ' + bandT(x.v)) : ''}</small></span><span>▶</span></button>${L[e.id + ':' + u.id] ? `<button class="btn btn-out btn-sm" data-act="exLast" data-e="${e.id}" data-u="${u.id}">Xem lại bài trước</button>` : ''}</div>`; }).join('')}
        ${lr ? `<p class="small">Trung bình Listening + Reading: <b>${((b('L').v + b('R').v) / 2).toFixed(2)}</b> <span class="muted">(chưa phải Overall vì app không chấm được Writing và Speaking)</span></p>` : ''}</div>`;
    }).join('')}
      <div class="card"><p class="small" style="margin:0">Đề do app tự soạn theo khung đề thật, không phải đề đã thi. Điểm là ước lượng để tự theo dõi.${lang === 'zh' ? ' Khung HSK 3.0 (thi từ 13/12/2026) lấy theo các trang luyện thi, chưa đối chiếu với đề mẫu gốc.' : ''}</p><p class="small">Đề mẫu miễn phí của đơn vị tổ chức thi: ${lang === 'zh' ? '<a href="https://www.chinesetest.cn" target="_blank" rel="noopener">chinesetest.cn</a>' : '<a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test" target="_blank" rel="noopener">ielts.org</a>'} (cần mạng)</p></div></div>`);
  }
  H.exCard = () => `<div class="card"><h3>📝 Thi thử IELTS</h3><p class="small">Đề Academic đủ 4 kỹ năng, có đồng hồ và ước lượng band.</p><button class="btn btn-primary btn-full" data-act="exMenu" data-l="en">VÀO THI THỬ</button></div>`;

  /* ---------- Nút bấm ---------- */
  const shut = () => { view = ''; clearInterval(tick); auStop(); mFree(); hush(); H.hideOv(); if (H.ieDraw && document.querySelector('.app.ie-on')) H.ieDraw(); };
  const yes = (t, sub, act, ok, d = '') => H.modal(`<h3>${t}</h3><p class="small">${sub}</p><div class="two"><button class="btn btn-out" data-act="closeModal">Quay lại</button><button class="btn btn-primary" data-act="${act}" ${d}>${ok}</button></div>`);
  Object.assign(H.A, {
    exMenu: el => { hush(); menu(el.dataset.l); }, exClose: () => { if (view === 'run' && R && R.end) H.toast('Bài đã lưu. Đồng hồ vẫn chạy, vào Thi thử để làm tiếp.'); if (view === 'run' && R && !R.end) { R = null; save(); } shut(); },
    exStart: el => { const { e, u } = el.dataset; if (R && R.end) return yes('Bỏ bài đang làm dở?', 'Bạn đang có một bài thi chưa nộp. Bắt đầu bài mới sẽ xóa bài đó.', 'exStartGo', 'Bắt đầu mới', `data-e="${e}" data-u="${u}"`); start(e, u); },
    exStartGo: el => { H.closeModal(); start(el.dataset.e, el.dataset.u); },
    exResume: () => { if (R.end && !left()) return submit(); run(); }, exDrop: () => yes('Bỏ bài này?', 'Các câu đã làm sẽ mất.', 'exDropGo', 'Bỏ bài'), exDropGo: () => { H.closeModal(); const l = exOf(R.e).lang; R = null; save(); menu(l); },
    exPg: el => { pg = +el.dataset.i; run(); }, exWide: () => $('#exText').classList.toggle('wide'), exAu: el => auPlay(el.dataset.exAu),
    exPick: el => { const n = el.dataset.n, v = +el.dataset.v; if (!R) return; R.ans[n] = R.ans[n] === v ? null : v; save(); el.parentNode.querySelectorAll('.opt').forEach(b => b.classList.toggle('sel', +b.dataset.v === R.ans[n])); cnt(); },
    exSubmit: () => { const { u, s } = cur(), no = s.parts ? flat(u)[R.si].flat().filter(x => R.ans[x.n] == null || R.ans[x.n] === '').map(x => x.n) : []; yes('Nộp phần này?', no.length ? `Còn ${no.length} câu chưa làm: ${no.slice(0, 12).join(', ')}${no.length > 12 ? '…' : ''}` : 'Nộp rồi thì không quay lại sửa được.', 'exSubmitGo', 'Nộp'); },
    exSubmitGo: () => { H.closeModal(); if (R) submit(); },
    exLast: el => { const e = exOf(el.dataset.e); lastE = e.id; result(e, unOf(e, el.dataset.u)); },
    exReplay: el => { if (auK === el.dataset.k && !au.paused) { auStop(); el.textContent = '🔊 Nghe lại'; return; } document.querySelectorAll('[data-act=exReplay]').forEach(b => b.textContent = '🔊 Nghe lại'); el.textContent = '⏹ Dừng'; auPlay(el.dataset.k, true); },
    exRec: el => recGo(el),
    exSpDone: () => { if (!Object.keys(mUrl).length) return H.toast('Hãy ghi âm ít nhất một câu trước.'); const e = exOf(R.e), key = e.id + ':S', n = Object.keys(mUrl).length, xp = finish(key, 'S', n >= 3); if (n >= 3) { rec().best[key] = { v: 1, d: day() }; H.save(); } R = null; save(); H.toast(n < 3 ? 'Ghi từ 3 câu trở lên mới tính hoàn thành.' : xp ? `🎉 Xong phần Speaking, +${xp} XP` : '🎉 Xong phần Speaking'); menu(e.lang); }
  });
  const cnt = () => { const { u } = cur(), all = flat(u)[R.si].flat(), d = $('#exDone'); if (d) d.textContent = all.filter(x => R.ans[x.n] != null && R.ans[x.n] !== '').length + '/' + all.length; };
  document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.exIn; if (!k || !R) return; R.ans[k] = e.target.value; save(); const w = $('#exN_' + k); if (w) w.textContent = words(e.target.value); else cnt(); });
  document.addEventListener('change', e => { if (e.target.id === 'exOnly') $('#exRev').classList.toggle('only', e.target.checked); });
})();
