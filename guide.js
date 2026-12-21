/* ===== Splash + hướng dẫn từng khu vực ===== */
(function () {
  'use strict';
  const H = window.H, S = H.S, $ = s => document.querySelector(s);

  /* ---------- Splash ---------- */
  const t0 = Date.now();
  const hideSplash = cb => {
    const sp = $('#splash'); if (!sp) return cb && cb();
    setTimeout(() => { sp.classList.add('out'); setTimeout(() => { sp.remove(); cb && cb(); }, 450); }, Math.max(0, 1500 - (Date.now() - t0)));
  };

  /* ---------- Hướng dẫn ---------- */
  const STEPS = [
    { tab: 'learn', sel: '.nav-item[data-tab=learn]', t: '🗺️ Học', x: 'Lộ trình chia theo chặng. Hoàn thành bài trước thì bài sau mới mở, hãy tự mình mở khoá từng bước. Mỗi bài cho XP, trả lời sai sẽ mất ❤️.' },
    { tab: 'practice', sel: '.nav-item[data-tab=practice]', t: '🎯 Ôn tập', x: 'Ôn lại những từ sắp quên theo lịch thông minh, kèm hội thoại, ghép cặp, luyện nghe. Số đỏ là số từ cần ôn hôm nay.' },
    { tab: 'vocab', sel: '.nav-item[data-tab=vocab]', t: '📚 Từ vựng', x: 'Kho toàn bộ từ vựng: tìm theo chữ Hán, pinyin hoặc nghĩa, bấm vào từ để nghe, đánh dấu từ khó.' },
    { tab: 'hanzi', sel: '.nav-item[data-tab=hanzi]', t: '🗣️ Luyện phát âm', x: 'Bảng pinyin gồm thanh mẫu, vận mẫu, thanh điệu (bấm để nghe giọng đọc chậm) và tập viết chữ Hán. Khi học, bấm 🎤 để đọc theo, app sẽ chấm thanh điệu.' },
    { tab: 'me', sel: '.nav-item[data-tab=me]', t: '👤 Cá nhân & cài đặt', x: 'Xem tiến độ, đặt mục tiêu mỗi ngày, chỉnh tốc độ đọc, kiểm tra cập nhật và quản lý tài khoản.' },
    { tab: 'learn', sel: '.top-bar .pybtn', t: 'Bật/tắt Pinyin', x: 'Nút “Py” ở góc trên: tắt pinyin để luyện đọc chữ Hán thật, bật lại khi cần. Cũng có trong Cá nhân → Cài đặt.' },
    { tab: 'learn', sel: '.top-bar [data-act=toggleDark]', t: '🌙 Sáng / tối', x: 'Đổi giữa giao diện sáng và tối cho dễ nhìn.' },
    { tab: 'me', sel: '#acctCard', t: '🔐 Tài khoản offline', x: 'Tạo tài khoản để giữ tiến độ. Trước khi đổi sang điện thoại mới (Android hay iPhone đều được), hãy lưu tài khoản bằng mã hoặc file, rồi đăng nhập lại trên máy mới. Hai máy không tự đồng bộ. Lưu ý: app chỉ lưu tiến trình học tập trên máy bạn, không thu thập thông tin cá nhân.' }
  ];
  let i = 0, el = null;
  const place = () => {
    if (!el) return;
    const st = STEPS[i], tg = $(st.sel), hl = el.querySelector('.tour-hl'), card = el.querySelector('.tour-card');
    if (!tg) { hl.style.display = 'none'; card.style.top = '30%'; return; }
    try { tg.scrollIntoView({ block: 'center' }); } catch (e) { }
    const r = tg.getBoundingClientRect(), app = el.getBoundingClientRect(), pad = 5;
    hl.style.display = 'block';
    hl.style.left = (r.left - app.left - pad) + 'px'; hl.style.top = (r.top - app.top - pad) + 'px';
    hl.style.width = (r.width + pad * 2) + 'px'; hl.style.height = (r.height + pad * 2) + 'px';
    const below = r.top + r.height / 2 < app.height * 0.5;
    card.style.top = below ? (r.bottom - app.top + 16) + 'px' : 'auto';
    card.style.bottom = below ? 'auto' : (app.bottom - r.top + 16) + 'px';
  };
  const draw = () => {
    const st = STEPS[i], last = i === STEPS.length - 1;
    H.go(st.tab);
    el.querySelector('.tour-card').innerHTML = `<div class="tour-n">${i + 1}/${STEPS.length}</div><h3>${st.t}</h3><p>${st.x}</p>
      <div class="tour-btns"><button class="btn btn-out btn-sm" data-tour="skip">${last ? '' : 'Bỏ qua'}</button><button class="btn btn-primary btn-sm" data-tour="next">${last ? 'BẮT ĐẦU HỌC 🚀' : 'Tiếp theo ›'}</button></div>`;
    el.querySelector('[data-tour=skip]').style.visibility = last ? 'hidden' : 'visible';
    setTimeout(place, 120);
  };
  const end = () => { if (el) { el.remove(); el = null; } S.tourDone = true; H.save(); H.go('learn'); };
  H.tour = {
    start() {
      if (el) return; i = 0;
      el = document.createElement('div'); el.className = 'tour';
      el.innerHTML = '<div class="tour-hl"></div><div class="tour-card"></div>';
      document.querySelector('.app').appendChild(el);
      el.addEventListener('click', e => {
        const b = e.target.closest('[data-tour]'); if (!b) return;
        if (b.dataset.tour === 'skip') return end();
        if (i >= STEPS.length - 1) return end();
        i++; draw();
      });
      window.addEventListener('resize', place);
      draw();
    }
  };
  H.A.tourStart = () => H.tour.start();

  /* Sau khi chọn mục tiêu ở màn chào → vào hướng dẫn */
  H.A.wstart = () => { S.welcomed = true; H.save(); H.closeModal(); H.views.learn(); H.tour.start(); };

  /* ---------- Trình tự mở app: splash → tài khoản → chào mừng → hướng dẫn ---------- */
  const next = () => {
    H.afterAcct = null;
    if (!S.welcomed) return H.welcome();     // chọn mục tiêu, rồi wstart sẽ mở hướng dẫn
    if (!S.tourDone) H.tour.start();
  };
  H.gate = () => {
    H.afterAcct = next;
    H.modal(`<div class="center"><img src="icons/logo-96.png" width="72" height="72" alt="" style="border-radius:18px"><h3>Chào mừng đến với M-学汉语</h3>
      <p class="muted small">Tạo tài khoản offline để giữ tiến độ học. Tài khoản lưu ngay trên máy này, <b>không cần mạng, không cần mật khẩu</b>. Khi đổi điện thoại (Android hay iPhone đều được), hãy <b>lưu mã/file tài khoản ở máy cũ</b> rồi đăng nhập lại trên máy mới để <b>không mất dữ liệu cũ</b>.</p>
      <input id="acctName" class="search" maxlength="30" placeholder="Nhập tên của bạn" autocomplete="off">
      <button class="btn btn-primary btn-full" data-act="acctNew">✨ TẠO TÀI KHOẢN</button>
      <button class="btn btn-outline btn-full" data-act="acctLogin">🔑 Đã có tài khoản? Đăng nhập</button>
      <button class="btn btn-out btn-full" data-act="acctLater">Để sau</button>
      <p class="privbox">🔒 <b>Quyền riêng tư:</b> app <b>không thu thập, không gửi đi và không lưu trữ thông tin cá nhân</b> nào của bạn. Chỉ có <b>tiến trình học tập</b> (XP, chuỗi ngày, bài đã học, từ đã ôn, cài đặt) và tên bạn tự nhập, nằm ngay trên điện thoại này. Ghi âm khi luyện nói chỉ xử lý tức thời trên máy, không lưu và không gửi đi. Chỉ mục Tập viết cần mạng để tải nét chữ.</p></div>`);
  };
  H.A.acctLater = () => { S.acctAsked = true; H.save(); H.closeModal(); next(); };
  window.addEventListener('load', () => hideSplash(() => { if (!S.acct && !S.acctAsked) H.gate(); else next(); }));
})();
