/* ===== NỘI DUNG MỚI THEO TUẦN (tự mở theo ngày) =====
 * Mỗi "đợt" mở sau 7 ngày. Từ mới được ép HIỆN pinyin 3 ngày đầu, sau đó pinyin theo cài đặt của người dùng.
 * Cập nhật sau này: chỉ cần thêm đợt mới vào DRIP bên dưới (và tăng phiên bản app).
 * Định dạng như data.js: từ "chữ|pinyin|nghĩa|emoji", câu "chữ Hán|pinyin|nghĩa|token token ...". */
const DRIP_START = '2026-12-22';   // đợt 1 mở ngày này, các đợt sau cách nhau DRIP_DAYS ngày
const DRIP_DAYS = 7, FRESH_DAYS = 3;
const DRIP = [
  { id: 'n1', title: 'Điện thoại & mạng', sub: 'Số máy, WeChat, sóng, sạc pin', ico: '📱', color: '#0EA5E9', words: [
    '流量|liúliàng|Dữ liệu di động|📊', '视频|shìpín|Video|🎥', '网络|wǎngluò|Mạng|🌐', '密码|mìmǎ|Mật khẩu|🔑', '充电|chōngdiàn|Sạc pin|🔋', '电话|diànhuà|Điện thoại / cuộc gọi|☎️',
    '号码|hàomǎ|Số (điện thoại)|🔢', '关机|guānjī|Tắt máy|⭕', '语音|yǔyīn|Tin nhắn thoại|🎙️', '照片|zhàopiàn|Ảnh|🖼️', '没电|méi diàn|Hết pin|🪫', '信号|xìnhào|Sóng|📶'
  ], sents: [
    '你的手机号码是多少？|Nǐ de shǒujī hàomǎ shì duōshao?|Số điện thoại của bạn là bao nhiêu?|你的 手机 号码 是 多少',
    '我的手机没电了。|Wǒ de shǒujī méi diàn le.|Điện thoại của tôi hết pin rồi.|我的 手机 没电 了',
    '这里没有信号。|Zhèlǐ méi yǒu xìnhào.|Ở đây không có sóng.|这里 没有 信号',
    '请发微信给我。|Qǐng fā Wēixìn gěi wǒ.|Làm ơn gửi WeChat cho tôi.|请 发 微信 给 我'
  ] },
  { id: 'n2', title: 'Ký túc xá', sub: 'Phòng ở, nước nóng, dọn dẹp', ico: '🛏️', color: '#8B5CF6', words: [
    '宿舍|sùshè|Ký túc xá|🏠', '室友|shìyǒu|Bạn cùng phòng|🧑‍🤝‍🧑', '床|chuáng|Giường|🛏️', '洗澡|xǐzǎo|Tắm|🚿', '热水|rèshuǐ|Nước nóng|♨️', '空调|kōngtiáo|Điều hòa|❄️',
    '钥匙|yàoshi|Chìa khóa|🗝️', '洗衣服|xǐ yīfu|Giặt quần áo|👕', '食堂|shítáng|Nhà ăn|🍽️', '关灯|guān dēng|Tắt đèn|💡', '太吵|tài chǎo|Ồn quá|🔊', '打扫|dǎsǎo|Dọn dẹp|🧹'
  ], sents: [
    '宿舍有热水吗？|Sùshè yǒu rèshuǐ ma?|Ký túc xá có nước nóng không?|宿舍 有 热水 吗',
    '我的钥匙在哪儿？|Wǒ de yàoshi zài nǎr?|Chìa khóa của tôi ở đâu?|我的 钥匙 在 哪儿',
    '请关灯，谢谢。|Qǐng guān dēng, xièxie.|Làm ơn tắt đèn, cảm ơn.|请 关灯 谢谢',
    '今天我打扫宿舍。|Jīntiān wǒ dǎsǎo sùshè.|Hôm nay tôi dọn ký túc xá.|今天 我 打扫 宿舍'
  ] },
  { id: 'n3', title: 'Lương & ngân hàng', sub: 'Tiền lương, thưởng, thẻ ngân hàng', ico: '💰', color: '#F59E0B', words: [
    '月薪|yuèxīn|Lương tháng|📆', '奖金|jiǎngjīn|Tiền thưởng|🎁', '加班费|jiābānfèi|Tiền tăng ca|⏱️', '银行|yínháng|Ngân hàng|🏦', '银行卡|yínhángkǎ|Thẻ ngân hàng|💳', '发工资|fā gōngzī|Phát lương|📅',
    '工资条|gōngzītiáo|Phiếu lương|🧾', '合同|hétong|Hợp đồng|📄', '扣|kòu|Khấu trừ|➖', '税|shuì|Thuế|🧮', '转账|zhuǎnzhàng|Chuyển khoản|🔁', '余额|yú\'é|Số dư|📊'
  ], sents: [
    '什么时候发工资？|Shénme shíhou fā gōngzī?|Khi nào phát lương?|什么 时候 发工资',
    '这个月有加班费吗？|Zhège yuè yǒu jiābānfèi ma?|Tháng này có tiền tăng ca không?|这个 月 有 加班费 吗',
    '我想办一张银行卡。|Wǒ xiǎng bàn yì zhāng yínhángkǎ.|Tôi muốn làm một thẻ ngân hàng.|我 想 办 一 张 银行卡',
    '请给我工资条。|Qǐng gěi wǒ gōngzītiáo.|Làm ơn cho tôi phiếu lương.|请 给 我 工资条'
  ] },
  { id: 'n4', title: 'Cơ thể & sức khỏe', sub: 'Đau ở đâu, xin nghỉ, uống thuốc', ico: '🩺', color: '#EF4444', words: [
    '头|tóu|Đầu|🙂', '肚子|dùzi|Bụng|🫃', '手|shǒu|Tay|✋', '脚|jiǎo|Bàn chân|🦶', '眼睛|yǎnjing|Mắt|👁️', '牙|yá|Răng|🦷',
    '疼|téng|Đau|😖', '感冒|gǎnmào|Cảm cúm|🤧', '咳嗽|késou|Ho|😷', '打针|dǎzhēn|Tiêm|💉', '受伤|shòushāng|Bị thương|🩹', '头晕|tóuyūn|Chóng mặt|😵'
  ], sents: [
    '我头疼。|Wǒ tóu téng.|Tôi đau đầu.|我 头 疼',
    '我肚子疼，想请假。|Wǒ dùzi téng, xiǎng qǐngjià.|Tôi đau bụng, muốn xin nghỉ.|我 肚子 疼 想 请假',
    '我发烧了。|Wǒ fāshāo le.|Tôi bị sốt rồi.|我 发烧 了',
    '你要多休息。|Nǐ yào duō xiūxi.|Bạn cần nghỉ ngơi nhiều.|你 要 多 休息'
  ] },
  { id: 'n5', title: 'Chỉ thị công việc', sub: 'Nghe lệnh, hỏi lại, làm đúng', ico: '📋', color: '#6366F1', words: [
    '开始|kāishǐ|Bắt đầu|▶️', '停|tíng|Dừng|⏹️', '确认|quèrèn|Xác nhận|✅', '小心|xiǎoxīn|Cẩn thận|⚠️', '快点|kuài diǎn|Nhanh lên|⏩', '慢点|màn diǎn|Chậm lại|🐢',
    '重做|chóngzuò|Làm lại|🔄', '完成|wánchéng|Hoàn thành|✔️', '放|fàng|Đặt / để|📦', '搬|bān|Khiêng, bê|🏋️', '听懂|tīngdǒng|Nghe hiểu|👂', '再说一遍|zài shuō yí biàn|Nói lại một lần nữa|🔁'
  ], sents: [
    '请再说一遍。|Qǐng zài shuō yí biàn.|Làm ơn nói lại một lần nữa.|请 再说一遍',
    '我听懂了。|Wǒ tīngdǒng le.|Tôi nghe hiểu rồi.|我 听懂 了',
    '小心，慢点！|Xiǎoxīn, màn diǎn!|Cẩn thận, chậm thôi!|小心 慢点',
    '请检查一下。|Qǐng jiǎnchá yíxià.|Xin kiểm tra một chút.|请 检查 一下'
  ] },
  { id: 'n6', title: 'Mua sắm online', sub: 'Đặt hàng, giao hàng, đổi trả', ico: '📦', color: '#EC4899', words: [
    '淘宝|Táobǎo|Taobao|🛍️', '快递|kuàidì|Chuyển phát nhanh|🚚', '下单|xiàdān|Đặt hàng|🛒', '退货|tuìhuò|Trả hàng|↩️', '优惠|yōuhuì|Ưu đãi|🎟️', '包邮|bāoyóu|Miễn phí ship|🚛',
    '好评|hǎopíng|Đánh giá tốt|⭐', '衣服|yīfu|Quần áo|👚', '鞋|xié|Giày|👟', '尺码|chǐmǎ|Cỡ / size|📏', '合适|héshì|Vừa / phù hợp|👌', '收货|shōuhuò|Nhận hàng|📥'
  ], sents: [
    '这件衣服多少钱？|Zhè jiàn yīfu duōshao qián?|Cái áo này bao nhiêu tiền?|这 件 衣服 多少 钱',
    '太贵了，能便宜点吗？|Tài guì le, néng piányi diǎn ma?|Đắt quá, rẻ chút được không?|太 贵 了 能 便宜 点 吗',
    '我的快递到了吗？|Wǒ de kuàidì dào le ma?|Bưu kiện của tôi đến chưa?|我的 快递 到 了 吗',
    '这双鞋尺码不合适。|Zhè shuāng xié chǐmǎ bù héshì.|Đôi giày này không vừa size.|这 双 鞋 尺码 不 合适'
  ] },
  { id: 'n7', title: 'Lễ Tết & chúc mừng', sub: 'Nghỉ lễ, về quê, chúc tụng', ico: '🧧', color: '#DC2626', words: [
    '春节|Chūnjié|Tết Nguyên đán|🧧', '过年|guònián|Ăn Tết|🎆', '放假|fàngjià|Nghỉ lễ|🏖️', '回家|huí jiā|Về nhà|🏡', '火车票|huǒchēpiào|Vé tàu|🎫', '红包|hóngbāo|Lì xì|💌',
    '礼物|lǐwù|Quà tặng|🎁', '祝|zhù|Chúc|🥂', '新年快乐|xīnnián kuàilè|Chúc mừng năm mới|🎉', '生日|shēngrì|Sinh nhật|🎂', '快乐|kuàilè|Vui vẻ|😄', '想家|xiǎng jiā|Nhớ nhà|🥺'
  ], sents: [
    '新年快乐！|Xīnnián kuàilè!|Chúc mừng năm mới!|新年快乐',
    '什么时候放假？|Shénme shíhou fàngjià?|Khi nào nghỉ lễ?|什么 时候 放假',
    '我想回家过年。|Wǒ xiǎng huí jiā guònián.|Tôi muốn về nhà ăn Tết.|我 想 回 家 过年',
    '祝你生日快乐！|Zhù nǐ shēngrì kuàilè!|Chúc bạn sinh nhật vui vẻ!|祝 你 生日 快乐'
  ] },
  { id: 'n8', title: 'Kết bạn & rủ đi chơi', sub: 'Làm quen, hẹn cuối tuần', ico: '🎉', color: '#14B8A6', words: [
    '聊天|liáotiān|Trò chuyện|🗨️', '一起|yìqǐ|Cùng nhau|👫', '约|yuē|Hẹn|🤙', '逛街|guàngjiē|Đi dạo phố|🛍️', '看电影|kàn diànyǐng|Xem phim|🎬', '唱歌|chànggē|Hát|🎤',
    '爱好|àihào|Sở thích|⭐', '有空|yǒu kòng|Rảnh|🕒', '好啊|hǎo a|Được chứ|👍', '下次|xiàcì|Lần sau|⏭️', '聚会|jùhuì|Buổi tụ họp|🥳', '加好友|jiā hǎoyǒu|Kết bạn (thêm bạn)|➕'
  ], sents: [
    '很高兴认识你！|Hěn gāoxìng rènshi nǐ!|Rất vui được quen bạn!|很 高兴 认识 你',
    '周末你有空吗？|Zhōumò nǐ yǒu kòng ma?|Cuối tuần bạn rảnh không?|周末 你 有空 吗',
    '我们一起去看电影吧。|Wǒmen yìqǐ qù kàn diànyǐng ba.|Chúng ta cùng đi xem phim nhé.|我们 一起 去 看电影 吧',
    '我可以加你微信吗？|Wǒ kěyǐ jiā nǐ Wēixìn ma?|Tôi thêm WeChat của bạn được không?|我 可以 加 你 微信 吗'
  ] }
];
/* ---- Mở nội dung theo ngày + pinyin tạm thời ---- */
Object.assign(EXTRA_PY, { '你的': 'nǐ de', '我的': 'wǒ de', '没有': 'méi yǒu', '时候': 'shíhou', '办': 'bàn', '张': 'zhāng', '多': 'duō', '一下': 'yíxià', '件': 'jiàn', '能': 'néng', '到': 'dào', '双': 'shuāng', '回': 'huí', '吧': 'ba', '加': 'jiā' });
const FRESH_PY = new Set(), FRESH_INFO = { next: 0 };
(function () {
  const [y, m, d] = DRIP_START.split('-').map(Number), now = Date.now(), DAY = 864e5;
  const oldPy = new Set(); UNITS.forEach(u => { u.words.forEach(w => oldPy.add(w.py)); u.sents.forEach(s => oldPy.add(s.py)); });
  const ev = [];
  DRIP.forEach((c, i) => {
    const rel = new Date(y, m - 1, d + i * DRIP_DAYS).getTime(), until = new Date(y, m - 1, d + i * DRIP_DAYS + FRESH_DAYS).getTime();
    if (rel > now) { ev.push(rel); return; }
    const u = unit(c.id, c.title, c.sub, c.ico, c.color, c.words, c.sents);
    u.rel = rel; u.until = until; u.isNew = until > now;
    if (u.isNew) { ev.push(until); u.words.forEach(w => { if (!oldPy.has(w.py)) FRESH_PY.add(w.py); }); u.sents.forEach(s => { if (!oldPy.has(s.py)) FRESH_PY.add(s.py); }); }
    UNITS.push(u);
  });
  FRESH_INFO.next = ev.length ? Math.min.apply(null, ev) : 0;
})();
