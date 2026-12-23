/* ===== HỒ SƠ (tên + ảnh đại diện), HỖ TRỢ & GÓP Ý, NHẮC LƯU MÃ, KIỂM TRA KHI MỞ APP =====
 * Mọi thứ chạy offline, không gửi thêm gì lên Firebase. Ảnh tự tải lên chỉ lưu trên máy (không nằm trong mã MHX1 để mã không bị quá dài). */
(function () {
  'use strict';
  const { $, esc, S } = H;
  H.SUPPORT_EMAIL = 'nguyenmua199x@gmail.com';
  const AVK = 'hanyu_avatar';
  const PRESETS = ['🐼', '🐯', '🦊', '🐱', '🐶', '🐰', '🦁', '🐸', '🐧', '🦉', '🐳', '🦄', '🌸', '🌟', '🔥', '🍀', '🚀', '🎓', '🏮', '🍜', '☕', '🎧', '🛠️', '🏭'];
  const now = () => Date.now();

  /* ---------- Kiểm tra tên hiển thị (dùng bộ lọc H.badName: bỏ dấu, đ→d, leetspeak, lặp ký tự, tách chữ; Việt/Anh/Trung) ---------- */
  H.validateDisplayName = name => {
    const n = String(name == null ? '' : name).normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim();
    if (n.length < 2) return { ok: false, reason: 'Tên cần ít nhất 2 ký tự' };
    if (n.length > 30) return { ok: false, reason: 'Tên tối đa 30 ký tự' };
    if (H.badName(n)) return { ok: false, reason: 'Tên chưa phù hợp (không thô tục, không link/số điện thoại)' };
    return { ok: true, name: n };
  };

  /* ---------- Ảnh đại diện ---------- */
  const customSrc = () => { try { return localStorage.getItem(AVK) || ''; } catch (e) { return ''; } };
  H.avatarHTML = (px) => {
    const z = px || 64;
    if (S.avatarType === 'custom' && customSrc()) return `<img src="${esc(customSrc())}" alt="" width="${z}" height="${z}" style="width:${z}px;height:${z}px;border-radius:50%;object-fit:cover">`;
    return esc(S.avatarType === 'preset' && S.avatarValue ? S.avatarValue : '🐼');
  };
  const toBlob = (c, type, q) => new Promise(r => c.toBlob(r, type, q));
  /* resize 128x128, WebP 0.6 (nếu máy không hỗ trợ thì JPEG), phải <= 10 KB mới nhận */
  const compress = file => new Promise((res, rej) => {
    const img = new Image(), u = URL.createObjectURL(file);
    img.onerror = () => { URL.revokeObjectURL(u); rej(new Error('bad')); };
    img.onload = async () => {
      URL.revokeObjectURL(u);
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'), m = Math.min(img.width, img.height);
      x.fillStyle = '#fff'; x.fillRect(0, 0, 128, 128); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 128, 128);
      for (const type of ['image/webp', 'image/jpeg']) for (const q of [0.6, 0.5, 0.4, 0.3, 0.2]) {
        const b = await toBlob(c, type, q); if (!b || b.type !== type) break;
        if (b.size <= 10240) { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); return; }
      }
      rej(new Error('big'));
    };
    img.src = u;
  });
  let AV = null;   // lựa chọn đang chỉnh trong hộp thoại: {type,value,custom}
  const avPreview = () => { const e = $('#avPrev'); if (e) e.innerHTML = AV.type === 'custom' && AV.custom ? `<img src="${esc(AV.custom)}" alt="" width="64" height="64" style="border-radius:50%;object-fit:cover">` : esc(AV.type === 'preset' ? AV.value : '🐼'); };
  H.profileCard = () => `<div class="card"><h3>Hồ sơ</h3><p class="small">Tên: <b>${S.acct ? esc(S.acct.name) : 'chưa có tài khoản'}</b></p>
    <button class="btn btn-outline btn-sm" data-act="profEdit">✏️ Đổi tên &amp; ảnh đại diện</button></div>`;
  H.A.profEdit = () => {
    if (!S.acct) return H.toast('Hãy tạo tài khoản trước để đặt tên và ảnh');
    AV = { type: S.avatarType || null, value: S.avatarValue || '', custom: S.avatarType === 'custom' ? customSrc() : '' };
    H.modal(`<h3>Hồ sơ của bạn</h3><div class="center" style="font-size:52px" id="avPrev"></div>
      <input id="profName" class="search" maxlength="30" value="${esc(S.acct.name)}" placeholder="Tên hiển thị" autocomplete="off">
      <p class="muted small" style="margin:8px 0 4px">Chọn ảnh có sẵn (không tốn dữ liệu):</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${PRESETS.map(e => `<button class="chip" style="font-size:22px" data-act="avPick" data-v="${e}">${e}</button>`).join('')}</div>
      <button class="btn btn-outline btn-full" style="margin-top:8px" data-act="avUp">🖼️ Tải ảnh từ máy (tự thu nhỏ 128×128, ≤10 KB)</button>
      <input type="file" id="avFile" accept="image/*" hidden>
      <p class="muted small">Ảnh tự tải chỉ lưu trên máy này và không nằm trong mã sao lưu.</p>
      <button class="btn btn-primary btn-full" data-act="profSave">LƯU</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="closeModal">HUỶ</button>`);
    avPreview();
  };
  H.A.avPick = el => { AV.type = 'preset'; AV.value = el.dataset.v; avPreview(); };
  H.A.avUp = () => $('#avFile').click();
  document.addEventListener('change', async e => {
    if (!e.target || e.target.id !== 'avFile' || !e.target.files[0]) return;
    try { AV.custom = await compress(e.target.files[0]); AV.type = 'custom'; avPreview(); H.toast('✅ Đã thu nhỏ ảnh'); }
    catch (x) { H.toast(x && x.message === 'big' ? '⚠️ Ảnh vẫn quá nặng sau khi nén (giới hạn 10 KB), hãy chọn ảnh đơn giản hơn' : '⚠️ Không đọc được ảnh này'); }
    e.target.value = '';
  });
  H.A.profSave = () => {
    const v = H.validateDisplayName(($('#profName') || {}).value);
    if (!v.ok) return H.toast('⚠️ ' + v.reason);
    if (v.name !== S.acct.name) { S.acct.name = v.name; S.displayNameUpdatedAt = now(); if (H.lb && H.lb.auto) H.lb.auto(); }
    if (AV && (AV.type !== S.avatarType || AV.value !== S.avatarValue || AV.type === 'custom')) {
      S.avatarType = AV.type; S.avatarValue = AV.type === 'preset' ? AV.value : (AV.type === 'custom' ? 'local' : ''); S.avatarUpdatedAt = now();
      try { if (AV.type === 'custom') localStorage.setItem(AVK, AV.custom); } catch (e) { }
    }
    S.updatedAt = now(); H.save(); H.closeModal(); H.views.me(); H.toast('✅ Đã lưu hồ sơ');
  };

  /* ---------- Hỗ trợ & Góp ý (FAQ offline + thư điện tử, 0 byte Firebase) ---------- */
  const FAQ = [
    ['App có cần mạng không?', 'Học, ôn tập, luyện nói đều chạy offline. Chỉ bảng xếp hạng cần mạng, khi mất mạng app hiển thị lần cập nhật gần nhất và tự gửi điểm khi có mạng lại.'],
    ['Đổi điện thoại có mất tiến độ không?', 'Không, nếu bạn đã lưu tài khoản. Ở Cá nhân bấm “Sao chép mã tài khoản” (hoặc lưu file), dán vào Ghi chú/Zalo. Trên máy mới chọn “Đăng nhập” rồi dán mã hoặc chọn file.'],
    ['Lỡ quên lưu mã mà máy cũ hỏng thì sao?', 'App chưa đồng bộ lên máy chủ nên không lấy lại được. Hãy sao lưu định kỳ, nhất là sau khi học nhiều.'],
    ['Micro không chấm được giọng?', 'Cho phép quyền micro cho trang web, mở app bằng Chrome hoặc Safari (đừng mở trong trình duyệt của Zalo/Facebook) và nói gần micro hơn.'],
    ['Không nghe được giọng tiếng Trung?', 'Cài giọng “Chinese (Mandarin)” trong cài đặt Text-to-speech của điện thoại.'],
    ['Khi nào có từ vựng mới?', '0h thứ Hai hằng tuần app tự mở thêm nội dung, mở app sẽ có thông báo số từ và câu mới.'],
    ['Tên của tôi bị gỡ khỏi bảng xếp hạng?', 'Tên chưa phù hợp có thể bị quản trị viên gỡ. Hãy đổi tên trong Hồ sơ rồi liên hệ qua mục Góp ý.'],
    ['Làm lại bài test trình độ?', 'Cá nhân → Trình độ của bạn → Làm lại bài test. Tiến độ và XP vẫn giữ nguyên.']
  ];
  /* Hook cho trợ lý offline: trả về mục FAQ khớp nhất (hoặc null). Không gọi AI ngoài, không lưu lịch sử. */
  H.supportBot = { ask: q => {
    const t = H.norm ? H.norm(q) : String(q || '').toLowerCase(); if (!t) return null;
    const w = t.split(/\s+/).filter(x => x.length > 1); let best = null, bs = 0;
    FAQ.forEach(f => { const h = (H.norm ? H.norm(f[0] + ' ' + f[1]) : (f[0] + f[1]).toLowerCase()); const s = w.filter(x => h.includes(x)).length; if (s > bs) { bs = s; best = f; } });
    return bs ? best : null;
  } };
  let supType = 'Góp ý';
  const supBody = () => `<h3>💬 Hỗ trợ &amp; Góp ý</h3>
    <input id="supQ" class="search" placeholder="Hỏi nhanh (vd: đổi máy, micro, từ mới)…"><button class="btn btn-secondary btn-sm" data-act="supFind" style="margin:6px 0">🔎 Tìm câu trả lời</button><div id="supAns" class="small"></div>
    <div style="max-height:34vh;overflow:auto">${FAQ.map(f => `<details class="movebox"><summary>${esc(f[0])}</summary><p class="small">${esc(f[1])}</p></details>`).join('')}</div>
    <p style="margin:10px 0 4px"><b>Gửi góp ý / báo lỗi</b></p>
    <div class="chip-row">${['Góp ý', 'Báo lỗi', 'Câu hỏi'].map(t => `<button class="chip ${supType === t ? 'active' : ''}" data-act="supType" data-t="${t}">${t}</button>`).join('')}</div>
    <button class="btn btn-primary btn-full" data-act="supSend">✉️ Gửi qua thư điện tử</button>
    <button class="btn btn-out btn-full" style="margin-top:8px" data-act="closeModal">ĐÓNG</button>`;
  Object.assign(H.A, {
    supOpen: () => H.modal(supBody()),
    supType: el => { supType = el.dataset.t; document.querySelectorAll('[data-act=supType]').forEach(b => b.classList.toggle('active', b === el)); },
    supFind: () => { const f = H.supportBot.ask(($('#supQ') || {}).value); $('#supAns').innerHTML = f ? `<div class="card"><b>${esc(f[0])}</b><br>${esc(f[1])}</div>` : '<span class="muted">Chưa thấy câu trả lời phù hợp, bạn có thể gửi góp ý bên dưới.</span>'; },
    supSend: () => {
      const uid = (S.acct && S.acct.id) || 'chua-co-tai-khoan';
      const subject = `[App Tiếng Trung - Góp ý] - ${supType} - UID:${uid}`;
      const body = `Nội dung (vui lòng mô tả rõ):\n\n\n---\nPhiên bản: ${H.VER}`;
      location.href = 'mailto:' + H.SUPPORT_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    }
  });

  /* ---------- Nhắc lưu mã sao lưu ---------- */
  H.backupNudge = () => {
    let saved = false; try { saved = localStorage.getItem('backup_code_saved') === 'true'; } catch (e) { }
    if (!S.acct || saved) return false;
    try { if (sessionStorage.getItem('bk_later')) return false; } catch (e) { }
    H.modal(`<div class="center"><div style="font-size:44px">💾</div><h3>Lưu mã sao lưu</h3>
      <p>Hiện tại mã sao lưu của bạn chưa được lưu. Hãy vào Cài đặt để sao chép và lưu lại, tránh mất tiến trình khi đổi máy hoặc trình duyệt. Bạn có thể xem lại mã trong phần Cài đặt bất cứ lúc nào.</p>
      <button class="btn btn-primary btn-full" data-act="bkGo">Đi tới Sao lưu</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="bkLater">Để sau</button></div>`);
    return true;
  };
  H.A.bkGo = () => { H.closeModal(); H.go('me'); setTimeout(() => { const c = $('#acctCard'); if (c) { c.scrollIntoView({ behavior: 'smooth', block: 'center' }); c.style.outline = '3px solid var(--primary)'; setTimeout(() => { c.style.outline = ''; }, 2500); } }, 150); };
  H.A.bkLater = () => { try { sessionStorage.setItem('bk_later', '1'); } catch (e) { } H.closeModal(); };

  /* ---------- Kiểm tra khi mở app: lần lượt từng popup, không chồng nhau ---------- */
  H.openingChecks = () => {
    const busy = () => !$('#modal').classList.contains('hidden') || !document.querySelector('#ov.hidden');
    if (busy() || !(S.welcomed && S.tourDone && S.terms && S.terms.ok)) return;
    if (H.shouldShowPlacement(S)) return H.levelPick(false);      // tài khoản cũ: bài test (có nút Giữ bậc cũ & bỏ qua)
    if (H.backupNudge()) return;
    H.newContent();
  };
})();
