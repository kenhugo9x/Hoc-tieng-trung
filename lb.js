/* ===== Bảng xếp hạng thật (tuỳ chọn, cần Firebase Realtime Database) ===== */
(function () {
  'use strict';
  const H = window.H, S = H.S, esc = H.esc, $ = H.$;
  const URL_ = ((window.LB_CONFIG || {}).url || '').replace(/\/+$/, '');
  const on = () => /^https:\/\/[\w.-]+$/.test(URL_);
  const wkKey = () => ((S.wk && S.wk.k) || '').replace(/[^\w-]/g, '');
  const mine = () => S.lb || (S.lb = { on: false, id: '', cache: null, at: 0, del: '' });
  const tmo = (u, o) => { const c = new AbortController(), t = setTimeout(() => c.abort(), 9000); return fetch(u, Object.assign({ signal: c.signal }, o)).finally(() => clearTimeout(t)); };
  const hm = ts => { const d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  const ADM = 'hanyu_adm';
  const admKey = () => { try { return localStorage.getItem(ADM) || ''; } catch (e) { return ''; } };
  let bans = new Set();
  let admOn = false, admTm = null;   // công cụ quản trị chỉ hiện khi vừa bật (7 lần chạm), tự ẩn sau 3 phút
  const admShow = () => admOn && !!admKey();
  const admArm = on_ => { admOn = on_; clearTimeout(admTm); if (on_) admTm = setTimeout(() => { admOn = false; draw(); }, 180000); };
  let busy = false, state = '';   // state: '', 'off' (không có mạng), 'err'

  async function sync() {
    const L = mine(); if (!on() || !L.on || busy) return;
    if (H.badName(S.acct && S.acct.name)) { state = 'bad'; return draw(); }
    if (!navigator.onLine) { state = 'off'; return draw(); }
    busy = true;
    try {
      const k = wkKey(); if (!k) return;
      const base = URL_ + '/lb/' + k;
      try { const bj = await tmo(URL_ + '/ban.json').then(r => r.ok ? r.json() : null); bans = new Set(Object.keys(bj || {})); } catch (e) { }
      if (bans.has(L.id)) { state = 'ban'; busy = false; return draw(); }
      await tmo(base + '/' + L.id + '.json', { method: 'PUT', body: JSON.stringify({ n: (S.acct && S.acct.name || 'Người học').slice(0, 30), xp: Math.min(S.wk.xp || 0, 20000), t: Date.now() }) }).then(r => { if (!r.ok) throw 0; });
      const j = await tmo(base + '.json').then(r => { if (!r.ok) throw 0; return r.json(); });
      L.cache = Object.keys(j || {}).filter(id => !bans.has(id)).map(id => ({ id, n: String(j[id].n || '').slice(0, 30), xp: +j[id].xp || 0 })).sort((a, b) => b.xp - a.xp).slice(0, 50);
      L.at = Date.now(); L.wk = k; state = ''; H.save();
    } catch (e) { state = navigator.onLine ? 'err' : 'off'; }
    busy = false; draw();
  }
  async function flushDelete() {
    const L = mine(); if (!on() || !L.del || !navigator.onLine) return;
    try { const k = wkKey(); const r = await tmo(URL_ + '/lb/' + k + '/' + L.del + '.json', { method: 'DELETE' }); if (r.ok) { L.del = ''; H.save(); } } catch (e) { }
  }
  function card() {
    const L = mine();
    if (!S.acct) return `<h3>🏆 Bảng xếp hạng tuần</h3>
      <p class="muted small">Tạo tài khoản (và đồng ý điều khoản) để tự động lên bảng xếp hạng cùng những người học thật. Chỉ gửi <b>tên, XP tuần này và một mã ngẫu nhiên</b>.</p>
      <button class="termsbtn" data-act="terms">📜 Đọc điều khoản & quyền riêng tư</button>`;
    if (!L.on) return `<h3>🏆 Bảng xếp hạng tuần</h3>
      <p class="muted small">Bạn đang ở ngoài bảng. Tham gia để thi đua cùng người học thật: app gửi lên máy chủ <b>3 thông tin</b> (tên tài khoản, XP tuần này, mã ngẫu nhiên). Rời bảng bất cứ lúc nào để xoá khỏi máy chủ.</p>
      <button class="btn btn-secondary btn-full" data-act="lbJoin">🏆 Tham gia bảng xếp hạng</button>
      <button class="termsbtn" data-act="terms">📜 Đọc điều khoản & quyền riêng tư</button>`;
    const rows = (L.cache && L.wk === wkKey() ? L.cache : []).slice(0, 20);
    const youIn = rows.some(r => r.id === L.id);
    const list = rows.map((r, i) => `<div class="rank-item ${r.id === L.id ? 'me' : ''}"><div><b>${i + 1}.</b> ${r.id === L.id ? '🐼' : '🎓'} ${esc(r.n)}${r.id === L.id ? ' (bạn)' : ''}${admShow() ? ` <button class="btn btn-out btn-sm" data-act="admDel" data-id="${esc(r.id)}" data-n="${esc(r.n)}">🗑</button>` : ''}</div><b style="color:#0284C7">${r.xp} XP</b></div>`).join('')
      || '<p class="muted small center">Đang tải bảng xếp hạng…</p>';
    const note = state === 'off' ? '📴 Đang offline, hiển thị lần cập nhật gần nhất. Điểm của bạn sẽ tự gửi khi có mạng.' : state === 'ban' ? '⛔ Tên của bạn đã bị quản trị viên gỡ khỏi bảng xếp hạng. Hãy đổi tên phù hợp hơn rồi liên hệ quản trị viên.' : state === 'bad' ? '⛔ Tên tài khoản chưa phù hợp nên không hiển thị trên bảng.' : state === 'err' ? '⚠️ Chưa kết nối được máy chủ, sẽ tự thử lại.' : (L.at ? '🕒 Cập nhật lúc ' + hm(L.at) : '');
    return `<h3>🏆 Bảng xếp hạng tuần <small>người học thật</small></h3>${list}${!youIn && rows.length ? `<div class="rank-item me"><div>🐼 ${esc(S.acct ? S.acct.name : 'Bạn')} (bạn)</div><b style="color:#0284C7">${S.wk.xp || 0} XP</b></div>` : ''}
      <p class="muted small center" id="lbNote">${note}</p>${admShow() ? '<p class="small center" style="color:#B45309">👑 Chế độ quản trị (tự ẩn sau 3 phút): bấm 🗑 để xoá tên rác. <button class="btn btn-out btn-sm" data-act="admHide">Ẩn</button> <button class="btn btn-out btn-sm" data-act="admOut">Đăng xuất</button></p>' : ''}
      <div class="two"><button class="btn btn-outline" data-act="lbRefresh">🔄 Làm mới</button><button class="btn btn-outline" data-act="terms">📜 Điều khoản</button></div>
      <button class="btn btn-outline btn-full" style="color:var(--danger)" data-act="lbLeave">🚪 Rời bảng xếp hạng (xoá dữ liệu của tôi)</button>`;
  }
  function draw() { const el = $('#lbCard'); if (el) el.innerHTML = card(); }
  /* tự tham gia khi vừa tạo tài khoản (người dùng đã đồng ý điều khoản) */
  function auto() {
    const L = mine(); if (!on() || !S.acct || !(S.terms && S.terms.ok) || L.on || L.left) return;
    L.on = true; L.id = L.id || Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b => (b % 36).toString(36)).join(''); L.del = ''; H.save(); draw(); sync();
  }
  H.lb = { enabled: on, card, draw, sync, auto };

  let admN = 0, admT = 0;
  Object.assign(H.A, {
    admTap: () => { const n = Date.now(); admN = n - admT < 1500 ? admN + 1 : 1; admT = n; if (admN >= 7) { admN = 0; if (admKey()) { admArm(!admOn); draw(); return H.toast(admOn ? '👑 Đã hiện công cụ quản trị (tự ẩn sau 3 phút)' : 'Đã ẩn công cụ quản trị'); } H.modal('<h3>👑 Quản trị</h3><p class="muted small">Nhập mã quản trị (chỉ chủ app biết).</p><input id="admIn" type="password" class="search" autocomplete="off" placeholder="Mã quản trị"><button class="btn btn-primary btn-full" style="margin-top:10px" data-act="admOk">ĐĂNG NHẬP</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="closeModal">HUỶ</button>'); } },
    admOk: async () => {
      const k = ($('#admIn') || {}).value || ''; if (!k || !on()) return;
      try { const r = await tmo(URL_ + '/ban/_ok.json', { method: 'PUT', body: JSON.stringify(k) }); if (!r.ok) throw 0; localStorage.setItem(ADM, k); admArm(true); H.closeModal(); draw(); H.toast('👑 Đã vào chế độ quản trị'); }
      catch (e) { H.toast('❌ Sai mã, hoặc máy chủ chưa cài quyền quản trị'); }
    },
    admHide: () => { admArm(false); draw(); },
    admOut: () => { try { localStorage.removeItem(ADM); } catch (e) { } admArm(false); draw(); H.toast('Đã thoát chế độ quản trị'); },
    admDel: el => H.modal(`<h3>Xoá khỏi bảng?</h3><p class="muted small">Tên “<b>${esc(el.dataset.n)}</b>” sẽ bị gỡ khỏi bảng xếp hạng của mọi người và không gửi điểm lên được nữa.</p><button class="btn btn-primary btn-full" data-act="admDelOk" data-id="${esc(el.dataset.id)}">XOÁ TÊN NÀY</button><button class="btn btn-out btn-full" style="margin-top:8px" data-act="closeModal">HUỶ</button>`),
    admDelOk: async el => {
      const id = el.dataset.id, k = admKey(); if (!k || !id) return; H.closeModal();
      try {
        const r = await tmo(URL_ + '/ban/' + id + '.json', { method: 'PUT', body: JSON.stringify(k) }); if (!r.ok) throw 0;
        bans.add(id); const L = mine(); if (L.cache) L.cache = L.cache.filter(x => x.id !== id); H.save(); draw(); H.toast('🗑 Đã xoá tên khỏi bảng');
        try { await tmo(URL_ + '/lb/' + wkKey() + '/' + id + '.json', { method: 'DELETE' }); } catch (e) { }
      } catch (e) { H.toast('❌ Không xoá được (mã sai hoặc mất mạng)'); }
    },
    lbJoin: () => {
      if (!S.acct) { H.toast('Hãy tạo tài khoản trước để có tên hiển thị'); const a = $('#acctName'); if (a) a.focus(); return; }
      H.modal(`<h3>Tham gia bảng xếp hạng?</h3><p class="muted small">App sẽ gửi lên máy chủ: <b>tên “${esc(S.acct.name)}”</b>, <b>XP tuần này</b> và một <b>mã ngẫu nhiên</b>. Mọi người tham gia sẽ thấy tên và XP của bạn. Không gửi thông tin nào khác. Bạn có thể rời bảng bất cứ lúc nào để xoá khỏi máy chủ.</p>
        <button class="btn btn-secondary btn-full" data-act="lbJoinOk">ĐỒNG Ý THAM GIA</button><button class="termsbtn" data-act="terms">📜 Đọc điều khoản</button><button class="btn btn-out btn-full" data-act="closeModal">KHÔNG THAM GIA</button>`);
    },
    lbJoinOk: () => { const L = mine(); L.on = true; L.left = false; L.id = L.id || Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b => (b % 36).toString(36)).join(''); L.del = ''; H.save(); H.closeModal(); draw(); H.toast('🏆 Đã tham gia bảng xếp hạng'); sync(); },
    lbRefresh: () => { state = ''; sync(); H.toast('Đang làm mới…'); },
    lbLeave: () => H.modal(`<h3>Rời bảng xếp hạng?</h3><p class="muted small">Tên và điểm của bạn sẽ được xoá khỏi máy chủ. Tiến độ học trên máy của bạn vẫn giữ nguyên.</p><button class="btn btn-out btn-full" data-act="closeModal">Ở LẠI</button><button class="btn btn-danger btn-full" data-act="lbLeaveOk">RỜI BẢNG</button>`),
    lbLeaveOk: async () => { const L = mine(); L.del = L.id; L.on = false; L.left = true; L.cache = null; H.save(); H.closeModal(); draw(); await flushDelete(); H.toast(L.del ? '⚠️ Chưa xoá được vì không có mạng, sẽ tự xoá khi online' : '🚪 Đã rời và xoá dữ liệu khỏi máy chủ'); }
  });

  /* tự gửi điểm khi có XP mới (gộp 6 giây) và khi có mạng lại */
  let timer = null;
  const oldAdd = H.addXp; H.addXp = n => { oldAdd(n); clearTimeout(timer); timer = setTimeout(sync, 6000); };
  window.addEventListener('online', () => { flushDelete(); sync(); });
  const oldMe = H.views.me; H.views.me = function () { oldMe.apply(this, arguments); if (on()) { flushDelete(); sync(); } };
})();
