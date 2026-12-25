/* ===== PHÂN BIỆT TỪ ĐỒNG ÂM (từ PDF HanziType). Thêm nhóm mới: thêm dòng vào HOM.
 * Mỗi chữ: 'chữ|pinyin|nghĩa tiếng Việt|từ ví dụ' (từ ví dụ chứa chữ đó, để trống nếu không có). */
(function () {
  'use strict';
  const { $, esc, shuffle } = H;
  const HOM = [
    ['配|pèi|phối hợp, trang bị|配合', '陪|péi|đi cùng, ở bên|陪伴'],
    ['修|xiū|sửa chữa, bảo trì|修理', '休|xiū|nghỉ ngơi|休息'],
    ['检|jiǎn|kiểm tra|检查', '减|jiǎn|giảm bớt|减少'],
    ['事|shì|sự việc|事情', '是|shì|là|是不是', '室|shì|phòng|办公室'],
    ['制|zhì|chế tạo|制造', '治|zhì|xử lý, đồ gá|治具'],
    ['再|zài|lại (sắp tới)|再见', '在|zài|ở, đang|在家'],
    ['订|dìng|đặt (hàng)|订单', '定|dìng|cố định, định|固定'],
    ['线|xiàn|dây, chuyền|流水线', '现|xiàn|hiện tại|现在'],
    ['班|bān|ca làm, lớp|夜班', '般|bān|loại, kiểu|一般', '搬|bān|dọn, chuyển|搬家'],
    ['货|huò|hàng hóa|货物', '或|huò|hoặc|或者'],
    ['间|jiān|gian, khoảng|房间', '监|jiān|giám sát|监督'],
    ['做|zuò|làm|做完', '坐|zuò|ngồi|坐车', '座|zuò|chỗ ngồi|座位'],
    ['利|lì|lợi|福利', '力|lì|sức lực|努力', '历|lì|lịch|日历'],
    ['站|zhàn|trạm, ga, đứng|火车站', '占|zhàn|chiếm chỗ|占地方'],
    ['票|piào|vé, hóa đơn|车票', '漂|piào|đẹp (trong 漂亮)|漂亮'],
    ['改|gǎi|sửa đổi (thanh 3)|修改', '盖|gài|đóng dấu, đậy (thanh 4)|盖章'],
    ['全|quán|toàn bộ|全检', '权|quán|quyền hạn|权限'],
    ['修|xiū|sửa chữa|返修', '秀|xiù|xuất sắc, trình diễn|优秀']
  ].map(g => g.map(s => { const [z, p, v, e] = s.split('|'); return { z, p, v, e }; }));
  let G = null;
  H.HOM_COUNT = () => HOM.reduce((n, g) => n + g.length, 0);
  const nextQ = () => {
    const g = G.list[G.i]; if (!g) return fin();
    const o = G.q = g.it, opts = shuffle(g.grp.slice());
    const ex = o.e ? `<div class="font-zh zh md" style="text-align:center">${esc(o.e.replace(o.z, '＿'))}</div>` : '';
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quitNow">✕</button><div class="progress"><i style="width:${Math.round(G.i / G.list.length * 100)}%"></i></div><span class="muted small">${G.i + 1}/${G.list.length}</span></div>
      <div class="ov-body"><h3>Chữ nào có nghĩa “${esc(o.v)}”?</h3>${ex}<p class="muted small" style="text-align:center">Các chữ này đọc gần giống hoặc giống nhau</p>
      <div style="display:grid;gap:10px">${opts.map(x => `<button class="opt font-zh" style="font-size:26px;text-align:center" data-act="homPick" data-z="${esc(x.z)}">${esc(x.z)}</button>`).join('')}</div><div id="homRes"></div></div>`);
  };
  H.A.homPick = el => {
    if (G.done) return; G.done = 1;
    const o = G.q, ok = el.dataset.z === o.z; el.classList.add(ok ? 'ok' : 'bad');
    document.querySelectorAll('[data-act=homPick]').forEach(b => { if (b.dataset.z === o.z) b.classList.add('ok'); });
    if (ok) { G.ok++; H.addXp(3); } else H.addXp(1);
    const grp = G.list[G.i].grp;
    $('#homRes').innerHTML = `<div class="sq-gram" style="margin-top:12px">${grp.map(x => `<div><b class="font-zh">${esc(x.z)}</b> <span class="py">${H.pyH(x.p)}</span> — ${esc(x.v)}${x.e ? ' • <span class="font-zh">' + esc(x.e) + '</span>' : ''}</div>`).join('')}</div>
      <button class="btn btn-primary btn-full" data-act="homNext" style="margin-top:12px">TIẾP TỤC</button>`;
  };
  H.A.homNext = () => { G.i++; G.done = 0; nextQ(); };
  const fin = () => H.showOv(`<div class="fin"><div class="fin-ico">🔀</div><h2>Xong!</h2><p class="muted">Đúng ${G.ok}/${G.list.length} câu</p>
    <button class="btn btn-primary btn-full" data-act="homStart">LÀM LẠI</button><button class="btn btn-out btn-full" data-act="finClose">XONG</button></div>`);
  H.A.homStart = () => {
    const list = shuffle(HOM.flatMap(grp => grp.map(it => ({ it, grp }))));
    G = { list, i: 0, ok: 0, done: 0 }; nextQ();
  };
})();
