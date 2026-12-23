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

  /* ---------- Popup chọn trình độ ---------- */
  H.levelPick = flow => {
    H.lvFlow = !!flow;
    H.modal(`<div class="center"><div style="font-size:44px">🎯</div><h3>Trình độ của bạn?</h3>
      <p class="muted small">Chọn để app gợi ý đúng chỗ bắt đầu. Bài học vẫn mở lần lượt, bạn có thể đổi lại bất cứ lúc nào trong mục Cá nhân.</p>
      <div style="display:grid;gap:8px;text-align:left">${LV.map(x => `<button class="list-btn" data-act="lvSet" data-k="${x.k}"><span class="lb-ico">${x.ico}</span><div><b>${esc(x.t)}</b><small>${esc(x.d)}</small></div></button>`).join('')}</div></div>`);
  };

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
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-secondary btn-sm" data-act="lvAgain">Chọn lại</button><button class="btn btn-outline btn-sm" data-act="pgOpen">🗣️ Hướng dẫn phát âm</button></div></div>`;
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
    lvSet: el => {
      S.level = el.dataset.k; S.lvHide = false; H.save(); H.closeModal();
      if (H.lvFlow) {
        H.lvFlow = false;
        if (S.level === 'new') H.afterTour = H.pronGuide;
        return H.welcome();
      }
      H.toast('✅ Đã lưu trình độ'); H.views.learn(); if (H.views.me) H.views.me();
      if (S.level === 'new') H.pronGuide();
    },
    lvAgain: () => H.levelPick(false),
    lvHide: () => { S.lvHide = true; H.save(); H.views.learn(); },
    lvGo: el => { const e = document.getElementById('unit-' + el.dataset.id); if (e) e.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    pgOpen: () => H.pronGuide(),
    pgNext: () => { pg = Math.min(PAGES.length - 1, pg + 1); drawPg(); },
    pgPrev: () => { pg = Math.max(0, pg - 1); drawPg(); },
    pgClose: () => { H.hideOv(); H.go('learn'); },
    pgGoPy: () => { H.hideOv(); H.go('hanzi'); },
    pgGoTone: () => { H.hideOv(); H.go('hanzi'); if (H.A.toneGame) H.A.toneGame(); },
    pgGoLearn: () => { H.hideOv(); H.go('learn'); setTimeout(() => H.A.lvGo({ dataset: { id: 'u1' } }), 50); }
  });
})();
