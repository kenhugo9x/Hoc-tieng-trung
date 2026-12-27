/* ===== CHỌN TRÌNH ĐỘ + HƯỚNG DẪN PHÁT ÂM CHO NGƯỜI MỚI =====
 * - Popup chọn trình độ hiện sau khi tạo tài khoản (người dùng mới). Chỉ GHI LẠI trình độ và gợi ý chặng phù hợp, KHÔNG mở khóa bài.
 * - Người mới được dẫn tới trang hướng dẫn thanh mẫu / vận mẫu / thanh điệu.
 * Đổi chặng gợi ý: sửa trường unit trong LV bên dưới. */
(function () {
  'use strict';
  const { $, esc, S } = H;
  const LV = [
    { k: 'new', ico: '🌱', t: 'Người mới', d: 'Chưa biết gì về tiếng Trung' },
    { k: 'some', ico: '🌿', t: 'Biết một chút', d: 'Biết vài câu chào hỏi, đọc được ít pinyin', unit: 'u1' },
    { k: 'h2', ico: '🌳', t: 'Tương đương HSK 2', d: 'Giao tiếp đơn giản hằng ngày', unit: 'u6' },
    { k: 'h3', ico: '🌲', t: 'Tương đương HSK 3', d: 'Nói chuyện được về công việc, đời sống', unit: 'u10' },
    { k: 'h4', ico: '🎓', t: 'Tương đương HSK 4', d: 'Đã khá vững, muốn học từ vựng công việc', unit: 'n1' }
  ];
  const lv = k => LV.find(x => x.k === k);
  const uIdx = id => UNITS.findIndex(u => u.id === id);

  /* ---------- Bài test trình độ (offline, 10 câu, dừng sớm nếu sai 2 câu liên tiếp) ---------- */
  const BAND = { new: 'NEW', some: 'HSK_1_3', h2: 'HSK_1_3', h3: 'HSK_1_3', h4: 'HSK_4_6' };
  H.REQUIRED_PLACEMENT_VERSION = 2;
  H.shouldShowPlacement = p => !!p && (p.needsPlacementTest === true || (p.placementVersion || 0) < H.REQUIRED_PLACEMENT_VERSION);
  /* [câu hỏi, đáp án đúng, 3 đáp án sai] — câu 1–3 pinyin/cơ bản, 4–6 HSK 1–3, 7–9 HSK 4–6, 10 HSK 7–9 */
  const QB = [
    ['Pinyin của 你好 là gì?', 'nǐ hǎo', ['nī hāo', 'nǐ hào', 'ní hǎo']],
    ['“谢谢” nghĩa là gì?', 'Cảm ơn', ['Xin lỗi', 'Tạm biệt', 'Xin chào']],
    ['“mā” (妈) đọc theo thanh điệu nào?', 'Thanh 1 (ngang, cao đều)', ['Thanh 2 (lên)', 'Thanh 3 (xuống rồi lên)', 'Thanh 4 (xuống)']],
    ['“我是越南人” nghĩa là gì?', 'Tôi là người Việt Nam', ['Tôi ở Việt Nam', 'Bạn là người Việt Nam', 'Tôi thích Việt Nam']],
    ['“三百二十” là số mấy?', '320', ['302', '3020', '230']],
    ['“你家有几口人？” đang hỏi điều gì?', 'Nhà bạn có mấy người?', ['Nhà bạn ở đâu?', 'Bạn bao nhiêu tuổi?', 'Bạn làm nghề gì?']],
    ['“虽然天气不好，但是我还是去了。” nghĩa là gì?', 'Mặc dù thời tiết xấu nhưng tôi vẫn đi', ['Vì thời tiết xấu nên tôi không đi', 'Thời tiết tốt nên tôi đã đi', 'Nếu thời tiết xấu thì tôi sẽ đi']],
    ['“解决” nghĩa là gì?', 'Giải quyết', ['Giải thích', 'Hiểu lầm', 'Quyết định']],
    ['“他把书放在桌子上了。” nghĩa là gì?', 'Anh ấy đã đặt sách lên bàn', ['Anh ấy đang đọc sách trên bàn', 'Sách đang ở dưới bàn', 'Anh ấy muốn mua sách']],
    ['Thành ngữ “一举两得” nghĩa là gì?', 'Một công đôi việc', ['Một lần thất bại, hai lần thành công', 'Đi một bước, nhìn hai hướng', 'Một người làm hai việc khác nhau']]
  ];
  /* 10 điểm: 0–2 Mới, 3–4 Biết một chút, 5–6 HSK 2, 7–8 HSK 3, 9–10 HSK 4 */
  const recFor = n => n <= 2 ? 'new' : n <= 4 ? 'some' : n <= 6 ? 'h2' : n <= 8 ? 'h3' : 'h4';
  let PT = null; H._pt = () => PT;
  const touch = () => { S.updatedAt = Date.now(); };
  const finish = (k, score) => {
    S.level = k; S.levelBand = BAND[k] || 'NEW'; S.lvHide = false;
    if (score != null) { S.placementScore = score; S.recommendedBand = BAND[recFor(score)] || 'NEW'; }
    S.placementVersion = H.REQUIRED_PLACEMENT_VERSION; S.needsPlacementTest = false; S.onboardingCompleted = true; touch(); H.save(); H.closeModal();
    const flow = PT && PT.flow; PT = null;
    if (flow) { if (k === 'new') H.afterTour = H.pronGuide; return H.welcome(); }
    H.toast('✅ Đã lưu trình độ'); H.views.learn(); if (H.views.me) H.views.me();
    if (k === 'new') H.pronGuide();
  };
  H.levelPick = flow => {                 // màn đầu của bài test
    const old = !flow && S.welcomed;
    PT = { flow: !!flow, old, i: 0, ok: 0, streak: 0 };
    H.modal(`<div class="center"><div style="font-size:44px">🎯</div><h3>Kiểm tra trình độ</h3>
      <p class="muted small">Trả lời nhanh 10 câu (có thể dừng sớm) để app gợi ý chỗ bắt đầu. Tiến độ cũ của bạn được giữ nguyên.</p>
      <button class="btn btn-secondary btn-full" data-act="ptNone">🌱 Tôi chưa học gì — vào thẳng Luyện âm</button>
      <button class="btn btn-primary btn-full" style="margin-top:8px" data-act="ptStart">📝 Làm bài test (10 câu)</button>
      <button class="btn btn-out btn-full" style="margin-top:8px" data-act="ptSkip">${old ? 'Giữ bậc cũ &amp; bỏ qua' : 'Để sau'}</button></div>`);
  };
  H.resetPlacement = () => {              // bật lại bài test, giữ nguyên xp, tiến độ, bài đã học
    S.needsPlacementTest = true; S.placementResetAt = Date.now(); touch(); H.save(); H.levelPick(false);
  };
  const drawQ = () => {
    const q = QB[PT.i], opts = H.shuffle([[q[1], 1]].concat(q[2].map(x => [x, 0])));
    PT.cur = opts;
    H.modal(`<div class="center"><p class="muted small">Câu ${PT.i + 1}/${QB.length}</p><h3 style="margin:6px 0 12px">${esc(q[0])}</h3></div>
      <div style="display:grid;gap:8px">${opts.map((o, j) => `<button class="opt" data-act="ptAns" data-j="${j}">${esc(o[0])}</button>`).join('')}</div>
      <button class="btn btn-out btn-full" style="margin-top:10px" data-act="ptStop">Dừng và xem kết quả</button>`);
  };
  const result = () => {
    const k = recFor(PT.ok), x = lv(k), lower = LV.slice(0, LV.findIndex(v => v.k === k));
    PT.rec = k;
    H.modal(`<div class="center"><div style="font-size:44px">${x.ico}</div><h3>Gợi ý: ${esc(x.t)}</h3><p class="muted small">Bạn đúng ${PT.ok}/${PT.i} câu${PT.stopped ? ' (dừng sớm)' : ''}. Bài học vẫn mở lần lượt, app chỉ gợi ý chỗ bắt đầu.</p>
      <button class="btn btn-primary btn-full" data-act="ptOk" data-k="${k}">✅ Xác nhận: ${esc(x.t)}</button>
      ${lower.length ? '<p class="muted small" style="margin:12px 0 6px">Hoặc chọn bậc thấp hơn để ôn chắc:</p><div style="display:grid;gap:6px;text-align:left">' + lower.map(v => `<button class="list-btn" data-act="ptOk" data-k="${v.k}"><span class="lb-ico">${v.ico}</span><div><b>${esc(v.t)}</b></div></button>`).join('') + '</div>' : ''}</div>`);
  };
  H.A.ptNone = () => finish('new', 0);
  H.A.ptStart = () => { PT.i = 0; PT.ok = 0; PT.streak = 0; drawQ(); };
  H.A.ptSkip = () => {
    if (PT && PT.old) { S.placementVersion = H.REQUIRED_PLACEMENT_VERSION; S.needsPlacementTest = false; S.onboardingCompleted = true; touch(); H.save(); H.closeModal(); PT = null; return; }
    const flow = PT && PT.flow; PT = null; H.closeModal(); if (flow) H.welcome();
  };
  H.A.ptAns = el => {
    if (!PT || PT.lock) return; PT.lock = 1;
    const o = PT.cur[+el.dataset.j], good = o[1] === 1;
    document.querySelectorAll('[data-act=ptAns]').forEach(b => { const oo = PT.cur[+b.dataset.j]; if (oo[1] === 1) b.classList.add('ok'); });
    if (!good) el.classList.add('bad');
    if (good) { PT.ok++; PT.streak = 0; } else PT.streak++;
    PT.i++;
    setTimeout(() => { if (!PT) return; PT.lock = 0; if (PT.streak >= 2) { PT.stopped = true; return result(); } PT.i >= QB.length ? result() : drawQ(); }, 650);
  };
  H.A.ptStop = () => { if (!PT) return; PT.stopped = PT.i < QB.length; result(); };
  H.A.ptOk = el => finish(el.dataset.k, PT ? PT.ok : null);

  /* ---------- Banner gợi ý ở tab Học + thẻ ở tab Cá nhân ---------- */
  H.levelBanner = () => {
    const x = lv(S.level); if (!x || S.lvHide) return '';
    if (x.k === 'new') return `<div class="card" style="border:2px solid var(--primary)"><b>🌱 Bạn là người mới</b><p class="small" style="margin:6px 0">Bắt đầu bằng phần hướng dẫn phát âm (thanh mẫu, vận mẫu, thanh điệu) rồi học Chặng 1.</p>
      <div style="display:flex;gap:8px"><button class="btn btn-primary btn-sm" data-act="pgOpen">Xem hướng dẫn</button><button class="btn btn-out btn-sm" data-act="lvHide">Ẩn</button></div></div>`;
    const i = uIdx(x.unit); if (i < 0) return '';
    return `<div class="card" style="border:2px solid var(--primary)"><b>${x.ico} ${esc(x.t)}</b><p class="small" style="margin:6px 0">Gợi ý cho bạn: <b>Chặng ${i + 1} – ${esc(UNITS[i].title)}</b>. Bài vẫn mở lần lượt: hãy làm các bài đầu (hoặc ôn lại phần cũ) để mở dần tới đó.</p>
      <div style="display:flex;gap:8px"><button class="btn btn-primary btn-sm" data-act="lvGo" data-id="${esc(x.unit)}">Đi tới chặng</button><button class="btn btn-out btn-sm" data-act="lvHide">Ẩn</button></div></div>`;
  };
  H.levelCard = () => {
    const x = lv(S.level);
    return `<div class="card"><h3>Trình độ của bạn</h3><p class="small">${x ? x.ico + ' <b>' + esc(x.t) + '</b>' : 'Chưa chọn'}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-secondary btn-sm" data-act="lvAgain">Làm lại bài test</button><button class="btn btn-outline btn-sm" data-act="pgOpen">🗣️ Hướng dẫn phát âm</button></div></div>`;
  };

  /* ---------- Hướng dẫn phát âm ---------- */
  const SAY = (z, r) => `data-act="say" data-c="1" data-t="${esc(z)}"${r ? ' data-r="' + r + '"' : ''}`;
  const byS = (arr, s) => arr.find(x => x[0] === s);
  const chips = (arr, syms) => syms.map(s => byS(arr, s)).filter(Boolean).map(x => `<button class="pinyin-card" ${SAY(x[1], 0.7)}><div class="pinyin-sym">${esc(x[0])}</div><div class="pinyin-tip font-zh">${esc(x[1])}</div></button>`).join('');
  const GR_I = [['Âm môi', 'b p m f'], ['Đầu lưỡi', 'd t n l'], ['Cuống lưỡi', 'g k h'], ['Mặt lưỡi (miệng bẹt)', 'j q x'], ['Uốn lưỡi', 'zh ch sh r'], ['Đầu lưỡi sát răng', 'z c s']];
  const GR_F = [['Vần đơn', 'a o e i u ü'], ['Vần kép', 'ai ei ao ou ia ie ua uo üe'], ['Vần mũi', 'an en ang eng ong in ing']];
  const PAGES = [
    () => `<h3>Pinyin là gì?</h3><p>Chữ Hán không cho biết cách đọc, nên người ta dùng <b>pinyin</b> (chữ Latinh) để ghi âm. Mỗi âm tiết gồm <b>3 phần</b>:</p>
      <div class="card"><b>Thanh mẫu</b> (phụ âm đầu) + <b>Vận mẫu</b> (phần vần) + <b>Thanh điệu</b> (dấu giọng)</div>
      ${[['妈', 'm', 'a', 'thanh 1', 'mā'], ['好', 'h', 'ao', 'thanh 3', 'hǎo'], ['学', 'x', 'üe', 'thanh 2', 'xué']].map(x => `<button class="list-btn" ${SAY(x[0], 0.7)}><span class="lb-ico font-zh">${x[0]}</span><div><b>${H.pyH(x[4])} = ${x[1]} + ${x[2]} + ${x[3]}</b><small>Bấm để nghe</small></div></button>`).join('')}
      <p class="muted small">Có âm không có thanh mẫu (ví dụ “ài”, “wǒ” viết y/w thay i/u). Thanh điệu quyết định nghĩa: mā, má, mǎ, mà là 4 từ khác nhau.</p>`,
    () => `<h3>Thanh mẫu (21 âm)</h3><p class="muted small">Bấm từng âm để nghe. Chú ý các cặp <b>b/p, d/t, g/k, j/q, zh/ch, z/c</b>: khác nhau ở chỗ <b>có bật hơi mạnh</b> hay không.</p>
      ${GR_I.map(g => `<p style="margin:10px 0 4px"><b>${g[0]}</b></p><div class="pinyin-grid">${chips(INITIALS, g[1].split(' '))}</div>`).join('')}`,
    () => `<h3>Vận mẫu (phần vần)</h3><p class="muted small">Bấm để nghe. Âm <b>ü</b> đọc môi tròn nhỏ như “u” nhưng lưỡi để vị trí “i”. Sau j, q, x viết “u” nhưng đọc là ü (ví dụ 去 qù).</p>
      ${GR_F.map(g => `<p style="margin:10px 0 4px"><b>${g[0]}</b></p><div class="pinyin-grid">${chips(FINALS, g[1].split(' '))}</div>`).join('')}`,
    () => `<h3>4 thanh điệu + thanh nhẹ</h3><p class="muted small">Bấm để nghe. Hãy đọc theo to và để ý đường đi của giọng.</p>
      ${TONES.map(x => `<button class="list-btn" ${SAY(x[1], 0.7)}><span class="lb-ico font-zh">${esc(x[1])}</span><div><b>${H.pyH(x[2])}</b><small>${esc(x[3])}</small></div></button>`).join('')}
      <div class="card"><b>Quy tắc cần nhớ</b><ul class="small" style="margin:6px 0 0 18px"><li>Hai thanh 3 đứng liền: chữ đầu đọc thành thanh 2 (你好 nǐ hǎo → ní hǎo).</li><li>不 (bù) đọc “bú” trước thanh 4 (不是 bú shì).</li><li>一 (yī) đọc “yí” trước thanh 4 và “yì” trước thanh 1, 2, 3.</li></ul></div>`,
    () => `<h3>Thực hành ngay 🎉</h3><p>Bạn đã nắm khung cơ bản. Hãy luyện thêm:</p>
      <button class="list-btn" data-act="pgGoPy"><span class="lb-ico">🗣️</span><div><b>Bảng Pinyin</b><small>Nghe và đọc theo từng âm</small></div></button>
      <button class="list-btn" data-act="pgGoTone"><span class="lb-ico">🎵</span><div><b>Luyện nghe thanh điệu</b><small>Nghe 1 âm, chọn đúng thanh 1-2-3-4</small></div></button>
      <button class="list-btn" data-act="pgGoLearn"><span class="lb-ico">▶️</span><div><b>Bắt đầu Chặng 1</b><small>Học chào hỏi đầu tiên</small></div></button>`
  ];
  let pg = 0;
  const drawPg = () => {
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="pgClose">✕</button><div class="progress"><i style="width:${Math.round((pg + 1) / PAGES.length * 100)}%"></i></div><span class="muted small">${pg + 1}/${PAGES.length}</span></div>
      <div class="ov-body">${PAGES[pg]()}</div>
      <div class="ov-foot" style="display:flex;gap:8px;padding:10px">${pg > 0 ? '<button class="btn btn-out" style="flex:1" data-act="pgPrev">← Trước</button>' : ''}${pg < PAGES.length - 1 ? '<button class="btn btn-primary" style="flex:2" data-act="pgNext">Tiếp →</button>' : '<button class="btn btn-primary" style="flex:2" data-act="pgClose">XONG</button>'}</div>`);
  };
  H.pronGuide = () => { pg = 0; S.pronSeen = true; H.save(); drawPg(); };

  Object.assign(H.A, {
    lvAgain: () => H.resetPlacement(),
    lvHide: () => { S.lvHide = true; H.save(); H.views.learn(); },
    lvGo: el => { H.showUnit(el.dataset.id); const e = document.getElementById('unit-' + el.dataset.id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    pgOpen: () => H.pronGuide(),
    pgNext: () => { pg = Math.min(PAGES.length - 1, pg + 1); drawPg(); },
    pgPrev: () => { pg = Math.max(0, pg - 1); drawPg(); },
    pgClose: () => { H.hideOv(); H.go('learn'); },
    pgGoPy: () => { H.hideOv(); H.go('hanzi'); },
    pgGoTone: () => { H.hideOv(); H.go('hanzi'); if (H.A.toneGame) H.A.toneGame(); },
    pgGoLearn: () => { H.hideOv(); H.go('learn'); setTimeout(() => H.A.lvGo({ dataset: { id: 'u1' } }), 50); }
  });
})();
