/* ===== MODULE IELTS (độc lập với Tiếng Trung, chạy song song) =====
 * - Dữ liệu: ielts-data.js (offline, 5 chặng Stage 0 → Stage 4).
 * - Lưu trữ riêng: ielts_progress, ielts_mistakes, ielts_vocab_saved, ielts_settings; khóa đang học: activeCourse ('zh' | 'ielts').
 * - Không đụng tới state S / hanyu_hybrid_v2 của Tiếng Trung. Không có bài xếp lớp: vào thẳng Stage 0. */
(function () {
  'use strict';
  const { $, esc } = H, D = window.IELTS_DATA.stages;
  const K = { prog: 'ielts_progress', mist: 'ielts_mistakes', voc: 'ielts_vocab_saved', set: 'ielts_settings', course: 'activeCourse' };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  let P = Object.assign({ done: {}, cur: 0, drafts: {}, best: {} }, load(K.prog, {}));
  let MIS = load(K.mist, []), VOC = load(K.voc, []), ST = Object.assign({ accent: 'en-GB', rate: 1, transcript: true }, load(K.set, {}));
  if (!Array.isArray(MIS)) MIS = []; if (!Array.isArray(VOC)) VOC = [];
  const saveP = () => store(K.prog, P), saveM = () => store(K.mist, MIS.slice(0, 200)), saveV = () => store(K.voc, VOC), saveS = () => store(K.set, ST);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().replace(/[^a-z0-9£ ]/g, ' ').replace(/\s+/g, ' ').trim();

  /* ---------- Tiến độ & khóa chặng ---------- */
  const idsOf = si => { const s = D[si], a = []; if (si === 0) a.push('ipa', 'svo'); a.push('v'); (s.grammar || []).forEach(x => a.push(x.id)); s.listening.forEach(x => a.push(x.id)); s.reading.forEach(x => a.push(x.id)); s.writing.forEach(x => a.push(x.id)); s.speaking.forEach(x => a.push(x.id)); if (s.grammar) a.push('t'); return a; };
  const isDone = (si, id) => (P.done[si] || []).indexOf(id) >= 0;
  const doneN = si => idsOf(si).filter(id => isDone(si, id)).length;
  const extraN = si => [].concat(D[si].listening, D[si].reading, D[si].writing, D[si].speaking).filter(x => x.extra).length + (D[si].grammar ? D[si].grammar.length + 1 : 0);
  const needN = si => Math.ceil((idsOf(si).length - extraN(si)) * 0.7); // bài bổ sung (extra) không làm tăng điều kiện mở chặng
  const mark = (si, id) => { if (!P.done[si]) P.done[si] = []; if (P.done[si].indexOf(id) < 0) P.done[si].push(id); saveP(); };
  /* XP dùng chung với phần tiếng Trung (mục tiêu ngày, bảng xếp hạng). Lần đầu hoàn thành được `first`; làm lại được 4 XP, mỗi bài 1 lần mỗi ngày (chỉ bài có chấm điểm). */
  const winDay = (k, n) => {
    const d = new Date().toDateString(); P.xpDay = P.xpDay && P.xpDay.d === d ? P.xpDay : { d, ids: [] };
    if (P.xpDay.ids.indexOf(k) >= 0) n = 0;
    if (n) { P.xpDay.ids.push(k); saveP(); H.addXp(n); }
    return n;
  };
  const win = (si, id, first, again) => { const had = isDone(si, id); mark(si, id); return winDay(si + ':' + id, had ? again : first); };
  const xpTx = n => n ? ` <b class="okc">+${n} XP</b>` : '';
  const unlocked = si => si === 0 || doneN(si - 1) >= needN(si - 1);
  /* Đã bỏ nút "Mở khóa tất cả" (v3.8.2): ai từng bật thì chặng chưa đủ điều kiện khóa lại, bài đã làm vẫn giữ nguyên */
  delete P.unlockAll; while (P.cur > 0 && !unlocked(P.cur)) P.cur--;
  const addMis = (si, skill, q, yours, ans) => { MIS.unshift({ si, skill, q, yours: yours || '(bỏ trống)', ans, t: Date.now() }); saveM(); };

  /* ---------- Giọng đọc (Web Speech) ---------- */
  let spT = null, spV = [];
  const loadV = () => { try { spV = speechSynthesis.getVoices() || []; } catch (e) { } };
  /* Chọn giọng của máy: đúng giọng đã chọn → giọng chuẩn còn lại (Anh/Mỹ) → Úc, New Zealand, Canada, Ireland. Không dùng giọng Ấn Độ và các vùng khác (en-IN, en-NG, en-PH…). */
  const vCode = x => { const m = /^en(?:g)?(?:[-_]([a-z]{2}))?/i.exec(x.lang); return m ? (m[1] || '').toLowerCase() : null; };
  const pickV = want => { for (const c of [want.slice(3), want === 'en-us' ? 'gb' : 'us', 'au', 'nz', 'ca', 'ie']) { const v = spV.find(x => vCode(x) === c); if (v) return v; } return spV.find(x => vCode(x) === ''); };
  if ('speechSynthesis' in window) { loadV(); try { speechSynthesis.addEventListener('voiceschanged', loadV); } catch (e) { } }
  const speak = (text, accent, rate) => {
    if (!('speechSynthesis' in window)) { H.toast('Thiết bị chưa hỗ trợ đọc giọng nói.'); return; }
    try {
      mpStop(); clearTimeout(spT); speechSynthesis.cancel();
      // Chrome Android hay bỏ lệnh speak() gọi ngay sau cancel(): chờ một nhịp ngắn (giống phần Tiếng Trung)
      spT = setTimeout(() => {
        try {
          if (!spV.length) loadV();
          const lang = (accent || ST.accent).replace('_', '-'), want = lang.toLowerCase();
          const v = pickV(want);
          if (!v && spV.length) { H.toast('⚠️ Máy chưa có giọng Anh-Anh hoặc Anh-Mỹ nên app chưa đọc câu này. Hãy cài “English (UK)” trong cài đặt Text-to-speech.'); return; }
          const u = new SpeechSynthesisUtterance(text); u.rate = rate || ST.rate; u.volume = 1; u.lang = lang;
          if (v) { u.voice = v; if (vCode(v) !== want.slice(3)) { u.lang = v.lang; if (!speak.warned) { speak.warned = 1; H.toast('Máy chưa có giọng ' + (want === 'en-gb' ? 'Anh-Anh' : 'Anh-Mỹ') + ', đang dùng giọng ' + v.lang.replace('_', '-')); } } }
          window.__ieUtt = u; speechSynthesis.resume(); speechSynthesis.speak(u);
        } catch (e) { }
      }, 120);
    } catch (e) { H.toast('Không phát được giọng đọc.'); }
  };
  /* MP3 cho bài Listening: audio/en/<mã nội dung>-gb|us.mp3. Bài chưa có MP3 hoặc bị sửa chữ thì tự đọc bằng giọng của máy. */
  const mp = new Audio(), mpOk = new Map(), mpHas = new Set((window.IE_AUDIO || '').split(' '));
  let mpT = 0;
  const mpStop = () => { mpT++; mp.pause(); };
  const mpSrc = (text, accent) => { const c = H._voice.code(text); return mpHas.has(c) ? 'audio/en/' + c + (accent === 'en-US' ? '-us' : '-gb') + '.mp3' : ''; };
  const mpLoad = s => { if (!mpOk.has(s)) mpOk.set(s, fetch(s).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => URL.createObjectURL(b)).catch(() => { mpOk.delete(s); return ''; })); return mpOk.get(s); };
  const playText = (text, accent, rate) => {
    stopSpeak(); const s = mpSrc(text, accent), k = mpT; let used = false;
    if (!s) return speak(text, accent, rate);
    const back = () => { if (k === mpT && !used) { used = true; mp.pause(); H.toast('Chưa tải được MP3, tạm dùng giọng đọc của máy.'); speak(text, accent, rate); } };
    const wait = setTimeout(() => { if (k === mpT) H.toast('⏳ Đang tải bài nghe…'); }, 600), late = setTimeout(back, 8000);
    mpLoad(s).then(u => {
      clearTimeout(wait); clearTimeout(late); if (k !== mpT || used) return; if (!u) return back();
      mp.src = u; mp.playbackRate = mp.defaultPlaybackRate = rate || 1; mp.preservesPitch = mp.webkitPreservesPitch = true; mp.onerror = back;
      const p = mp.play(); if (p) p.catch(e => { if (e.name === 'NotAllowedError') H.toast('Bấm ▶ Phát lần nữa để nghe'); else if (e.name !== 'AbortError') back(); });
    });
  };
  /* Từ vựng, IPA, câu SVO, câu hỏi Speaking: audio/en/w/<mã từ>-gb|us.mp3 (danh sách IE_WORDS). Từ chưa có MP3, mạng chậm quá 2,5 giây hoặc lỗi thì dùng giọng của máy. */
  const wHas = new Set((window.IE_WORDS || '').split(' ')), wGb = new Set((window.IE_WORDS_GB || '').split(' '));   // IE_WORDS_GB: từ chỉ có giọng Anh-Anh, chọn giọng Mỹ thì đọc bằng giọng Mỹ của máy; máy không có giọng Mỹ thì vẫn phát MP3 Anh-Anh
  const wSrc = (t, accent) => { const c = H._voice.code(t); const us = (accent || ST.accent) === 'en-US'; if (wHas.has(c)) return 'audio/en/w/' + c + (us ? '-us' : '-gb') + '.mp3'; return wGb.has(c) && !(us && spV.some(x => vCode(x) === 'us')) ? 'audio/en/w/' + c + '-gb.mp3' : ''; };
  const say = (t, accent, rate) => {
    stopSpeak(); const s = wSrc(t, accent), k = mpT; let used = false;
    if (!s && mpSrc(t, accent || ST.accent)) return playText(t, accent || ST.accent, rate || ST.rate);   // bài mẫu Writing/Speaking
    if (!s) return speak(t, accent, rate);
    const back = () => { if (k === mpT && !used) { used = true; mp.pause(); speak(t, accent, rate); } }, late = setTimeout(back, 2500);
    mpLoad(s).then(u => {
      clearTimeout(late); if (k !== mpT || used) return; if (!u) return back();
      mp.src = u; mp.playbackRate = mp.defaultPlaybackRate = rate || ST.rate; mp.preservesPitch = mp.webkitPreservesPitch = true; mp.onerror = back;
      const p = mp.play(); if (p) p.catch(e => { if (e.name !== 'AbortError') back(); });
    });
  };
  const preSay = (t, accent) => { const s = t && wSrc(t, accent); if (s) mpLoad(s); };
  /* Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm: mở khóa ở lần chạm đầu */
  document.addEventListener('click', () => { if (mp.src) return; mp.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; const p = mp.play(); if (p) p.catch(() => { }); }, { once: true, capture: true });
  const stopSpeak = () => { mpStop(); try { clearTimeout(spT); speechSynthesis.cancel(); } catch (e) { } };
  H._ie = { get ST() { return ST; }, say, preSay, stop: stopSpeak, unlocked: i => unlocked(i), setAccent: v => { ST.accent = v; saveS(); }, winDay: (k, n) => winDay(k, n), addMis: (...a) => addMis(...a), saved: w => saved(w), wordRow: x => wordRow(x) };
  H._ieMp = { mp, mpSrc, wSrc, open: (si, id) => paperOpen(si, id, 'l') };

  /* ---------- Bộ đếm giờ ---------- */
  const TM = {};
  const fmt = s => Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  const tmClear = () => { Object.keys(TM).forEach(k => { clearInterval(TM[k].h); delete TM[k]; }); };
  const tmStart = (id, secs) => {
    if (TM[id]) { clearInterval(TM[id].h); }
    const t = TM[id] = { left: secs, run: true };
    const paint = () => { const el = document.getElementById('tm_' + id); if (el) el.textContent = fmt(Math.max(0, t.left)); };
    paint();
    t.h = setInterval(() => { if (!t.run) return; t.left--; paint(); if (t.left <= 0) { clearInterval(t.h); delete TM[id]; H.toast('⏰ Hết giờ!'); try { navigator.vibrate && navigator.vibrate(200); } catch (e) { } } }, 1000);
  };
  const tmBox = (id, secs, label) => `<div class="ie-timer"><span class="muted small">${esc(label)}</span><b id="tm_${id}">${fmt(secs)}</b><button class="btn btn-outline btn-sm" data-act="ie_tm" data-id="${id}" data-s="${secs}">▶ Bắt đầu</button></div>`;

  /* ---------- Khung giao diện ---------- */
  let view = 'home', vStage = P.cur || 0, vocTab = 'saved', T = [];
  const NAV = [['home', '🗺️', 'Lộ trình'], ['vocab', '📚', 'Từ vựng'], ['mist', '❌', 'Lỗi sai'], ['tutor', '🎓', 'Gia sư'], ['set', '⚙️', 'Cài đặt']];
  const shell = () => {
    const el = $('#ielts'); if (!el || el.dataset.built) return;
    el.dataset.built = 1;
    el.innerHTML = '<div class="ie-main" id="ieMain"></div><nav class="bottom-nav ie-nav" aria-label="Điều hướng IELTS">' +
      NAV.map(n => `<button class="nav-item" data-act="ie_tab" data-k="${n[0]}" data-ie-nav="${n[0]}"><span class="ico">${n[1]}</span>${n[2]}</button>`).join('') + '</nav>';
  };
  const bar = () => { const p = $('#hIe'); if (p) p.textContent = '🎓 Stage ' + (P.cur || 0); };
  const draw = () => {
    shell(); const m = $('#ieMain'); if (!m) return;
    document.querySelectorAll('[data-ie-nav]').forEach(b => b.classList.toggle('active', b.dataset.ieNav === view || (view === 'stage' && b.dataset.ieNav === 'home')));
    m.innerHTML = ({ home: vHome, stage: vStage_, vocab: vVocab, mist: vMist, tutor: vTutor, set: vSet })[view]();
    bar();
  };
  H.ieDraw = draw;

  const bandBar = (si) => { const a = doneN(si), t = idsOf(si).length; return `<div class="goal-track"><div class="goal-fill" style="width:${Math.round(a / t * 100)}%"></div></div><div class="muted small">${a}/${t} hoạt động • mở chặng sau khi đạt ${needN(si)}</div>`; };
  const oneLine = t => { const i = t.indexOf('.'); return i > 0 ? t.slice(0, i + 1) : t; };
  function vHome() {
    return (H.ieLex ? H.ieLex.rev() : '') + D.map((s, i) => { const un = unlocked(i), cur = (P.cur || 0) === i; return `<div class="card ie-stage ${un ? '' : 'locked'}" style="border-color:${un ? s.color : 'var(--border)'}">
        <div class="ie-stage-h"><span style="font-size:${un ? 26 : 20}px">${s.ico}</span><div style="flex:1"><b>${esc(s.name)}</b>${cur && un ? ' <span class="okpill">Đang học</span>' : ''}<div class="muted small">Band ${esc(s.band)} • ${esc(oneLine(s.goal))}</div></div>${un ? '' : '<span title="Đang khóa">🔒</span>'}</div>
        ${bandBar(i)}
        ${un ? `<button class="btn ${cur ? 'btn-primary' : 'btn-outline'} btn-full" data-act="ie_stage" data-i="${i}">${cur ? '▶ Học tiếp' : 'Mở chặng'}</button>` : `<button class="ie-lockbtn" data-act="ie_stage" data-i="${i}">🔒 Chặng khóa — chạm để xem cách mở</button>`}</div>`; }).join('') + (H.exCard ? H.exCard() : '') + (H.ieGames ? H.ieGames() : '');
  }
  const actsOf = si => {
    const s = D[si], a = [];
    if (si === 0) { a.push({ id: 'ipa', ico: '🔤', t: 'Bảng phiên âm IPA', sub: 'Nghe và chọn đúng âm (12 câu)' }, { id: 'svo', ico: '🧩', t: 'Câu SVO', sub: 'Chọn câu đúng trật tự S – V – O' }); }
    a.push({ id: 'v', ico: '📖', t: si === 0 ? 'Từ sống còn' : 'Từ vựng chặng', sub: 'Trắc nghiệm nghĩa • ' + s.vocab.length + ' từ' });
    (s.grammar || []).forEach(x => a.push({ id: x.id, ico: '📐', t: 'Ngữ pháp: ' + x.title, sub: 'Bài học ngắn + ' + x.qs.length + ' câu luyện' }));
    s.listening.forEach(x => a.push({ id: x.id, ico: '🎧', t: 'Listening: ' + x.title, sub: x.accent === 'en-GB' ? 'Giọng Anh-Anh • điền từ / trắc nghiệm' : 'Giọng Anh-Mỹ • điền từ / trắc nghiệm' }));
    s.reading.forEach(x => a.push({ id: x.id, ico: '📰', t: 'Reading: ' + x.title, sub: 'TRUE/FALSE/NOT GIVEN + ' + (x.qs.some(q => q.t === 'gap') ? 'điền từ' : 'trắc nghiệm') + ' • chạm từ để tra' }));
    s.writing.forEach(x => a.push({ id: x.id, ico: '✍️', t: 'Writing: ' + x.title, sub: 'Tối thiểu ' + x.min + ' từ • ' + x.minutes + ' phút' }));
    s.speaking.forEach(x => a.push({ id: x.id, ico: '🗣️', t: 'Speaking: ' + (x.title || 'Part 1–3 + Cue Card'), sub: 'Có bộ đếm giờ, ghi âm nghe lại, câu trả lời mẫu' }));
    if (s.grammar) a.push({ id: 't', ico: '🏆', t: 'Kiểm tra cuối chặng', sub: '20 câu trộn: nghĩa, nghe, ngữ pháp' });
    return a;
  };
  function vStage_() {
    const s = D[vStage];
    return `<button class="btn btn-out btn-sm" data-act="ie_tab" data-k="home">← Các chặng</button>
      <div class="card" style="margin-top:10px;border-color:${s.color}"><h3>${s.ico} ${esc(s.name)} <small>Band ${esc(s.band)}</small></h3><p class="small">${esc(s.goal)}</p>${bandBar(vStage)}
        <div class="small muted" style="margin-top:6px">🎓 Gia sư chặng này: <b>${esc(s.role.name)}</b></div></div>` +
      (H.ieLex ? H.ieLex.stage(vStage) : '') + (H.ieTalk ? H.ieTalk.stage(vStage) : '') + actsOf(vStage).map(a => `<button class="ie-act ${isDone(vStage, a.id) ? 'done' : ''}" data-act="ie_open" data-i="${vStage}" data-id="${a.id}"><span class="ie-ico">${a.ico}</span><span style="flex:1;text-align:left"><b>${esc(a.t)}</b><br><small>${esc(a.sub)}</small></span><span>${isDone(vStage, a.id) ? '✅' : '▶'}</span></button>`).join('');
  }

  /* ---------- Overlay chung ---------- */
  const ovHead = (title, extra) => `<div class="ov-head"><button class="btn btn-out btn-sm" data-act="ie_close">✕</button><b style="flex:1">${esc(title)}</b>${extra || ''}</div>`;
  const noteBox = x => x.note ? `<details class="card"><summary><b>📘 Từ vựng & gợi ý</b></summary>${x.note.map(g => `<p class="small" style="margin:10px 0 2px"><b>${esc(g.h)}</b></p><ul class="small" style="margin:0;padding-left:18px">${g.r.map(r => `<li><b>${esc(r[0])}</b>${r[1] ? ' ' + esc(r[1]) : ''}</li>`).join('')}</ul>`).join('')}</details>` : '';
  const close = () => { tmClear(); stopSpeak(); recStop(); H.hideOv(); Q = null; PP = null; draw(); };

  /* ---------- Hướng dẫn IPA cho người mới ---------- */
  const IP = window.IELTS_IPA || { groups: [], sym: {} };
  const pairBtns = (w, i) => `<span class="ie-pw"><b>${esc(w)}</b> <button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(w)}" data-r="0.7" title="Chậm 0.7x">🐢</button><button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(w)}" data-r="1" title="Thường 1.0x">🔊</button></span>`;
  const ipaHint = (s, wrong) => { const x = IP.sym[s]; if (!x) return ''; return `<div class="ie-hint ${wrong ? 'wrong' : ''}"><b>/${esc(s)}/</b> ${wrong ? '— mẹo để sửa:' : '— ghi nhớ:'}<div class="small">🇻🇳 ${esc(x.vi)}</div><div class="small">👄 ${esc(x.mouth)}</div><div class="small">↔️ Dễ nhầm: ${pairBtns(x.pair[0])} / ${pairBtns(x.pair[1])}</div></div>`; };
  const ipaGuide = si => {
    const ex = {}; D[0].ipa.forEach(x => { ex[x[0]] = x[1]; });
    H.showOv(ovHead('🔤 Bảng phiên âm IPA') + `<div class="ov-body ie-qb">
      <details class="card"><summary><b>📘 Hướng dẫn nhanh cho người mới</b></summary>
        <ul class="small"><li><b>IPA giống Pinyin của tiếng Trung:</b> là “bảng chữ cái ghi cách đọc”. Mỗi ký hiệu luôn chỉ MỘT âm, nằm giữa hai gạch như /iː/. Biết IPA là đọc được mọi từ trong từ điển.</li>
        <li><b>Dấu <code>ː</code> = kéo dài âm.</b> /iː/ đọc dài (sheep), /ɪ/ đọc ngắn (ship) — giống thanh điệu: dài hay ngắn làm đổi nghĩa.</li>
        <li><b>Dấu <code>ˈ</code> = nhấn trọng âm</b>, đứng TRƯỚC âm tiết cần đọc mạnh và cao hơn: /ˈwɔːtə/ → “WÔ-tờ”, không phải “wô-TƠ”.</li>
        <li>Mẹo tiếng Việt chỉ là <b>gần đúng</b>; hãy nghe mẫu rồi nhại lại. Nút 🐢 đọc chậm 0.7x, nút 🔊 đọc thường 1.0x.</li></ul></details>
      <button class="btn btn-primary btn-full" data-act="ie_ipa_start" data-i="${si}">▶ LUYỆN 12 CÂU NGHE – CHỌN ÂM</button>
      ${IP.groups.map(g => `<h4 style="margin:14px 0 6px">${esc(g[0])}</h4>` + g[1].map(s => { const x = IP.sym[s], w = ex[s]; return `<div class="card ie-ipa"><div class="ie-ipa-h"><span class="ie-sym">/${esc(s)}/</span><span style="flex:1"><b>${esc(w || x.pair[0])}</b></span>${pairBtns(w || x.pair[0])}</div>
        <div class="small">🇻🇳 ${esc(x.vi)}</div><div class="small">👄 ${esc(x.mouth)}</div><div class="small">↔️ Dễ nhầm: ${pairBtns(x.pair[0])} / ${pairBtns(x.pair[1])}</div></div>`; }).join('')).join('')}
      <button class="btn btn-primary btn-full" data-act="ie_ipa_start" data-i="${si}">▶ LUYỆN 12 CÂU NGHE – CHỌN ÂM</button></div>`);
  };

  /* ---------- Quiz từng bước (IPA / SVO / Từ vựng) ---------- */
  let Q = null;
  const qItems = (si, id) => {
    const s = D[si];
    if (id === 'ipa') return shuf(s.ipa).slice(0, 12).map(x => ({ q: 'Từ “' + x[1] + '” chứa âm nào?', say: x[1], o: shuf([x[0]].concat(shuf(s.ipa.filter(y => y[0] !== x[0]).map(y => y[0])).slice(0, 3))), a: x[0], ex: 'Nghe lại: ' + x[1] + ' → /' + x[0] + '/', big: 1, sym: x[0] }));
    if (id === 'svo') return shuf(s.svo).map(x => { const wrong = []; let g = 0; while (wrong.length < 2 && g++ < 40) { const w = shuf(x.w).join(' '), c = w.charAt(0).toUpperCase() + w.slice(1) + '.'; if (c !== x.a && wrong.indexOf(c) < 0) wrong.push(c); } return { q: 'Các từ: ' + shuf(x.w).join(' / ') + '\nChọn câu đúng trật tự:', o: shuf([x.a].concat(wrong)), a: x.a, ex: x.a + ' = ' + x.vi, say: x.a }; });
    const gq = x => ({ q: x.q, o: shuf(x.o), a: x.a, ex: x.ex });
    if (id.charAt(0) === 'g') return shuf(s.grammar.filter(g => g.id === id)[0].qs).map(gq);
    const mean = (x, all) => ({ q: 'Nghĩa của “' + x.w + '”' + (x.p ? ' /' + x.p + '/' : '') + ' là gì?', say: x.w, o: shuf([x.vi].concat(shuf(all.filter(y => y.vi !== x.vi).map(y => y.vi)).slice(0, 2))), a: x.vi, ex: x.ex });
    if (id === 't') {   // kiểm tra cuối chặng: 8 nghĩa + 4 nghe chọn từ + 8 ngữ pháp
      const w = shuf(s.vocab), hear = w.slice(8, 12).map(x => ({ q: 'Nghe rồi chọn từ đúng:', say: x.w, o: shuf([x.w].concat(shuf(s.vocab.filter(y => y.w !== x.w).map(y => y.w)).slice(0, 2))), a: x.w, ex: x.w + ' /' + x.p + '/ = ' + x.vi }));
      return w.slice(0, 8).map(x => mean(x, s.vocab)).concat(hear, shuf([].concat.apply([], s.grammar.map(g => g.qs))).slice(0, 8).map(gq));
    }
    if (id === 'sv') { const all = [].concat.apply(VOC.slice(), D.map(z => z.vocab)); return shuf(VOC.filter(x => x.vi)).slice(0, 10).map(x => mean(x, all)); }
    return shuf(s.vocab).slice(0, 8).map(x => { const pool = shuf(s.vocab.filter(y => y.w !== x.w).map(y => y.vi)).slice(0, 2); return { q: 'Nghĩa của “' + x.w + '” /' + x.p + '/ là gì?', say: x.w, o: shuf([x.vi].concat(pool)), a: x.vi, ex: x.ex, word: x }; });
  };
  const qStart = (si, id, title) => { Q = { si, id, title, items: qItems(si, id), i: 0, ok: 0, locked: false }; qDraw(); };
  const qDraw = () => {
    const it = Q.items[Q.i]; if (!it) return qEnd(); Q.locked = false;
    H.showOv(ovHead(Q.title, `<div class="progress" style="max-width:110px"><i style="width:${Math.round(Q.i / Q.items.length * 100)}%"></i></div><span class="muted small">${Q.i + 1}/${Q.items.length}</span>`) +
      `<div class="ov-body ie-qb"><h3 style="white-space:pre-line">${esc(it.q)}</h3>
        ${it.say && it.sym ? `<div class="two" style="margin:6px 0 0"><button class="btn btn-outline btn-sm" data-act="ie_say" data-t="${esc(it.say)}" data-r="1">🔊 Nghe thường</button><button class="btn btn-outline btn-sm" data-act="ie_say" data-t="${esc(it.say)}" data-r="0.7">🐢 Nghe chậm</button></div>` : it.say ? `<button class="btn btn-outline btn-sm" data-act="ie_say" data-t="${esc(it.say)}">🔊 Nghe</button>` : ''}
        <div style="display:grid;gap:10px;margin-top:12px">${it.o.map((o, i) => `<button class="opt ${it.big ? 'font-zh' : ''}" style="${it.big ? 'font-size:20px;text-align:center' : 'text-align:left'}" data-act="ie_qpick" data-i="${i}">${it.big ? '/' + esc(o) + '/' : esc(o)}</button>`).join('')}</div><div id="ieHint"></div><div id="ieFb"></div></div>`);
    const nx = Q.items[Q.i + 1] || {}, ipa = Q.id === 'ipa'; [it.say, nx.say].forEach(t => { preSay(t); if (ipa) preSay(t, 'en-GB'); });
    if (it.say && ipa) setTimeout(() => say(it.say, 'en-GB', 0.9), 250);
  };
  const qEnd = () => {
    const pct = Math.round(Q.ok / Q.items.length * 100), pass = pct >= 60; const xp = !pass ? 0 : Q.id === 'sv' ? winDay('sv', 4) : win(Q.si, Q.id, Q.id === 't' ? 20 : 12, 4);
    H.showOv(ovHead(Q.title) + `<div class="ov-body" style="text-align:center"><div style="font-size:56px">${pass ? '🎉' : '💪'}</div><h2>${Q.ok}/${Q.items.length} đúng (${pct}%)</h2>${xp ? `<p>${xpTx(xp)}</p>` : ''}
      <p class="muted">${pass ? 'Đã hoàn thành hoạt động này.' : 'Cần đạt từ 60% để tính hoàn thành. Câu sai đã được lưu ở mục Lỗi sai.'}</p>
      <button class="btn btn-primary btn-full" data-act="ie_close">XONG</button></div>`);
  };

  /* ---------- Bài giấy: Listening / Reading ---------- */
  let PP = null;
  const find = (si, id) => [].concat(D[si].listening, D[si].reading, D[si].writing, D[si].speaking).filter(x => x.id === id)[0];
  const okAns = (q, v) => { if (v == null || v === '') return false; if (q.t === 'gap') return [].concat(q.a).some(a => norm(a) === norm(v)); return v === q.a; };
  const ansText = q => q.t === 'mcq' ? q.o[q.a] : q.t === 'tfng' ? ({ T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' })[q.a] : [].concat(q.a)[0];
  const yourText = (q, v) => v == null || v === '' ? '' : q.t === 'mcq' ? q.o[v] : q.t === 'tfng' ? ({ T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' })[v] : v;
  const qHTML = (q, n) => {
    const sub = PP.sub, v = PP.ans[n], res = sub ? okAns(q, v) : null;
    let body = '';
    if (q.t === 'mcq') body = q.o.map((o, i) => `<button class="opt ie-o ${v === i ? 'sel' : ''} ${sub && q.a === i ? 'ok' : ''} ${sub && v === i && q.a !== i ? 'bad' : ''}" style="text-align:left" data-act="ie_pick" data-n="${n}" data-v="${i}">${esc(o)}</button>`).join('');
    else if (q.t === 'tfng') body = '<div class="ie-tf">' + [['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']].map(x => `<button class="opt ie-o ${v === x[0] ? 'sel' : ''} ${sub && q.a === x[0] ? 'ok' : ''} ${sub && v === x[0] && q.a !== x[0] ? 'bad' : ''}" data-act="ie_pick" data-n="${n}" data-v="${x[0]}">${x[1]}</button>`).join('') + '</div>';
    else body = `<input class="search" data-ie-gap="${n}" value="${esc(v || '')}" placeholder="Điền từ còn thiếu" autocomplete="off" autocapitalize="off" ${sub ? 'disabled' : ''}>`;
    return `<div class="ie-q"><div><b>${n + 1}.</b> ${esc(q.q)}</div>${body}${sub ? `<div class="small ${res ? 'okc' : 'badc'}">${res ? '✅ Đúng' : '❌ Đáp án: <b>' + esc(ansText(q)) + '</b>'}${q.why ? '<br>💡 ' + esc(q.why) : ''}</div>` : ''}</div>`;
  };
  const paperDraw = () => {
    const it = PP.item, ls = PP.kind === 'l';
    const words = txt => esc(txt).replace(/[A-Za-z’'-]+/g, w => `<span class="ie-w" data-act="ie_word" data-w="${w.replace(/’/g, "'").toLowerCase()}">${w}</span>`);
    const ctl = ls ? `<div class="card"><div class="small muted">Giọng đọc</div><div class="chip-row">${[['en-GB', '🇬🇧 Anh-Anh'], ['en-US', '🇺🇸 Anh-Mỹ']].map(a => `<button class="chip ${PP.accent === a[0] ? 'active' : ''}" data-act="ie_acc" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>
      <div class="small muted">Tốc độ</div><div class="chip-row">${[0.7, 0.85, 1, 1.2].map(r => `<button class="chip ${PP.rate === r ? 'active' : ''}" data-act="ie_rate" data-v="${r}">${r}x</button>`).join('')}</div>
      <div class="two"><button class="btn btn-primary" data-act="ie_play">▶ Phát</button><button class="btn btn-outline" data-act="ie_stop">⏹ Dừng</button></div></div>` : `<div class="card ie-pass" style="white-space:pre-line">${words(it.text)}</div><p class="small muted">💡 Chạm vào một từ trong bài để tra nghĩa nhanh và lưu vào từ vựng.</p>`;
    const tx = ls && PP.sub ? `<div class="card"><h3>📝 Transcript <button class="btn btn-out btn-sm" data-act="ie_tx">${PP.tx ? 'Ẩn' : 'Hiện'}</button></h3>${PP.tx ? '<p class="small">' + esc(it.text) + '</p>' : ''}</div>` : '';
    let res = '';
    if (PP.sub) { const n = it.qs.filter((q, i) => okAns(q, PP.ans[i])).length, pct = Math.round(n / it.qs.length * 100); res = `<div class="card" style="text-align:center"><h3>Kết quả: ${n}/${it.qs.length} (${pct}%)${xpTx(PP.xp)}</h3><p class="muted small">${pct >= 60 ? '✅ Đã hoàn thành hoạt động. Ước lượng thô: ' + (ls ? 'Listening' : 'Reading') + ' ≈ band ' + (Math.round((2 + pct / 100 * 6.5) * 2) / 2) + ' (chỉ mang tính tham khảo).' : 'Cần đạt 60% để tính hoàn thành. Câu sai đã lưu ở mục Lỗi sai.'}</p></div>`; }
    H.showOv(ovHead((ls ? '🎧 ' : '📰 ') + it.title) + `<div class="ov-body ie-qb">${noteBox(it)}${ctl}${tx}${it.qs.map((q, i) => qHTML(q, i)).join('')}${res}
      ${PP.sub ? '<button class="btn btn-primary btn-full" data-act="ie_close">XONG</button>' : '<button class="btn btn-primary btn-full" data-act="ie_submit">NỘP BÀI</button>'}</div>`);
  };
  const paperOpen = (si, id, kind) => { PP = { si, id, kind, item: find(si, id), ans: {}, sub: false, tx: ST.transcript, accent: find(si, id).accent || ST.accent, rate: ST.rate > 1.2 ? 1 : ST.rate }; paperDraw(); if (kind === 'l') { const s = mpSrc(PP.item.text, PP.accent); if (s) mpLoad(s); } };

  /* ---------- Writing: chấm 4 tiêu chí (ước lượng offline) ---------- */
  const LINK = ['however', 'moreover', 'furthermore', 'in addition', 'for example', 'for instance', 'on the other hand', 'therefore', 'consequently', 'firstly', 'secondly', 'finally', 'in conclusion', 'whereas', 'while', 'although', 'because', 'in contrast', 'by contrast', 'overall', 'as a result', 'in my opinion'];
  const CX = ['which', 'who', 'that', 'although', 'because', 'if', 'when', 'while', 'whereas', 'since', 'unless', 'so that'];
  const r5 = x => Math.max(1, Math.min(9, Math.round(x * 2) / 2));
  const gradeWriting = (txt, w) => {
    const words = txt.match(/[A-Za-z’'-]+/g) || [], n = words.length, low = txt.toLowerCase();
    const sents = txt.split(/[.!?]+(?=\s|$)/).filter(s => s.trim()), ns = Math.max(1, sents.length), paras = txt.split(/\n\s*\n/).filter(s => s.trim()).length;
    const ratio = Math.min(1, n / w.min), kwHit = w.kw.filter(k => low.indexOf(k) >= 0), cov = kwHit.length / w.kw.length;
    let ta = 3 + 3 * ratio + 2 * cov; ta = Math.min(ta, 7.5); if (ratio < 0.5) ta = Math.min(ta, 4);
    const lk = LINK.filter(l => low.indexOf(l) >= 0).length; let cc = 3.5 + Math.min(lk, 6) * 0.6 + (paras >= 3 ? 0.8 : paras >= 2 ? 0.4 : 0); if (n < 20) cc = Math.min(cc, 3.5);
    const uniq = new Set(words.map(x => x.toLowerCase())).size, ttr = n ? uniq / n : 0, lg = words.filter(x => x.length >= 8).length;
    let lr = 3.5 + Math.min(ttr, 0.7) * 4 + Math.min(lg / Math.max(1, n), 0.15) * 10 - 0.9; if (n < 20) lr = Math.min(lr, 3);
    const asl = n / ns, cx = CX.reduce((a, c) => a + (new RegExp('\\b' + c + '\\b').test(low) ? 1 : 0), 0), cap = sents.filter(s => /^\s*[A-Z]/.test(s)).length / ns, ib = (txt.match(/(^|\s)i(\s|')/g) || []).length;
    let gra = 3.5 + Math.min(cx / 4, 1) * 2.5 + (asl >= 12 && asl <= 25 ? 1.5 : asl >= 8 ? 0.8 : 0) + cap * 0.8 - ib * 0.3; if (n < 20) gra = Math.min(gra, 3);
    const s = [ta, Math.min(cc, 8), Math.min(lr, 8.5), Math.min(gra, 8)].map(r5), ov = r5(s.reduce((a, b) => a + b, 0) / 4);
    const tips = []; if (ratio < 1) tips.push('Bài mới đạt ' + n + '/' + w.min + ' từ — viết thêm để đủ độ dài tối thiểu.');
    if (kwHit.length < w.kw.length) tips.push('Chưa dùng các cụm gợi ý: ' + w.kw.filter(k => kwHit.indexOf(k) < 0).join(', ') + '.');
    if (lk < 3) tips.push('Thêm từ nối (however, for example, in addition, whereas…) và chia đoạn rõ ràng.');
    if (ttr < 0.5) tips.push('Từ vựng đang lặp nhiều — thay bằng từ đồng nghĩa hoặc cụm từ học thuật.');
    if (cx < 2) tips.push('Thử dùng thêm câu phức (which / although / because / if …).');
    if (ib) tips.push('Đại từ “I” phải viết hoa.'); if (cap < 0.9) tips.push('Một số câu chưa viết hoa chữ đầu câu.');
    if (!tips.length) tips.push('Bố cục và từ nối khá ổn. Hãy nhờ giáo viên chấm để kiểm tra lỗi ngữ pháp chi tiết.');
    return { n, s, ov, tips };
  };
  const writeOpen = (si, id) => {
    const w = find(si, id), key = si + ':' + id, draft = P.drafts[key] || '';
    H.showOv(ovHead('✍️ ' + w.title) + `<div class="ov-body"><div class="card"><b>${esc(w.prompt)}</b>${w.data ? '<table class="ie-tab">' + w.data.map((r, i) => '<tr>' + r.split('|').map(c => (i ? '<td>' : '<th>') + esc(c.trim()) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>' : ''}
      <div class="small muted">Task ${w.task} • tối thiểu ${w.min} từ • ${w.minutes} phút</div></div>${noteBox(w)}${tmBox('wr', w.minutes * 60, 'Thời gian làm bài')}
      <textarea id="ieWrite" class="search" rows="12" data-ie-write="${key}" placeholder="Viết bài của bạn bằng tiếng Anh tại đây…">${esc(draft)}</textarea>
      <div class="small muted" id="ieWc">0 từ</div>
      <button class="btn btn-primary btn-full" data-act="ie_grade" data-i="${si}" data-id="${id}">${w.mini ? 'NỘP BÀI' : 'CHẤM ĐIỂM (OFFLINE)'}</button><div id="ieGrade">${isDone(si, id) ? sampleBox(w) : w.sample ? '<p class="small muted center">📄 Nộp bài xong sẽ xem được bài mẫu.</p>' : ''}</div></div>`);
    wc();
  };
  const sampleBox = w => w.sample ? `<details class="card" id="ieSample"><summary><b>📄 Xem bài mẫu</b></summary><p class="small" style="white-space:pre-line">${esc(w.sample.t)}</p><button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(w.sample.t)}">🔊 Nghe</button><p class="small muted">💡 ${esc(w.sample.n)}</p><p class="small muted">Bài mẫu do app soạn để tham khảo cách trả lời, không phải bài thi được giám khảo chấm.</p></details>` : '';
  const wc = () => { const t = $('#ieWrite'), c = $('#ieWc'); if (t && c) c.textContent = ((t.value.match(/[A-Za-z’'-]+/g) || []).length) + ' từ'; };

  /* ---------- Ngữ pháp ---------- */
  const gramOpen = (si, id) => {
    const g = D[si].grammar.filter(x => x.id === id)[0];
    H.showOv(ovHead('📐 ' + g.title) + `<div class="ov-body ie-qb">${g.rules.map(r => `<div class="card"><h3>${esc(r[0])}</h3><p class="small">${esc(r[1])}</p></div>`).join('')}
      <button class="btn btn-primary btn-full" data-act="ie_gram_start" data-i="${si}" data-id="${id}">▶ LUYỆN ${g.qs.length} CÂU</button></div>`);
  };

  /* ---------- Ghi âm bài nói để tự nghe lại: chỉ giữ tạm trong bộ nhớ, không lưu và không gửi đi đâu ---------- */
  let RC = null, recUrl = '';
  const recStop = () => { if (RC && RC.mr && RC.mr.state !== 'inactive') RC.mr.stop(); RC = null; if (recUrl) { URL.revokeObjectURL(recUrl); recUrl = ''; } };
  const recTap = async () => {
    const b = $('#ieRec'), out = $('#ieRecOut'); if (!b) return;
    if (RC) { if (RC.mr) RC.mr.stop(); return; }
    if (!window.MediaRecorder || !navigator.mediaDevices) return H.toast('⚠️ Máy hoặc trình duyệt này không hỗ trợ ghi âm.');
    stopSpeak(); const me = RC = {}; let st;
    try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { RC = null; return H.toast('🚫 Chưa có quyền micro. Hãy cho phép micro trong cài đặt trình duyệt.'); }
    if (RC !== me || !b.isConnected) { st.getTracks().forEach(t => t.stop()); if (RC === me) RC = null; return; }
    const ch = [], mr = me.mr = new MediaRecorder(st);
    mr.ondataavailable = e => { if (e.data.size) ch.push(e.data); };
    mr.onstop = () => {
      st.getTracks().forEach(t => t.stop()); if (RC === me) RC = null; if (!b.isConnected) return;
      if (recUrl) URL.revokeObjectURL(recUrl); recUrl = URL.createObjectURL(new Blob(ch, { type: mr.mimeType || 'audio/webm' }));
      b.textContent = '🎙️ GHI ÂM LẠI'; out.innerHTML = `<audio controls src="${recUrl}" style="width:100%;margin-top:8px"></audio>`;
    };
    mr.start(); b.textContent = '⏹ DỪNG GHI ÂM'; out.innerHTML = '';
  };

  /* ---------- Speaking ---------- */
  const speakOpen = (si, id) => {
    const s = find(si, id), sp = s.sample, ans = (t, lb) => `<details class="small"><summary class="muted">${lb}</summary><p style="white-space:pre-line;margin:6px 0">${esc(t)}</p><button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(t)}">🔊 Nghe câu mẫu</button></details>`;
    const more = x => x ? `<div class="small muted">🇻🇳 ${esc(x[0])}</div>${ans(x[1], '💬 Câu trả lời mẫu')}` : '';
    const line = (q, i, sec) => `<div class="ie-q"><div>${esc(q)} <button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(q)}">🔊</button></div>${more(sp && (sec === 'a' ? sp.p1 : sp.p3)[i])}${tmBox(id + sec + i, sec === 'a' ? 30 : 45, 'Trả lời')}</div>`;
    H.showOv(ovHead('🗣️ Speaking' + (s.title ? ': ' + s.title : '')) + `<div class="ov-body">${noteBox(s)}<div class="card"><h3>Part 1 — Giới thiệu & câu hỏi quen thuộc</h3><p class="small muted">Bấm 🔊 nghe giám khảo đọc, bấm Bắt đầu rồi trả lời thành tiếng 2–3 câu.</p>${s.p1.map((q, i) => line(q, i, 'a')).join('')}</div>
      <div class="card"><h3>Part 2 — Cue Card</h3><p><b>${esc(s.cue.topic)}</b></p>${sp ? `<p class="small muted">🇻🇳 ${esc(sp.cue[0])}</p>` : ''}<p class="small">You should say:</p><ul class="small">${s.cue.points.map(p => '<li>' + esc(p) + '</li>').join('')}</ul>
        ${tmBox(id + 'prep', s.prep, 'Chuẩn bị')}${tmBox(id + 'talk', s.talk, 'Nói liên tục')}
        <button class="btn btn-secondary btn-full" id="ieRec" data-act="ie_rec">🎙️ GHI ÂM ĐỂ NGHE LẠI</button><div id="ieRecOut"></div><p class="small muted">Bản ghi chỉ giữ tạm trên máy, đóng bài là mất. App không chấm phần nói tiếng Anh.</p>${sp ? ans(sp.cue[1], '💬 Bài nói mẫu') : ''}</div>
      <div class="card"><h3>Part 3 — Thảo luận mở rộng</h3><p class="small muted">Nêu quan điểm + lý do + ví dụ.</p>${s.p3.map((q, i) => line(q, i, 'c')).join('')}</div>
      <div class="card"><h3>Tự đánh giá</h3>${['Tôi nói trọn thời gian Part 2', 'Tôi không im lặng quá 3 giây', 'Tôi đưa lý do và ví dụ ở Part 3', 'Tôi phát âm rõ các từ khóa'].map((t, i) => `<label class="tgl"><div>${t}</div><input type="checkbox" data-ie-chk="${i}"><span class="sw"></span></label>`).join('')}</div>
      <button class="btn btn-primary btn-full" data-act="ie_sdone" data-i="${si}" data-id="${id}">HOÀN THÀNH BUỔI LUYỆN</button></div>`);
  };

  /* ---------- Từ vựng / lỗi sai ---------- */
  const saved = w => VOC.some(x => x.w === w);
  const toggleSave = (w, p, vi, ex) => { const i = VOC.findIndex(x => x.w === w); if (i >= 0) VOC.splice(i, 1); else VOC.unshift({ w, p: p || '', vi: vi || '', ex: ex || '' }); saveV(); };
  const wordRow = x => `<div class="ie-word"><div style="flex:1"><b>${esc(x.w)}</b> <span class="muted small">${x.p ? '/' + esc(x.p) + '/' : ''}</span><div class="small">${esc(x.vi)}</div>${x.ex ? '<div class="small muted">' + esc(x.ex) + '</div>' : ''}</div>
    <button class="btn btn-out btn-sm" data-act="ie_say" data-t="${esc(x.w)}">🔊</button><button class="btn btn-out btn-sm" data-act="ie_save" data-w="${esc(x.w)}" data-p="${esc(x.p || '')}" data-vi="${esc(x.vi)}" data-ex="${esc(x.ex || '')}">${saved(x.w) ? '⭐' : '☆'}</button></div>`;
  function vVocab() {
    const tabs = [['saved', '⭐ Đã lưu (' + VOC.length + ')']].concat(D.map((s, i) => [String(i), 'Stage ' + i]));
    return `<div class="chip-row">${tabs.map(t => `<button class="chip ${vocTab === t[0] ? 'active' : ''}" data-act="ie_vtab" data-k="${t[0]}">${t[1]}</button>`).join('')}</div>` +
      (vocTab === 'saved' ? (VOC.length ? (VOC.filter(x => x.vi).length >= 4 ? '<button class="btn btn-primary btn-full" style="margin-bottom:12px" data-act="ie_sv">🧠 ÔN TỪ ĐÃ LƯU</button>' : '') + VOC.map(wordRow).join('') : '<div class="card muted">Chưa có từ nào. Bấm ☆ ở bất kỳ từ nào (hoặc chạm từ trong bài Reading) để lưu.</div>') : H.ieLexTab ? H.ieLexTab(+vocTab) : D[+vocTab].vocab.map(wordRow).join(''));
  }
  function vMist() {
    return `<div class="card"><h3>❌ Lỗi sai gần đây <small>${MIS.length} mục</small></h3><p class="small muted">Câu làm sai được lưu tự động để ôn lại.</p>${MIS.length ? '<button class="btn btn-outline btn-sm" data-act="ie_mclear">Xoá tất cả</button>' : ''}</div>` +
      (MIS.length ? MIS.slice(0, 60).map((m, i) => `<div class="card ie-mis"><div class="small muted">Stage ${m.si} • ${esc(m.skill)}</div><div>${esc(m.q)}</div><div class="small badc">Bạn chọn: ${esc(m.yours)}</div><div class="small okc">Đáp án: <b>${esc(m.ans)}</b></div><button class="btn btn-out btn-sm" data-act="ie_mdel" data-i="${i}">Đã hiểu ✓</button></div>`).join('') : '<div class="card muted">Chưa có lỗi sai. Hãy làm vài bài để bắt đầu.</div>');
  }

  /* ---------- Gia sư (đổi vai theo Stage, có fallback offline) ---------- */
  const NOTE = ['🌱 Gia sư nhắc: học chậm mà chắc, mỗi ngày 10 phút là đủ.', '🌿 Thầy nhắc: luyện đủ 4 kỹ năng, ưu tiên câu đơn đúng ngữ pháp trước.', '🌳 Coach nhắc: luôn kiểm tra thì và từ nối trước khi nộp bài.', '🌲 Coach nhắc: bám 4 tiêu chí chấm và viết lại câu theo cách “nâng band”.', '🏔️ Examiner nhắc: chọn từ chính xác hơn là từ “khó”; tránh học thuộc mẫu.'];
  const nextAct = () => { const si = P.cur || 0, a = actsOf(si).filter(x => !isDone(si, x.id))[0]; return a ? 'Hoạt động nên làm tiếp: “' + a.t + '” (Stage ' + si + ').' : 'Bạn đã làm hết hoạt động ở Stage ' + si + ' — hãy sang chặng tiếp theo hoặc ôn mục Lỗi sai.'; };
  const RULES = [
    [/xin chào|^hi\b|hello/, () => 'Chào bạn! Hãy hỏi mình về IPA, Task 1, Task 2, True/False/Not Given, Listening, Speaking, từ vựng hoặc ngữ pháp nhé.'],
    [/ipa|phiên âm|phát âm/, () => 'IPA là bảng ký hiệu ghi đúng cách đọc từng âm. Học theo 3 bước: (1) nghe âm mẫu, (2) nhại lại thật chậm, (3) thu âm và so sánh. Mục “Bảng phiên âm IPA” ở Stage 0 có 12 câu nghe–chọn âm; cặp dễ nhầm: /iː/ – /ɪ/, /uː/ – /ʊ/, /θ/ – /ð/.'],
    [/task 1|biểu đồ|bảng số|chart|table|graph/, () => 'Task 1 gồm 4 phần: Intro (diễn đạt lại đề), Overview (2–3 xu hướng/điểm nổi bật nhất, KHÔNG đưa ý kiến), Body 1, Body 2 (chọn số liệu chính và so sánh). Viết ≥150 từ trong 20 phút; dùng từ: increase, decline, whereas, the highest.'],
    [/task 2|essay|bài luận|luận/, () => 'Task 2 (≥250 từ, 40 phút): Intro = diễn đạt lại đề + nêu quan điểm; 2 đoạn thân bài, mỗi đoạn 1 ý chính + giải thích + ví dụ; kết luận ngắn nhắc lại quan điểm. Đọc kỹ từ khóa của đề (agree/disagree, discuss both views, problems and solutions) để trả lời đúng yêu cầu.'],
    [/true|false|not given|tfng/, () => 'TRUE: thông tin đúng với bài. FALSE: bài nói điều ngược lại. NOT GIVEN: bài không đề cập. Chỉ dựa vào bài đọc, không dùng kiến thức bên ngoài; bẫy thường gặp là từ tuyệt đối như all, never, only.'],
    [/listening|nghe/, () => 'Listening: đọc câu hỏi trước khi nghe, đoán loại từ cần điền (số, tên, danh từ), chú ý người nói sửa lại thông tin (“sorry, I mean…”), kiểm tra chính tả và số ít/số nhiều. Hãy luyện thêm với tốc độ 0.7x rồi tăng dần.'],
    [/reading|đọc hiểu|tra từ/, () => 'Reading: dành khoảng 20 phút cho mỗi bài. Đọc lướt để nắm ý chính, gạch từ khóa của câu hỏi rồi tìm vị trí tương ứng (scan), đối chiếu từ đồng nghĩa. Không dừng quá lâu ở một từ mới — chạm từ để tra nhanh rồi đọc tiếp.'],
    [/speaking|cue card|nói/, () => 'Speaking: Part 1 trả lời 2–3 câu (câu trả lời + lý do + ví dụ). Part 2: 1 phút ghi từ khóa theo các gợi ý trên thẻ rồi nói 1–2 phút liên tục. Part 3: nêu quan điểm → lý do → ví dụ, được phép nói “That’s an interesting question” để câu giờ. Im lặng lâu sẽ mất điểm Fluency.'],
    [/từ vựng|vocab|nhớ từ|học từ/, () => 'Học từ theo cụm và câu ví dụ (không học từ rời). Lưu từ bằng ⭐, ôn lại sau 1 – 3 – 7 ngày, và dùng ngay từ mới trong một câu của chính bạn.'],
    [/svo|câu cơ bản|đặt câu/, () => 'Câu cơ bản S + V + O: I (S) like (V) tea (O). Thêm trạng từ/địa điểm vào cuối: I drink tea every morning. Ngôi he/she/it thêm -s ở động từ: She drinks tea.'],
    [/ngữ pháp|grammar|thì |tense|thi /, () => 'Bài ngữ pháp (📐) nằm trong từng chặng: Stage 0 – to be, hiện tại đơn; Stage 1 – quá khứ đơn, so sánh; Stage 2 – hiện tại hoàn thành, câu điều kiện; Stage 3 – bị động, mệnh đề quan hệ; Stage 4 – đảo ngữ, danh từ hóa và ngôn ngữ thận trọng.'],
    [/band|mục tiêu|target|điểm/, () => 'Mốc tham khảo trong app: Stage 0 <3.5, Stage 1 3.5–4.5, Stage 2 5.0–5.5, Stage 3 6.0–7.0, Stage 4 7.5–8.0+. Điểm ước lượng trong app chỉ mang tính tham khảo, không thay cho kết quả thi thật.'],
    [/kế hoạch|lộ trình|học gì|plan|bắt đầu/, () => nextAct() + ' Mỗi ngày nên có 1 hoạt động nghe, 1 hoạt động đọc/viết và ôn 5 từ đã lưu.']
  ];
  const tutorAnswer = q => { const l = q.toLowerCase(), r = RULES.filter(x => x[0].test(l))[0]; return (r ? r[1]() : 'Mình chưa có câu trả lời sẵn cho câu này ở chế độ offline. Bạn thử hỏi về: IPA, Task 1, Task 2, True/False/Not Given, Listening, Reading, Speaking, từ vựng, ngữ pháp, band điểm hoặc “học gì tiếp”. ' + nextAct()) + '\n\n' + NOTE[P.cur || 0]; };
  function vTutor() {
    const s = D[P.cur || 0];
    if (!T.length) T = [{ me: 0, t: 'Mình là ' + s.role.name + ' (chế độ offline — trả lời theo bộ quy tắc có sẵn, chưa kết nối AI trực tuyến). ' + s.role.style }];
    return `<div class="card"><h3>🎓 ${esc(s.role.name)} <small>Stage ${s.id}</small></h3><div id="ieChat" class="ie-chat">${T.map(m => `<div class="ie-msg ${m.me ? 'me' : ''}">${esc(m.t).replace(/\n/g, '<br>')}</div>`).join('')}</div>
      <div class="chip-row">${['Học gì tiếp?', 'Cách làm Task 2', 'Mẹo True False Not Given', 'IPA là gì?'].map(x => `<button class="chip" data-act="ie_ask" data-q="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <input id="ieAsk" class="search" placeholder="Hỏi gia sư…" autocomplete="off"><button class="btn btn-primary btn-full" data-act="ie_ask">GỬI</button></div>`;
  }
  const ask = async q => {
    q = (q || '').trim(); if (!q) return; T.push({ me: 1, t: q }); let a = '';
    try { if (H.ieltsTutor && typeof H.ieltsTutor.ask === 'function') a = await Promise.race([H.ieltsTutor.ask(q, { stage: P.cur || 0, role: D[P.cur || 0].role.name }), new Promise((_, r) => setTimeout(() => r(0), 6000))]); } catch (e) { a = ''; }
    T.push({ me: 0, t: a || tutorAnswer(q) }); if (view === 'tutor') { draw(); const c = $('#ieChat'); if (c) c.scrollTop = c.scrollHeight; }
  };

  /* ---------- Cài đặt IELTS ---------- */
  function vSet() {
    return `<div class="card"><h3>⚙️ Cài đặt IELTS</h3>
      <div class="small muted">Giọng đọc mặc định</div><div class="chip-row">${[['en-GB', '🇬🇧 Anh-Anh'], ['en-US', '🇺🇸 Anh-Mỹ']].map(a => `<button class="chip ${ST.accent === a[0] ? 'active' : ''}" data-act="ie_sacc" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>
      <div class="tgl col rate-row"><div><b>Tốc độ đọc: <span id="ieRateV">${Number(ST.rate).toFixed(2)}x</span></b></div><div class="rate-line"><input type="range" min="0.7" max="1.2" step="0.05" value="${ST.rate}" data-ie-set="rate"><button class="btn btn-outline btn-sm" data-act="ie_say" data-t="Hello! Welcome to your IELTS course.">🔊 Thử</button></div></div>
      <label class="tgl"><div><b>Hiện transcript sau khi nộp</b><small>Listening</small></div><input type="checkbox" data-ie-set="transcript" ${ST.transcript ? 'checked' : ''}><span class="sw"></span></label></div>
    <div class="card"><h3>Dữ liệu IELTS</h3><p class="small muted">Tiến độ, từ đã lưu và cài đặt IELTS được kèm trong file/mã sao lưu ở mục Cá nhân bên Tiếng Trung. Lỗi sai và bản nháp bài viết chỉ nằm trên máy này.</p>
      <button class="btn btn-outline btn-full" data-act="ie_course" data-k="zh">🇨🇳 Quay về Tiếng Trung</button>
      <button class="btn btn-outline btn-full btn-soft-danger" data-act="ie_reset">🗑️ Xoá toàn bộ dữ liệu IELTS</button></div>`;
  }

  /* ---------- Chuyển khóa học ---------- */
  const course = () => localStorage.getItem(K.course) === 'ielts' ? 'ielts' : 'zh';
  const setCourse = k => {
    k = k === 'ielts' ? 'ielts' : 'zh';
    try { localStorage.setItem(K.course, k); } catch (e) { }
    stopSpeak(); tmClear(); try { H.hideOv(); } catch (e) { } Q = null; PP = null;
    const app = document.querySelector('.app'), el = $('#ielts'), ie = k === 'ielts';
    app.classList.toggle('ie-on', ie); el.classList.toggle('hidden', !ie);
    document.querySelectorAll('[data-course]').forEach(b => b.classList.toggle('active', b.dataset.course === k));
    document.title = ie ? 'M-学汉语 – IELTS' : 'M-学汉语 – Học tiếng Trung';
    if (ie) { view = 'home'; draw(); } else if (H.rerender) { try { H.rerender(); } catch (e) { } }
  };
  H.course = course; H.setCourse = setCourse;

  /* ---------- Hành động ---------- */
  Object.assign(H.A, {
    course: el => setCourse(el.dataset.k), ie_course: el => setCourse(el.dataset.k),
    ie_tab: el => { view = el.dataset.k; draw(); const m = $('#ieMain'); if (m) m.scrollTop = 0; },
    ie_stage: el => { vStage = +el.dataset.i; if (!unlocked(vStage)) return H.modal('<h3>🔒 ' + esc(D[vStage].name) + '</h3><p class="small">Hoàn thành ' + needN(vStage - 1) + ' hoạt động của chặng trước (hiện ' + doneN(vStage - 1) + '/' + needN(vStage - 1) + ').</p><button class="btn btn-primary btn-full" data-act="closeModal">ĐÃ HIỂU</button>'); P.cur = vStage; saveP(); view = 'stage'; draw(); },
    ie_close: close,
    ie_say: el => say(el.dataset.t, el.dataset.a, el.dataset.r ? +el.dataset.r : undefined),
    ie_open: el => {
      const si = +el.dataset.i, id = el.dataset.id; vStage = si;
      if (id === 'ipa') ipaGuide(si); else if (id === 't') qStart(si, id, '🏆 Kiểm tra cuối chặng'); else if (id.charAt(0) === 'g') gramOpen(si, id); else if (id === 'svo') qStart(si, id, '🧩 Câu SVO'); else if (id === 'v') qStart(si, id, '📖 Từ vựng');
      else if (id.charAt(0) === 'l') paperOpen(si, id, 'l'); else if (id.charAt(0) === 'r') paperOpen(si, id, 'r'); else if (id.charAt(0) === 'w') writeOpen(si, id); else speakOpen(si, id);
    },
    ie_qpick: el => {
      if (!Q || Q.locked) return; Q.locked = true; const it = Q.items[Q.i], v = it.o[+el.dataset.i], ok = v === it.a;
      el.classList.add(ok ? 'ok' : 'bad'); document.querySelectorAll('[data-act=ie_qpick]').forEach(b => { if (it.o[+b.dataset.i] === it.a) b.classList.add('ok'); });
      if (ok) Q.ok++; else addMis(Q.si, Q.id === 'ipa' ? 'IPA' : Q.id === 'svo' ? 'SVO' : it.say ? 'Từ vựng' : 'Ngữ pháp', it.q.replace(/\n/g, ' '), v, it.a);
      if (it.sym) $('#ieHint').innerHTML = ipaHint(it.sym, !ok);
      $('#ieFb').innerHTML = `<div class="small ${ok ? 'okc' : 'badc'}" style="margin-top:10px">${ok ? '✅ Chính xác!' : '❌ Chưa đúng.'} ${esc(it.ex || '')}</div>${it.word ? `<button class="btn btn-out btn-sm" data-act="ie_save" data-w="${esc(it.word.w)}" data-p="${esc(it.word.p)}" data-vi="${esc(it.word.vi)}" data-ex="${esc(it.word.ex)}">${saved(it.word.w) ? '⭐ Đã lưu' : '☆ Lưu từ'}</button>` : ''}<button class="btn btn-primary btn-full" data-act="ie_qnext" style="margin-top:10px">TIẾP TỤC</button>`;
    },
    ie_gram_start: el => qStart(+el.dataset.i, el.dataset.id, '📐 Ngữ pháp'),
    ie_sv: () => qStart(0, 'sv', '⭐ Ôn từ đã lưu'),
    ie_rec: recTap,
    ie_ipa_start: el => qStart(+el.dataset.i, 'ipa', '🔤 Bảng phiên âm IPA'),
    ie_qnext: () => { if (Q) { Q.i++; qDraw(); } },
    ie_pick: el => {
      if (!PP || PP.sub) return; const n = +el.dataset.n, q = PP.item.qs[n], v = q.t === 'mcq' ? +el.dataset.v : el.dataset.v; PP.ans[n] = v;
      el.parentNode.querySelectorAll('.ie-o').forEach(b => b.classList.remove('sel')); el.classList.add('sel');
    },
    ie_submit: () => {
      if (!PP || PP.sub) return; PP.sub = true; PP.tx = ST.transcript; const it = PP.item, sk = PP.kind === 'l' ? 'Listening' : 'Reading'; let n = 0;
      it.qs.forEach((q, i) => { if (okAns(q, PP.ans[i])) n++; else addMis(PP.si, sk, q.q, yourText(q, PP.ans[i]), ansText(q)); });
      const pct = Math.round(n / it.qs.length * 100); PP.xp = pct >= 60 ? win(PP.si, PP.id, 15, 4) : 0;
      P.best[PP.si + ':' + PP.id] = Math.max(P.best[PP.si + ':' + PP.id] || 0, pct); saveP(); paperDraw();
    },
    ie_acc: el => { if (PP) { PP.accent = el.dataset.v; paperDraw(); } },
    ie_rate: el => { if (PP) { PP.rate = +el.dataset.v; paperDraw(); } },
    ie_play: () => { if (PP) playText(PP.item.text, PP.accent, PP.rate); }, ie_stop: stopSpeak,
    ie_tx: () => { if (PP) { PP.tx = !PP.tx; paperDraw(); } },
    ie_word: el => {
      const w = el.dataset.w, g = PP && PP.item.gloss || {}, vi = g[w] || g[w.replace(/(ing|ed|es|s)$/, '')], base = D[PP ? PP.si : 0].vocab.filter(x => x.w === w)[0];
      const mean = vi || (base && base.vi);
      H.modal(`<h3>${esc(w)}</h3><p>${mean ? esc(mean) : '<span class="muted">Chưa có trong từ điển offline của bài này.</span>'}</p>
        <div class="two"><button class="btn btn-outline" data-act="ie_say" data-t="${esc(w)}">🔊 Nghe</button><button class="btn btn-outline" data-act="ie_save" data-w="${esc(w)}" data-p="" data-vi="${esc(mean || '')}" data-ex="">${saved(w) ? '⭐ Đã lưu' : '☆ Lưu từ'}</button></div>
        <button class="btn btn-primary btn-full" data-act="closeModal">ĐÓNG</button>`);
    },
    ie_save: el => { toggleSave(el.dataset.w, el.dataset.p, el.dataset.vi, el.dataset.ex); const long = /Lưu từ|Đã lưu/.test(el.textContent), on = saved(el.dataset.w); el.textContent = long ? (on ? '⭐ Đã lưu' : '☆ Lưu từ') : (on ? '⭐' : '☆'); if (view === 'vocab') draw(); },
    ie_vtab: el => { vocTab = el.dataset.k; draw(); },
    ie_tm: el => { const id = el.dataset.id; if (TM[id]) { TM[id].run = !TM[id].run; el.textContent = TM[id].run ? '⏸ Tạm dừng' : '▶ Tiếp tục'; } else { tmStart(id, +el.dataset.s); el.textContent = '⏸ Tạm dừng'; } },
    ie_grade: el => {
      const si = +el.dataset.i, id = el.dataset.id, w = find(si, id), t = $('#ieWrite').value, r = gradeWriting(t, w); if (r.n < 10) return H.toast('Hãy viết ít nhất vài câu trước khi chấm.');
      const names = ['Task Achievement / Response', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'];
      const xp = r.n >= w.min * 0.6 ? win(si, id, w.mini ? 12 : 20, 0) : 0;
      if (w.mini) { const miss = w.kw.filter(k => t.toLowerCase().indexOf(k) < 0); $('#ieGrade').innerHTML = `<div class="card" style="margin-top:12px"><h3>${r.n >= w.min * 0.6 ? '✅ Đã ghi nhận' : '✍️ Còn hơi ngắn'} <small>${r.n} từ</small>${xpTx(xp)}</h3><p class="small">${miss.length ? 'Gợi ý: thử dùng thêm ' + esc(miss.join(', ')) + '.' : 'Bạn đã dùng đủ các từ gợi ý.'}</p><p class="small muted">Bài viết ngắn nên app không chấm band. Hãy so với phần “Từ vựng & gợi ý” ở trên.</p></div>` + sampleBox(w); return; }
      $('#ieGrade').innerHTML = `<div class="card" style="margin-top:12px"><h3>Ước lượng: Band ${r.ov} <small>${r.n} từ</small>${xpTx(xp)}</h3>${names.map((n, i) => `<div class="goal-row"><span>${n}</span><b>${r.s[i]}</b></div><div class="goal-track"><div class="goal-fill" style="width:${Math.round(r.s[i] / 9 * 100)}%"></div></div>`).join('')}
        <ul class="small">${r.tips.map(x => '<li>' + esc(x) + '</li>').join('')}</ul><p class="small muted">⚠️ Đây là chấm tự động đơn giản (đếm từ, từ nối, đa dạng từ vựng, cấu trúc câu), không thay thế giáo viên. ${r.n >= w.min * 0.6 ? 'Hoạt động đã được tính hoàn thành.' : 'Cần viết ≥ 60% số từ tối thiểu để tính hoàn thành.'}</p></div>` + sampleBox(w);
    },
    ie_sdone: el => { const xp = win(+el.dataset.i, el.dataset.id, 12, 0); H.toast('✅ Đã ghi nhận buổi luyện Speaking' + (xp ? ` • +${xp} XP` : '')); close(); },
    ie_mdel: el => { MIS.splice(+el.dataset.i, 1); saveM(); draw(); },
    ie_mclear: () => H.modal('<h3>Xoá tất cả lỗi sai?</h3><button class="btn btn-out btn-full" data-act="closeModal">GIỮ LẠI</button><button class="btn btn-danger btn-full" data-act="ie_mclearok">XOÁ</button>'),
    ie_mclearok: () => { MIS = []; saveM(); H.closeModal(); draw(); },
    ie_ask: el => { const inp = $('#ieAsk'), q = el && el.dataset.q ? el.dataset.q : (inp ? inp.value : ''); if (inp) inp.value = ''; ask(q); },
    ie_sacc: el => { ST.accent = el.dataset.v; saveS(); draw(); },
    ie_reset: () => H.modal('<h3>Xoá dữ liệu IELTS?</h3><p class="muted">Tiến độ, lỗi sai, từ đã lưu và cài đặt IELTS sẽ bị xoá. Tiếng Trung không bị ảnh hưởng.</p><button class="btn btn-out btn-full" data-act="closeModal">GIỮ LẠI</button><button class="btn btn-danger btn-full" data-act="ie_resetok">XOÁ DỮ LIỆU IELTS</button>'),
    ie_resetok: () => { [K.prog, K.mist, K.voc, K.set].forEach(k => { try { localStorage.removeItem(k); } catch (e) { } }); P = { done: {}, cur: 0, drafts: {}, best: {} }; MIS = []; VOC = []; ST = { accent: 'en-GB', rate: 1, transcript: true }; T = []; view = 'home'; vStage = 0; if (H.ieLex) H.ieLex.reset(); H.closeModal(); draw(); H.toast('Đã xoá dữ liệu IELTS'); }
  });

  document.addEventListener('input', e => {
    const el = e.target; if (!el || !el.dataset) return;
    if (el.dataset.ieGap != null && PP) PP.ans[+el.dataset.ieGap] = el.value;
    else if (el.dataset.ieWrite) { P.drafts[el.dataset.ieWrite] = el.value; saveP(); wc(); }
    else if (el.dataset.ieSet === 'rate') { ST.rate = parseFloat(el.value); const v = $('#ieRateV'); if (v) v.textContent = ST.rate.toFixed(2) + 'x'; saveS(); }
  });
  document.addEventListener('change', e => {
    const el = e.target; if (!el || !el.dataset || !el.dataset.ieSet) return;
    if (el.dataset.ieSet === 'transcript') { ST.transcript = el.checked; saveS(); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'ieAsk') { const q = e.target.value; e.target.value = ''; ask(q); } });

  /* Sao lưu cùng tài khoản (tabs.js): không gồm lỗi sai và bản nháp để mã không quá dài */
  H.iePack = () => ({ prog: Object.assign({}, P, { drafts: {} }), voc: VOC, set: ST, lex: H.ieLex && H.ieLex.pack() });
  H.ieLoad = o => {
    if (!o || typeof o !== 'object' || !o.prog || typeof o.prog !== 'object') return;
    P = Object.assign({ done: {}, cur: 0, drafts: {}, best: {} }, o.prog); delete P.unlockAll; if (!P.done || typeof P.done !== 'object') P.done = {}; P.cur = D[P.cur] ? P.cur : 0; while (P.cur > 0 && !unlocked(P.cur)) P.cur--;
    VOC = Array.isArray(o.voc) ? o.voc.filter(x => x && typeof x.w === 'string') : []; ST = Object.assign({ accent: 'en-GB', rate: 1, transcript: true }, o.set);
    if (H.ieLex) H.ieLex.load(o.lex); saveP(); saveV(); saveS(); view = 'home'; vStage = P.cur; draw();
  };
  H.IELTS = { stages: D, state: () => ({ P, MIS, VOC, ST }), grade: gradeWriting, unlocked, doneN, needN, setCourse };
  setCourse(course());
})();
