/* ===== NỘI DUNG MỚI THEO TUẦN (tự mở theo ngày) =====
 * Mỗi "đợt" mở sau 7 ngày. Từ mới được ép HIỆN pinyin 3 ngày đầu, sau đó pinyin theo cài đặt của người dùng.
 * Cập nhật sau này: chỉ cần thêm đợt mới vào DRIP bên dưới (và tăng phiên bản app).
 * Định dạng như data.js: từ "chữ|pinyin|nghĩa|emoji", câu "chữ Hán|pinyin|nghĩa|token token ...". */
const DRIP_START = '2026-12-21';   // THỨ HAI đầu tiên (0h): tuần 0. Mỗi tuần mới (0h thứ Hai) mở thêm DRIP_PER_WEEK đợt
const DRIP_ON = false;   // false = mở TOÀN BỘ đợt có sẵn ngay (không khóa theo tuần). Bật true để quay lại lịch 0h thứ Hai
const DRIP_DAYS = 7, FRESH_DAYS = 3, DRIP_PER_WEEK = 2;   // tăng DRIP_PER_WEEK để mở nhiều từ hơn mỗi tuần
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
  ] },
  { id: 'n9', title: 'Công việc & đời sống 05–06/12', sub: 'Tổng hợp từ HanziType 05–06/12', ico: '📘', color: '#0EA5E9', words: [
    '习惯|xíguàn|Thói quen; quen với|🔁', '放松|fàngsōng|Thư giãn, thả lỏng|😌', '安排|ānpái|Sắp xếp, bố trí|🗓️',
    '提醒|tíxǐng|Nhắc nhở, lưu ý|🔔', '健康|jiànkāng|Sức khỏe; khỏe mạnh|💪', '顺路|shùnlù|Tiện đường|🛣️',
    '协调|xiétiáo|Điều phối, phối hợp|🤝', '进度|jìndù|Tiến độ công việc|📊', '交班|jiāobān|Giao ca, bàn giao ca trực|🔄',
    '汇报|huìbào|Báo cáo (lên cấp trên/nhóm)|🗣️', '部门|bùmén|Bộ phận, phòng ban|🏢', '故障|gùzhàng|Sự cố, trục trặc máy móc|⚠️',
    '耗材|hàocái|Vật tư tiêu hao|📦', '治具|zhìjù|Đồ gá / Jig / Carrier|🗜️', '调试|tiáoshì|Chạy thử, hiệu chỉnh, debug thiết bị|🎛️',
    '保养|bǎoyǎng|Bảo dưỡng định kỳ (PM)|🛠️', '备件|bèijiàn|Phụ tùng thay thế (Spare parts)|⚙️'
  ], sents: [
    '虽然最近下班比较晚，但是我还是尽量每天早睡，保持身体健康。|Suīrán zuìjìn xiàbān bǐjiào wǎn, dànshì wǒ háishì jǐnliàng měitiān zǎoshuì, bǎochí shēntǐ jiànkāng.|Tuy dạo này tan ca hơi muộn, nhưng tôi vẫn cố gắng đi ngủ sớm mỗi ngày để giữ gìn sức khỏe.|虽然 最近 下班 比较 晚 但是 我 还是 尽量 每天 早睡 保持 身体 健康',
    '如果你今天顺路经过超市，就帮我买一瓶水，顺便提醒我晚上早点休息。|Rúguǒ nǐ jīntiān shùnlù jīngguò chāoshì, jiù bāng wǒ mǎi yì píng shuǐ, shùnbiàn tíxǐng wǒ wǎnshang zǎodiǎn xiūxi.|Nếu hôm nay bạn tiện đường đi qua siêu thị thì mua giúp mình một chai nước, tiện thể nhắc mình tối nay nghỉ ngơi sớm.|如果 你 今天 顺路 经过 超市 就 帮 我 买 一瓶 水 顺便 提醒 我 晚上 早点 休息',
    '为了赶上本周的交付进度，我们需要各部门提前协调，并在下午五点前确认最终方案。|Wèile gǎnshàng běn zhōu de jiāofù jìndù, wǒmen xūyào gè bùmén tíqián xiétiáo, bìng zài xiàwǔ wǔ diǎn qián què rèn zuìzhōng fāng\'àn.|Để kịp tiến độ giao hàng tuần này, chúng ta cần các bộ phận phối hợp trước và xác nhận phương án cuối cùng trước 5 giờ chiều.|为了 赶上 本 周 的 交付 进度 我们 需要 各 部门 提前 协调 并 在 下午 五 点 前 确认 最终 方案',
    '交班前请先把今天的问题整理清楚，然后向主管汇报，以免下一班出现误解。|Jiāobān qián qǐng xiān bǎ jīntiān de wèntí zhěnglǐ qīngchu, ránhòu xiàng zhǔguǎn huìbào, yǐmiǎn xià yì bān chūxiàn wùjiě.|Trước khi giao ca hãy sắp xếp rõ các vấn đề hôm nay, sau đó báo cáo với quản lý để tránh hiểu lầm ở ca sau.|交班 前 请 先 把 今天 的 问题 整理 清楚 然后 向 主管 汇报 以免 下 一班 出现 误解',
    '产线突然出现故障，工程部立刻过来调试设备，同时更换损坏的治具和备件。|Chǎnxiàn tūrán chūxiàn gùzhàng, gōngchéngbù lìkè guòlái tiáoshì shèbèi, tóngshí gēnghuàn sǔnhuài de zhìjù hé bèijiàn.|Dây chuyền đột ngột gặp sự cố, bộ phận kỹ thuật lập tức qua hiệu chỉnh thiết bị, đồng thời thay đồ gá và phụ tùng bị hỏng.|产 线 突然 出现 故障 工 程 部 立刻 过来 调试 设备 同时 更换 损坏 的 治具 和 备件',
    '只要按时完成设备保养并提前核对耗材库存，就能减少停机时间，提高生产效率。|Zhǐyào ànshí wánchéng shèbèi bǎoyǎng bìng tíqián héduì hàocái kùcún, jiù néng jiǎnshǎo tíngjī shíjiān, tígāo shēngchǎn xiàolǜ.|Chỉ cần hoàn thành bảo dưỡng thiết bị đúng hạn và kiểm tra tồn kho vật tư tiêu hao sớm thì có thể giảm thời gian dừng máy và tăng hiệu suất sản xuất.|只要 按时 完成 设备 保养 并 提前 核对 耗材 库存 就 能 减少 停机 时间 提高 生产 效率'
  ] },
  { id: 'n10', title: 'Công việc & đời sống 07–09/12', sub: 'Tổng hợp từ HanziType 07–09/12', ico: '🗒️', color: '#8B5CF6', words: [
    '作息|zuòxī|Nhịp sinh hoạt, giờ giấc nghỉ ngơi|⏰', '采购|cǎigòu|Mua hàng, thu mua, mua sắm đồ dùng|🛒', '照顾|zhàogù|Chăm sóc, quan tâm|🤲',
    '商量|shāngliang|Bàn bạc, thương lượng|💬', '沟通|gōutōng|Trao đổi, giao tiếp|🗣️', '任务|rènwu|Nhiệm vụ công việc|🎯',
    '总结|zǒngjié|Tổng kết, tóm tắt|📝', '配合|pèihé|Phối hợp, hỗ trợ nhau|🤝', '期限|qíxiàn|Thời hạn, deadline|⏳',
    '通知|tōngzhī|Thông báo|📢', '产能|chǎnnéng|Năng lực sản xuất, công suất chuyền|🏭', '良率|liánglǜ|Tỷ lệ đạt chuẩn, tỷ lệ hàng tốt (Yield)|💯',
    '报废|bàofèi|Phế phẩm, hủy bỏ hàng lỗi|🗑️', '点检|diǎnjiǎn|Kiểm tra đầu ca / kiểm tra điểm (Check sheet)|📋', '停机|tíngjī|Dừng máy, ngưng vận hành|🛑',
    '放行|fàngxíng|Cho phép xuất/chạy tiếp (Release/Pass)|✅'
  ], sents: [
    '虽然今天白天工作很忙，但是晚上回家我还是想先打扫房间，再好好充电休息。|Suīrán jīntiān báitiān gōngzuò hěn máng, dànshì wǎnshang huíjiā wǒ háishì xiǎng xiān dǎsǎo fángjiān, zài hǎohāo chōngdiàn xiūxi.|Tuy ban ngày hôm nay làm việc rất bận, nhưng tối về nhà tôi vẫn muốn quét dọn phòng trước, rồi nghỉ ngơi nạp lại năng lượng cho đàng hoàng.|虽然 今天 白天 工作 很 忙 但是 晚上 回家 我 还是 想 先 打扫 房间 再 好好 充电 休息',
    '周末我们要去采购生活用品，所以先跟你商量一下，顺便看看家里还有什么需要照顾的地方。|Zhōumò wǒmen yào qù cǎigòu shēnghuó yòngpǐn, suǒyǐ xiān gēn nǐ shāngliang yíxià, shùnbiàn kànkan jiālǐ hái yǒu shénme xūyào zhàogù de dìfang.|Cuối tuần chúng ta sẽ đi mua đồ sinh hoạt, nên trao đổi trước với bạn một chút, tiện thể xem trong nhà còn chỗ nào cần chăm lo, để ý không.|周末 我们 要 去 采购 生 活 用 品 所以 先 跟 你 商量 一下 顺便 看看 家里 还有 什么 需要 照顾 的 地方',
    '为了按时完成本周的任务，各组必须加强沟通和配合，千万别等到临近期限才匆忙总结。|Wèile ànshí wánchéng běn zhōu de rènwu, gè zǔ bìxū jiāqiáng gōutōng hé pèihé, qiānwàn bié děngdào línjìn qíxiàn cái cōngmáng zǒngjié.|Để hoàn thành nhiệm vụ tuần này đúng hạn, các nhóm phải tăng cường trao đổi và phối hợp, tuyệt đối đừng đợi sát deadline mới vội vàng tổng kết.|为了 按时 完成 本 周 的 任务 各 组 必须 加强 沟通 和 配合 千 万 别 等到 临近 期限 才 匆忙 总结',
    '一旦项目时间有调整，请立刻发通知给相关人员，这样大家才能及时重新规划工作。|Yídàn xiàngmù shíjiān yǒu tiáozhěng, qǐng lìkè fā tōngzhī gěi xiāngguān rényuán, zhèyàng dàjiā cáinéng jíshí chóngxīn guīhuà gōngzuò.|Một khi thời gian dự án có điều chỉnh, hãy lập tức gửi thông báo cho những người liên quan, như vậy mọi người mới kịp sắp xếp lại công việc.|一旦 项目 时间 有 调整 请 立刻 发 通知 给 相关 人员 这样 大家 才能 及时 重新 规划 工作',
    '开线前要先做好设备点检，如果发现异常就及时处理，避免因为停机而影响今天的产能。|Kāixiàn qián yào xiān zuòhǎo shèbèi diǎnjiǎn, rúguǒ fāxiàn yìcháng jiù jíshí chǔlǐ, bìmiǎn yīnwèi tíngjī ér yǐngxiǎng jīntiān de chǎnnéng.|Trước khi mở chuyền phải làm tốt việc kiểm tra đầu ca cho thiết bị, nếu phát hiện bất thường thì xử lý kịp thời, tránh vì dừng máy mà ảnh hưởng đến năng lực sản xuất hôm nay.|开 线 前 要 先 做好 设备 点检 如果 发 现 异 常 就 及 时 处 理 避免 因为 停机 而 影响 今天 的 产能',
    '这批物料如果良率达不到标准，就不能直接放行，必须按规定隔离并确认是否报废。|Zhè pī wùliào rúguǒ liánglǜ dábúdào biāozhǔn, jiù bùnéng zhíjiē fàngxíng, bìxū àn guīdìng gélí bìng què rèn shìfǒu bàofèi.|Lô vật liệu này nếu tỷ lệ đạt chuẩn không đủ tiêu chuẩn thì không thể cho đi tiếp trực tiếp, phải cách ly theo quy định và xác nhận có báo phế hay không.|这 批 物 料 如果 良率 达 不到 标准 就 不能 直接 放行 必须 按 规 定 隔离 并 确认 是否 报废'
  ] },
  { id: 'n11', title: 'Công việc & đời sống 09–11/12', sub: 'Tổng hợp từ HanziType 09–11/12', ico: '🧩', color: '#F59E0B', words: [
    '营养|yíngyǎng|Dinh dưỡng, chất bổ|🥗', '整理|zhěnglǐ|Sắp xếp, thu dọn gọn gàng|🧹', '联系|liánxì|Liên lạc, liên hệ|📞',
    '节省|jiéshěng|Tiết kiệm (thời gian, chi phí)|💰', '适应|shìyìng|Thích nghi, làm quen với|🌱', '缓解|huǎnjiě|Giảm bớt, xoa dịu (mệt mỏi, căng thẳng)|😌',
    '核对|héduì|Đối chiếu, kiểm tra lại số liệu|☑️', '效率|xiàolǜ|Hiệu suất, hiệu quả làm việc|⚡', '反馈|fǎnkuì|Phản hồi, báo lại ý kiến|💬',
    '批准|pīzhǔn|Phê duyệt, thông qua|✅', '责任|zérèn|Trách nhiệm|🎖️', '分工|fēngōng|Phân công công việc|👥',
    '巡检|xúnjiǎn|Kiểm tra tuần tra định kỳ trên chuyền (IPQC/Patrol)|👀', '参数|cānshù|Thông số kỹ thuật, thông số máy|🎛️', '偏差|piānchā|Sai lệch, độ lệch chuẩn|📉',
    '隔离|gélí|Cách ly (hàng lỗi / khu vực nghi ngờ)|🚧', '复测|fùcè|Đo lại, kiểm tra lại (Retest)|📏', '交接|jiāojiē|Bàn giao (ca làm việc, thiết bị, vật tư)|🔄'
  ], sents: [
    '平时多注意饮食营养并合理安排睡眠，不仅能快速适应高强度工作，还能有效缓解疲劳。|Píngshí duō zhùyì yǐnshí yíngyǎng bìng hélǐ ānpái shuìmián, bùjǐn néng kuàisù shìyìng gāo qiángdù gōngzuò, hái néng yǒuxiào huǎnjiě píláo.|Bình thường chú ý thêm dinh dưỡng ăn uống và sắp xếp giấc ngủ hợp lý, không chỉ giúp nhanh chóng thích nghi với công việc cường độ cao mà còn giảm bớt mệt mỏi hiệu quả.|平时 多 注意 饮食 营养 并 合理 安排 睡眠 不仅 能 快速 适应 高 强 度 工作 还 能 有效 缓解 疲劳',
    '出发前先把随身物品整理好，如果路上遇到堵车就提前联系家人，这样也能节省彼此等待的时间。|Chūfā qián xiān bǎ suíshēn wùpǐn zhěnglǐ hǎo, rúguǒ lùshang yùdào dǔchē jiù tíqián liánxì jiārén, zhèyàng yě néng jiéshěng bǐcǐ děngdài de shíjiān.|Trước khi xuất phát hãy sắp xếp gọn gàng đồ đạc mang theo, nếu trên đường gặp tắc xe thì liên lạc trước với người nhà, như vậy cũng tiết kiệm thời gian chờ đợi của đôi bên.|出发 前 先 把 随身 物品 整理 好 如果 路上 遇到 堵 车 就 提前 联系 家人 这样 也 能 节省 彼此 等待 的 时间',
    '只要各岗位明确分工并主动承担责任，就能大幅提高整体效率，避免反复返工。|Zhǐyào gè gǎngwèi míngquè fēngōng bìng zhǔdòng chéngdān zérèn, jiù néng dàfú tígāo zhěngtǐ xiàolǜ, bìmiǎn fǎnfù fǎngōng.|Chỉ cần các vị trí phân công rõ ràng và chủ động nhận trách nhiệm thì có thể nâng cao đáng kể hiệu suất chung, tránh phải làm đi làm lại nhiều lần.|只要 各 岗位 明确 分工 并 主动 承担 责任 就 能 大 幅 提 高 整体 效率 避免 反复 返工',
    '报表提交前请先仔细核对数据，一旦主管批准通过，就把结果及时反馈给相关部门。|Bàobiǎo tíjiāo qián qǐng xiān zǐxì héduì shùjù, yídàn zhǔguǎn pīzhǔn tōngguò, jiù bǎ jiéguǒ jíshí fǎnkuì gěi xiāngguān bùmén.|Trước khi nộp báo cáo hãy đối chiếu kỹ số liệu trước, một khi quản lý phê duyệt thông qua thì phản hồi ngay kết quả cho các bộ phận liên quan.|报 表 提交 前 请 先 仔细 核对 数据 一旦 主管 批准 通过 就 把 结果 及时 反馈 给 相关 部门',
    '巡检时如果发现设备参数出现偏差，必须立刻停机隔离异常品，并在调整后安排复测。|Xúnjiǎn shí rúguǒ fāxiàn shèbèi cānshù chūxiàn piānchā, bìxū lìkè tíngjī gélí yìchángpǐn, bìng zài tiáozhěng hòu ānpái fùcè.|Khi đi tuần tra kiểm tra nếu phát hiện thông số thiết bị xuất hiện sai lệch, phải lập tức dừng máy cách ly sản phẩm bất thường và sắp xếp đo kiểm lại sau khi hiệu chỉnh.|巡检 时 如果 发现 设备 参数 出现 偏差 必须 立刻 停机 隔离 异常 品 并 在 调整 后 安排 复测',
    '夜班与白班交接时要把异常记录写清楚，同时确认治具和备件状态，确保下一班顺利生产。|Yèbān yǔ báibān jiāojiē shí yào bǎ yìcháng jìlù xiě qīngchu, tóngshí què rèn zhìjù hé bèijiàn zhuàngtài, quèbǎo xià yì bān shùnlì shēngchǎn.|Khi ca đêm và ca ngày bàn giao phải ghi rõ lịch sử bất thường, đồng thời xác nhận tình trạng đồ gá và phụ tùng để đảm bảo ca tiếp theo sản xuất suôn sẻ.|夜 班 与 白 班 交接 时 要 把 异常 记录 写 清楚 同时 确认 治具 和 备件 状态 确保 下 一班 顺利 生产'
  ] },
  { id: 'n12', title: 'Công việc & đời sống 12–14/12', sub: 'Tổng hợp từ HanziType 12–14/12', ico: '🛠️', color: '#10B981', words: [
    '规律|guīlǜ|Quy luật; đều đặn, có quy luật|🔁', '预算|yùsuàn|Ngân sách, dự trù chi tiêu|💰', '陪伴|péibàn|Đồng hành, ở bên cạnh|👨‍👩‍👧',
    '减轻|jiǎnqīng|Làm nhẹ bớt, giảm bớt (gánh nặng)|🎈', '习惯性|xíguànxìng|Tính thói quen, mang tính quen thuộc|🧠', '充电站|chōngdiànzhàn|Trạm sạc (hoặc nơi tái tạo năng lượng)|🔌',
    '落实|luòshí|Triển khai thực tế, đưa vào thực hiện|✅', '评估|pínggū|Đánh giá, thẩm định|⚖️', '流程|liúchéng|Quy trình làm việc|➡️',
    '督促|dūcù|Đôn đốc, thúc giục|📣', '备忘|bèiwàng|Ghi nhớ, biên bản ghi nhớ|📝', '同步|tóngbù|Đồng bộ thông tin, cập nhật cùng nhau|🔄',
    '节拍|jiépāi|Nhịp chạy chuyền, thời gian chu kỳ (Cycle time)|⏱️', '换型|huànxíng|Đổi mã hàng / đổi model trên chuyền (Changeover)|🔀', '校准|jiàozhǔn|Hiệu chuẩn, cân chỉnh độ chính xác (Calibration)|📏',
    '抽检|chōujiǎn|Kiểm tra lấy mẫu ngẫu nhiên (Sampling inspection)|🔍', '防呆|fángdāi|Chống nhầm lẫn, cơ cấu chống sai thao tác (Poka-yoke)|🛡️', '复产|fùchǎn|Khôi phục sản xuất trở lại|🏭'
  ], sents: [
    '只要保持规律的作息并合理控制预算，就能减轻生活压力，从而有更多时间陪伴家人。|Zhǐyào bǎochí guīlǜ de zuòxī bìng hélǐ kòngzhì yùsuàn, jiù néng jiǎnqīng shēnghuó yālì, cóng\'ér yǒu gèng duō shíjiān péibàn jiārén.|Chỉ cần giữ nhịp sinh hoạt đều đặn và kiểm soát ngân sách hợp lý thì có thể giảm bớt áp lực cuộc sống, từ đó có nhiều thời gian ở bên gia đình hơn.|只要 保持 规律 的 作息 并 合理 控制 预算 就 能 减轻 生活 压力 从而 有 更 多 时间 陪伴 家人',
    '虽然周末天气有点冷，但是我还是习惯性早起走一走，让自己像回到充电站一样恢复精神。|Suīrán zhōumò tiānqì yǒudiǎn lěng, dànshì wǒ háishì xíguànxìng zǎoqǐ zǒu yì zǒu, ràng zìjǐ xiàng huídào chōngdiànzhàn yíyàng huīfù jīngshén.|Tuy thời tiết cuối tuần hơi lạnh, nhưng tôi vẫn theo thói quen dậy sớm đi dạo một chút, để bản thân như quay lại trạm sạc mà hồi phục tinh thần.|虽然 周末 天气 有点 冷 但是 我 还是 习惯性 早 起 走 一 走 让 自己 像 回到 充电站 一样 恢复 精神',
    '会议结束后请尽快把各项计划落实到具体流程中，同时在群里同步进展，避免后续互相督促。|Huìyì jiéshù hòu qǐng jǐnkuài bǎ gè xiàng jìhuà luòshí dào jùtǐ liúchéng zhōng, tóngshí zài qúnlǐ tóngbù jìnzhǎn, bìmiǎn hòuxù hùxiāng dūcù.|Sau khi họp xong hãy nhanh chóng đưa các kế hoạch vào quy trình cụ thể, đồng thời cập nhật đồng bộ tiến độ trong nhóm để tránh về sau phải nhắc nhở qua lại.|会议 结束 后 请 尽快 把 各项 计划 落实 到 具体 流程 中 同时 在 群 里 同步 进展 避免 后续 互相 督促',
    '在正式评估结果出来之前，先写一份备忘记录关键风险，方便大家随时核对和跟进。|Zài zhèngshì pínggū jiéguǒ chūlái zhīqián, xiān xiě yí fèn bèiwàng jìlù guānjiàn fēngxiǎn, fāngbiàn dàjiā suíshí héduì hé gēnjìn.|Trước khi có kết quả đánh giá chính thức, hãy viết trước một bản ghi nhớ lưu lại các rủi ro then chốt để mọi người tiện đối chiếu và theo dõi bất cứ lúc nào.|在 正式 评估 结果 出来 之前 先 写 一份 备忘 记录 关键 风险 方便 大家 随时 核对 和 跟进',
    '每次换型前都要完成设备校准和防呆检查，确认节拍达标后再安排抽检，这样才能顺利复产。|Měi cì huànxíng qián dōu yào wánchéng shèbèi jiàozhǔn hé fángdāi jiǎnchá, què rèn jiépāi dábiāo hòu zài ānpái chōujiǎn, zhèyàng cáinéng shùnlì fùchǎn.|Mỗi lần đổi mã hàng trước đó đều phải hoàn tất hiệu chuẩn thiết bị và kiểm tra chống nhầm, xác nhận nhịp chạy đạt chuẩn rồi mới sắp xếp kiểm tra mẫu, như vậy mới khôi phục sản xuất suôn sẻ được.|每次 换型 前 都 要 完成 设备 校准 和 防呆 检查 确认 节拍 达 标 后 再 安排 抽检 这样 才能 顺利 复产',
    '如果抽检时发现测量数据异常，应立即暂停放行并重新校准仪器，防止不良品流入下一道工序。|Rúguǒ chōujiǎn shí fāxiàn cèliáng shùjù yìcháng, yīng lìjí zàntíng fàngxíng bìng chóngxīn jiàozhǔn yíqì, fángzhǐ bùliángpǐn liúrù xià yí dào gōngxù.|Nếu khi kiểm tra mẫu phát hiện số liệu đo lường bất thường, cần lập tức tạm dừng cho qua và hiệu chuẩn lại dụng cụ, ngăn chặn hàng lỗi chảy sang công đoạn tiếp theo.|如果 抽检 时 发现 测量 数据 异常 应 立 即 暂停 放行 并 重新 校准 仪器 防止 不良 品 流入 下 一道 工序'
  ] },
  { id: 'n13', title: 'Công việc & đời sống 14–16/12', sub: 'Tổng hợp từ HanziType 14–16/12', ico: '📚', color: '#EC4899', words: [
    '坚持|jiānchí|Kiên trì, duy trì|💪', '储蓄|chǔxù|Tiết kiệm tiền, tích lũy|🐷', '分担|fēndān|San sẻ, cùng gánh vác|🤲',
    '舒适|shūshì|Thoải mái, dễ chịu|🛋️', '顺便|shùnbiàn|Tiện thể, nhân tiện|👉', '跟进|gēnjìn|Theo dõi sát sao, bám sát tiến độ|👣',
    '复盘|fùpán|Nhìn lại, rà soát sau khi làm xong (Review)|🔙', '审批|shěnpī|Xét duyệt, phê duyệt|✅', '统筹|tǒngchóu|Điều hành tổng thể, bao quát chung|🧭',
    '归档|guīdàng|Lưu trữ hồ sơ, sắp xếp vào kho lưu|🗄️', '对齐|duìqí|Thống nhất quan điểm/mục tiêu (Align)|🎯', '首件|shǒujiàn|Hàng mẫu đầu ca / đầu lô (FAI)|🥇',
    '待料|dàiliào|Chờ vật tư, thiếu nguyên liệu trên chuyền|⏳', '返工|fǎngōng|Làm lại hàng lỗi (Rework)|🔧', '追溯|zhuīsù|Truy xuất nguồn gốc (Traceability)|🔎',
    '满载|mǎnzài|Chạy đủ tải, hết công suất thiết kế|🔋', '放空|fàngkōng|Chạy không tải, xả trống|💨'
  ], sents: [
    '只要每天坚持锻炼并适当储蓄，不仅能让生活环境更舒适，还能在家里互相分担家务。|Zhǐyào měitiān jiānchí duànliàn bìng shìdàng chǔxù, bùjǐn néng ràng shēnghuó huánjìng gèng shūshì, hái néng zài jiālǐ hùxiāng fēndān jiāwù.|Chỉ cần mỗi ngày kiên trì tập luyện và tích lũy hợp lý, không chỉ giúp môi trường sống thoải mái hơn mà còn san sẻ việc nhà với nhau trong gia đình.|只要 每天 坚持 锻炼 并 适当 储蓄 不仅 能 让 生活 环境 更 舒适 还 能 在 家里 互相 分担 家务',
    '如果周末有朋友聚会，你可以顺便带点水果过去，不过记得别太晚才回家。|Rúguǒ zhōumò yǒu péngyou jùhuì, nǐ kěyǐ shùnbiàn dài diǎn shuǐguǒ guòqù, búguò jìde bié tài wǎn cái huíjiā.|Nếu cuối tuần có buổi gặp gỡ bạn bè thì bạn có thể tiện tay mang ít trái cây qua đó, nhưng nhớ đừng về nhà quá muộn.|如果 周末 有 朋友 聚会 你 可以 顺便 带 点 水果 过去 不过 记得 别 太 晚 才 回家',
    '项目上线后我们要及时复盘问题，把经验归档保存，同时和各组对齐下一阶段的跟进重点。|Xiàngmù shàngxiàn hòu wǒmen yào jíshí fùpán wèntí, bǎ jīngyàn guīdàng bǎocún, tóngshí hé gè zǔ duìqí xià yì jiēduàn de gēnjìn zhòngdiǎn.|Sau khi dự án lên sóng chúng ta cần kịp thời rà soát lại vấn đề, lưu trữ kinh nghiệm vào hồ sơ, đồng thời thống nhất với các nhóm trọng điểm theo dõi ở giai đoạn tiếp theo.|项目 上线 后 我们 要 及时 复盘 问题 把 经验 归档 保存 同时 和 各 组 对齐 下 一 阶 段 的 跟进 重点',
    '申请单提交前请先由负责人统筹核查，等审批通过后再正式执行。|Shēnqǐngdān tíjiāo qián qǐng xiān yóu fùzérén tǒngchóu héchá, děng shěnpī tōngguò hòu zài zhèngshì zhíxíng.|Trước khi nộp phiếu đề xuất hãy để người phụ trách điều phối kiểm tra tổng thể trước, đợi phê duyệt thông qua rồi mới chính thức thực hiện.|申 请 单 提交 前 请 先 由 负责人 统筹 核查 等 审批 通过 后 再 正式 执行',
    '首件确认合格后产线才能满载运行，如果遇到待料情况就要及时调整排程，尽量减少返工。|Shǒujiàn què rèn hégé hòu chǎnxiàn cáinéng mǎnzài yùnxíng, rúguǒ yùdào dàiliào qíngkuàng jiù yào jíshí tiáozhěng páichéng, jǐnliàng jiǎnshǎo fǎngōng.|Sau khi xác nhận hàng mẫu đầu đạt chuẩn thì dây chuyền mới có thể chạy đủ tải, nếu gặp tình trạng chờ vật tư thì cần điều chỉnh lịch trình kịp thời để giảm tối đa việc làm lại.|首件 确认 合格 后 产 线 才能 满载 运行 如果 遇到 待料 情况 就要 及时 调整 排 程 尽 量 减 少 返工',
    '一旦发现批次异常，必须立刻做好物料追溯并暂停放空测试，查明原因后再继续生产。|Yídàn fāxiàn pīcì yìcháng, bìxū lìkè zuòhǎo wùliào zhuīsù bìng zàntíng fàngkōng cèshì, chámíng yuányīn hòu zài jìxù shēngchǎn.|Một khi phát hiện bất thường theo lô, phải lập tức truy xuất nguồn gốc vật liệu và tạm dừng chạy thử không tải, làm rõ nguyên nhân rồi mới tiếp tục sản xuất.|一旦 发现 批次 异常 必须 立刻 做好 物 料 追溯 并 暂停 放空 测试 查明 原因 后 再 继续 生产'
  ] },
  { id: 'n14', title: 'Công việc & đời sống 16–18/12', sub: 'Tổng hợp từ HanziType 16–18/12', ico: '🔖', color: '#14B8A6', words: [
    '规律化|guīlǜhuà|Chuẩn hóa theo nề nếp, đều đặn|📅', '采购单|cǎigòudān|Danh sách mua sắm|🛒', '收纳|shōunà|Cất gọn, lưu trữ đồ đạc|🧺',
    '补觉|bǔjiào|Ngủ bù|😴', '照料|zhàoliào|Chăm sóc, săn sóc|🤲', '商议|shāngyì|Bàn bạc, thống nhất|💬',
    '复核|fùhé|Kiểm tra lại, rà soát lần hai|🔍', '沉淀|chéndiàn|Tích lũy kinh nghiệm, đúc kết|📚', '排期|páiqī|Lên lịch trình, xếp lịch|🗓️',
    '督导|dūdǎo|Giám sát, hướng dẫn đôn đốc|🧑‍🏫', '纪要|jìyào|Biên bản tóm tắt (cuộc họp)|📝', '对齐会|duìqíhuì|Cuộc họp đồng bộ mục tiêu/thông tin|👥',
    '首检|shǒujiǎn|Kiểm tra sản phẩm đầu ca/đầu lô|🥇', '缺料|quēliào|Thiếu vật tư, hụt nguyên liệu|📭', '报废率|bàofèilǜ|Tỷ lệ phế phẩm|📉',
    '防错|fángcuò|Cơ chế phòng ngừa sai sót|🛡️', '满产|mǎnchǎn|Chạy hết công suất, sản xuất tối đa|🏭', '复线|fùxiàn|Khôi phục lại dây chuyền|🔄'
  ], sents: [
    '最近换季容易犯困，所以我打算先补觉再做收纳，顺便把采购单列出来。|Zuìjìn huànjì róngyì fànkùn, suǒyǐ wǒ dǎsuàn xiān bǔjiào zài zuò shōunà, shùnbiàn bǎ cǎigòudān liè chūlái.|Dạo này giao mùa dễ buồn ngủ, nên tôi định ngủ bù trước rồi mới cất dọn đồ đạc, tiện thể lập sẵn danh sách mua sắm.|最近 换 季 容易 犯 困 所以 我 打算 先 补觉 再 做 收纳 顺便 把 采购单 列 出 来',
    '家里老人需要多照料，我们今晚一起商议一下，尽量让作息规律化。|Jiālǐ lǎorén xūyào duō zhàoliào, wǒmen jīnwǎn yìqǐ shāngyì yíxià, jǐnliàng ràng zuòxī guīlǜhuà.|Người lớn trong nhà cần được chăm sóc nhiều hơn, tối nay chúng ta cùng bàn bạc một chút, cố gắng đưa nhịp sinh hoạt vào nề nếp.|家里 老人 需要 多 照料 我们 今晚 一起 商议 一下 尽量 让 作息 规律化',
    '开完对齐会后请尽快整理纪要并更新排期，再交由负责人复核确认。|Kāiwán duìqíhuì hòu qǐng jǐnkuài zhěnglǐ jìyào bìng gēngxīn páiqī, zài jiāoyóu fùzérén fùhé què rèn.|Sau khi họp đồng bộ xong hãy nhanh chóng tổng hợp biên bản và cập nhật lịch trình, rồi chuyển cho người phụ trách kiểm tra lại để xác nhận.|开 完 对齐会 后 请 尽快 整理 纪要 并 更新 排期 再 交 由 负责人 复核 确认',
    '项目收尾阶段要做好经验沉淀，同时由各组督导跟进遗留问题。|Xiàngmù shōuwěi jiēduàn yào zuòhǎo jīngyàn chéndiàn, tóngshí yóu gè zǔ dū dǎo gēnjìn yíliú wèntí.|Giai đoạn kết thúc dự án cần làm tốt việc đúc kết kinh nghiệm, đồng thời để giám sát các nhóm bám sát các vấn đề còn tồn đọng.|项目 收 尾 阶段 要 做好 经验 沉淀 同时 由 各 组 督导 跟进 遗 留 问 题',
    '首检通过并确认防错无误后才能复线，一旦出现缺料就要立刻上报调整。|Shǒujiǎn tōngguò bìng què rèn fángcuò wúwù hòu cáinéng fùxiàn, yídàn chūxiàn quēliào jiù yào lìkè shàngbào tiáozhěng.|Kiểm tra đầu ca đạt và xác nhận cơ chế chống sai không có vấn đề mới được khôi phục dây chuyền, một khi thiếu vật tư thì phải báo cáo điều chỉnh ngay.|首检 通过 并 确认 防错 无 误 后 才能 复线 一旦 出现 缺料 就要 立刻 上报 调整',
    '维持满产的同时必须盯紧报废率，发现异常参数及时停机排查。|Wéichí mǎnchǎn de tóngshí bìxū dīngjǐn bàofèilǜ, fāxiàn yìcháng cānshù jíshí tíngjī páichá.|Vừa duy trì chạy hết công suất vừa phải bám sát tỷ lệ phế phẩm, phát hiện thông số bất thường thì dừng máy kiểm tra kịp thời.|维持 满产 的 同时 必须 盯 紧 报废率 发 现 异 常 参数 及时 停机 排 查'
  ] },
  { id: 'n15', title: 'Công việc & đời sống 19–21/12', sub: 'Tổng hợp từ HanziType 19–21/12', ico: '🎯', color: '#6366F1', words: [
    '保暖|bǎonuǎn|Giữ ấm|🧣', '采购员|cǎigòuyuán|Người đi mua sắm / phụ trách mua hàng|🛒', '晾晒|liàngshài|Phơi phóng, hong khô|☀️',
    '作息表|zuòxībiǎo|Thời gian biểu sinh hoạt|🗓️', '叮嘱|dīngzhǔ|Dặn dò kỹ lưỡng|☝️', '清淡|qīngdàn|Thanh đạm, ít dầu mỡ|🥬',
    '交办|jiāobàn|Giao việc, ủy thác thực hiện|📤', '核销|héxiāo|Đối trừ, quyết toán/thanh toán chứng từ|🧾', '台账|táizhàng|Sổ theo dõi, bảng kê hệ thống (Ledger)|📒',
    '催办|cuībàn|Thúc giục xử lý công việc|⏰', '定稿|dìnggǎo|Chốt bản thảo cuối cùng|📄', '传阅|chuányuè|Chuyển xem lần lượt (tài liệu/thông báo)|📨',
    '换料|huànliào|Đổi cuộn/lô vật liệu trên máy|🔄', '清线|qīngxiàn|Dọn sạch vật tư/sản phẩm cũ trên chuyền|🧹', '点位|diǎnwèi|Tọa độ/điểm thao tác, điểm kiểm tra|📍',
    '误判|wùpàn|Đánh giá nhầm, báo lỗi giả (False call)|❌', '锁机|suǒjī|Khóa máy tự động khi có cảnh báo|🔒', '复机|fùjī|Khởi động chạy lại máy sau khi xử lý|▶️'
  ], sents: [
    '天气转冷后记得多穿衣保暖，饮食尽量清淡一些，晚上按作息表休息，出门前别忘了把刚晾晒好的衣物收进屋。|Tiānqì zhuǎn lěng hòu jìde duō chuānyī bǎonuǎn, yǐnshí jǐnliàng qīngdàn yìxiē, wǎnshang àn zuòxībiǎo xiūxi, chūmén qián bié wàngle bǎ gāng liàngshài hǎo de yīwù shōu jìn wū.|Trời trở lạnh thì nhớ mặc thêm đồ giữ ấm, ăn uống cố gắng thanh đạm một chút, tối nghỉ ngơi theo thời gian biểu, trước khi ra ngoài đừng quên cất quần áo vừa phơi vào nhà.|天气 转 冷 后 记得 多 穿 衣 保暖 饮食 尽量 清淡 一些 晚上 按 作息表 休息 出 门前 别 忘 了 把 刚 晾晒 好 的 衣物 收 进屋',
    '临出门前家人又叮嘱了几句，让我顺便问问采购员本周的日用品清单有没有漏记。|Lín chūmén qián jiārén yòu dīngzhǔ le jǐ jù, ràng wǒ shùnbiàn wènwen cǎigòuyuán běn zhōu de rìyòngpǐn qīngdān yǒuméiyǒu lòujì.|Trước lúc ra khỏi cửa người nhà lại dặn dò thêm vài câu, bảo tôi tiện thể hỏi nhân viên mua hàng xem danh sách đồ dùng tuần này có ghi thiếu gì không.|临 出 门前 家人 又 叮嘱 了 几句 让 我 顺便 问问 采购员 本 周 的 日 用 品 清单 有没有 漏 记',
    '交办下来的材料先做台账登记并传阅确认，等定稿后再提交财务核销，别忘了对超时项及时催办。|Jiāobàn xiàlái de cáiliào xiān zuò táizhàng dēngjì bìng chuányuè què rèn, děng dìnggǎo hòu zài tíjiāo cáiwù héxiāo, bié wàngle duì chāoshí xiàng jíshí cuī bàn.|Tài liệu được giao xuống hãy lập sổ theo dõi và chuyển xem xác nhận trước, đợi chốt bản thảo rồi mới nộp kế toán đối trừ, đừng quên đôn đốc kịp thời các mục trễ hạn.|交办 下来 的 材料 先 做 台账 登记 并 传阅 确认 等 定稿 后 再 提交 财务 核销 别 忘 了 对 超 时 项 及时 催办',
    '换料前必须先完成清线并核对点位，如果出现误判导致锁机，查明原因并解除报警后才能复机。|Huànliào qián bìxū xiān wánchéng qīngxiàn bìng héduì diǎnwèi, rúguǒ chūxiàn wùpàn dǎozhì suǒjī, chámíng yuányīn bìng jiěchú bàojǐng hòu cáinéng fùjī.|Trước khi đổi vật liệu phải hoàn tất dọn chuyền và đối chiếu điểm thao tác trước, nếu xảy ra báo lỗi giả dẫn đến khóa máy thì làm rõ nguyên nhân và xóa cảnh báo xong mới được mở lại máy.|换料 前 必须 先 完成 清线 并 核对 点位 如果 出现 误判 导致 锁机 查明 原因 并 解除 报 警 后 才能 复机',
    '为了减少误判造成的停机损失，班组要定期更新点位台账，并在每次清线后复核换料记录。|Wèile jiǎnshǎo wùpàn zàochéng de tíngjī sǔnshī, bānzǔ yào dìngqī gēngxīn diǎnwèi táizhàng, bìng zài měi cì qīngxiàn hòu fùhé huànliào jìlù.|Để giảm thiệt hại dừng máy do đánh giá nhầm, tổ sản xuất cần cập nhật sổ điểm định kỳ và kiểm tra lại nhật ký đổi vật liệu sau mỗi lần dọn chuyền.|为了 减少 误判 造成 的 停机 损失 班 组 要 定期 更新 点位 台账 并 在 每次 清线 后 复核 换料 记录'
  ] },
  { id: 'n16', title: 'Công việc & đời sống 20–22/12', sub: 'Tổng hợp từ HanziType 20–22/12', ico: '🏷️', color: '#F97316', words: [
    '保暖衣|bǎonuǎnyī|Áo giữ nhiệt|👕', '备餐|bèicān|Chuẩn bị bữa ăn trước|🍱', '通风|tōngfēng|Thông gió, mở cửa cho thoáng|🪟',
    '记账|jìzhàng|Ghi chép chi tiêu|📒', '早睡|zǎoshuì|Đi ngủ sớm|😴', '添衣|tiānyī|Mặc thêm áo|🧥',
    '周报|zhōubào|Báo cáo tuần|📰', '立项|lìxiàng|Lập dự án, duyệt đề tài mới|🚀', '交底|jiāodǐ|Quán triệt kỹ thuật / bàn giao chi tiết đầu việc|🗣️',
    '核查|héchá|Kiểm tra xác minh lại|🔍', '留痕|liúhén|Lưu vết, lưu bằng chứng hồ sơ|👣', '签字|qiānzì|Ký tên xác nhận|✍️',
    '调机|tiáojī|Căn chỉnh máy móc (Setup/Tune)|🎛️', '治具码|zhìjùmǎ|Mã đồ gá / mã Jig|🔢', '首件单|shǒujiàndān|Phiếu xác nhận hàng mẫu đầu (FAI sheet)|📋',
    '卡料|kǎliào|Kẹt vật liệu trong máy|⛔', '报警码|bàojǐngmǎ|Mã lỗi cảnh báo (Alarm code)|🚨', '复检|fùjiǎn|Kiểm tra lại lần hai|🔁'
  ], sents: [
    '今天降温比较明显，出门记得添衣和穿保暖衣，晚上回来先给房间通风，再简单备餐。|Jīntiān jiàngwēn bǐjiào míngxiǎn, chūmén jìde tiānyī hé chuān bǎonuǎnyī, wǎnshang huílái xiān gěi fángjiān tōngfēng, zài jiǎndān bèicān.|Hôm nay nhiệt độ giảm khá rõ, ra ngoài nhớ mặc thêm áo và áo giữ nhiệt, tối về nhà thì mở thông gió cho phòng trước rồi hãy chuẩn bị bữa ăn đơn giản.|今天 降 温 比较 明显 出门 记得 添衣 和 穿 保暖衣 晚上 回来 先 给 房间 通风 再 简单 备餐',
    '如果每天坚持记账并尽量早睡，不仅能看清开销去向，第二天精神也会好很多。|Rúguǒ měitiān jiānchí jìzhàng bìng jǐnliàng zǎoshuì, bùjǐn néng kànqīng kāixiāo qùxiàng, dì èr tiān jīngshén yě huì hǎo hěnduō.|Nếu mỗi ngày kiên trì ghi chép chi tiêu và cố gắng đi ngủ sớm thì không chỉ nắm rõ tiền đi đâu mà tinh thần hôm sau cũng tốt hơn nhiều.|如果 每天 坚持 记账 并 尽量 早睡 不仅 能 看清 开 销 去向 第二天 精神 也 会 好 很多',
    '新项目立项后要先开会交底，把关键节点核查清楚并做好留痕，最后由主管签字确认。|Xīn xiàngmù lìxiàng hòu yào xiān kāihuì jiāodǐ, bǎ guānjiàn jiédiǎn héchá qīngchu bìng zuòhǎo liúhén, zuìhòu yóu zhǔguǎn qiānzì què rèn.|Sau khi lập dự án mới cần họp quán triệt chi tiết trước, kiểm tra rõ các mốc quan trọng và lưu vết hồ sơ, cuối cùng do quản lý ký tên xác nhận.|新 项目 立项 后 要 先 开会 交底 把 关键 节点 核查 清楚 并 做好 留痕 最后 由 主管 签字 确认',
    '提交周报前请把本周的异常数据再核查一遍，这样既方便领导决策，也避免后续沟通反复。|Tíjiāo zhōubào qián qǐng bǎ běn zhōu de yìcháng shùjù zài héchá yíbiàn, zhèyàng jì fāngbiàn lǐngdǎo juécè, yě bìmiǎn hòuxù gōutōng fǎnfù.|Trước khi nộp báo cáo tuần hãy kiểm tra lại các số liệu bất thường trong tuần một lần nữa, như vậy vừa tiện cho cấp trên quyết định vừa tránh trao đổi qua lại nhiều lần về sau.|提交 周报 前 请 把 本 周 的 异常 数据 再 核查 一遍 这样 既 方便 领导 决策 也 避免 后续 沟通 反复',
    '开线调机时要先核对治具码并填写首件单，如果出现卡料或异常报警码，必须处理完并复检合格才能继续。|Kāixiàn tiáojī shí yào xiān héduì zhìjùmǎ bìng tiánxiě shǒujiàndān, rúguǒ chūxiàn kǎliào huò yìcháng bàojǐngmǎ, bìxū chǔlǐ wán bìng fùjiǎn hégé cáinéng jìxù.|Khi mở chuyền căn chỉnh máy phải đối chiếu mã đồ gá và điền phiếu hàng mẫu đầu trước, nếu xảy ra kẹt vật liệu hoặc mã lỗi cảnh báo bất thường thì phải xử lý xong và kiểm tra lại đạt chuẩn mới được chạy tiếp.|开 线 调机 时 要 先 核对 治具码 并 填写 首件单 如果 出现 卡料 或 异常 报警码 必须 处理 完 并 复检 合格 才能 继续',
    '每次解决卡料问题后都要记录报警码，方便下一班技术员快速对照并复检设备状态。|Měi cì jiějué kǎliào wèntí hòu dōu yào jìlù bàojǐngmǎ, fāngbiàn xià yì bān jìshùyuán kuàisù duìzhào bìng fùjiǎn shèbèi zhuàngtài.|Sau mỗi lần xử lý sự cố kẹt vật liệu đều phải ghi lại mã cảnh báo, giúp kỹ thuật viên ca sau đối chiếu nhanh và kiểm tra lại tình trạng thiết bị.|每次 解决 卡料 问题 后 都 要 记录 报警码 方便 下 一班 技 术 员 快速 对照 并 复检 设备 状态'
  ] },
  { id: 'n17', title: 'Bổ sung: Sinh hoạt & an toàn', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🧤', color: '#0EA5E9', words: [
    '洗衣液|xǐyīyè|Nước giặt|🧴', '晾衣架|liàngyījià|Giá phơi đồ|👕', '垃圾袋|lājīdài|Túi rác|🗑️',
    '拖鞋|tuōxié|Dép đi trong nhà|🩴', '雨伞|yǔsǎn|Cái ô, cái dù|☂️', '充电宝|chōngdiànbǎo|Sạc dự phòng|🔋',
    '日程|rìchéng|Lịch trình|📅', '附件|fùjiàn|Tệp đính kèm|📎', '转发|zhuǎnfā|Chuyển tiếp|↪️',
    '会议室|huìyìshì|Phòng họp|🏢', '预约|yùyuē|Đặt lịch hẹn|📞', '手套|shǒutào|Găng tay|🧤',
    '口罩|kǒuzhào|Khẩu trang|😷', '护目镜|hùmùjìng|Kính bảo hộ|🥽', '耳塞|ěrsāi|Nút tai chống ồn|👂',
    '防滑鞋|fánghuáxié|Giày chống trơn|🥾'
  ], sents: [
    '进车间前请先戴好安全帽和口罩，再检查手套有没有破。|Jìn chējiān qián qǐng xiān dài hǎo ānquánmào hé kǒuzhào, zài jiǎnchá shǒutào yǒuméiyǒu pò.|Trước khi vào xưởng hãy đội mũ bảo hộ và đeo khẩu trang, rồi kiểm tra găng tay có bị rách không.|进 车间 前 请 先 戴 好 安全帽 和 口罩 再 检查 手套 有没有 破', '我把明天的日程转发给你了，请看一下附件。|Wǒ bǎ míngtiān de rìchéng zhuǎnfā gěi nǐ le, qǐng kàn yíxià fùjiàn.|Mình đã chuyển tiếp lịch trình ngày mai cho bạn, bạn xem tệp đính kèm nhé.|我 把 明天 的 日程 转发 给 你 了 请 看 一下 附件', '会议室已经预约好了，开会前我会再提醒大家。|Huìyìshì yǐjīng yùyuē hǎo le, kāihuì qián wǒ huì zài tíxǐng dàjiā.|Phòng họp đã đặt xong, trước khi họp mình sẽ nhắc mọi người lần nữa.|会议室 已经 预约 好 了 开会 前 我 会 再 提醒 大家',
    '外面下雨了，出门别忘了带雨伞和充电宝。|Wàimiàn xiàyǔ le, chūmén bié wàng le dài yǔsǎn hé chōngdiànbǎo.|Bên ngoài đang mưa, ra ngoài đừng quên mang ô và sạc dự phòng.|外面 下雨 了 出门 别 忘 了 带 雨伞 和 充电宝', '回宿舍先换拖鞋，再把洗好的衣服挂到晾衣架上。|Huí sùshè xiān huàn tuōxié, zài bǎ xǐ hǎo de yīfu guà dào liàngyījià shàng.|Về ký túc xá thì đổi dép trước, rồi phơi quần áo đã giặt lên giá.|回 宿舍 先 换 拖鞋 再 把 洗 好 的 衣服 挂 到 晾衣架 上', '车间噪音很大，请大家戴上耳塞和护目镜。|Chējiān zàoyīn hěndà, qǐng dàjiā dài shàng ěrsāi hé hùmùjìng.|Xưởng rất ồn, mọi người hãy đeo nút tai và kính bảo hộ.|车间 噪音 很大 请 大家 戴 上 耳塞 和 护目镜'
  ] },
  { id: 'n18', title: 'Bổ sung: Ăn uống & chấm công', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🍱', color: '#8B5CF6', words: [
    '早餐|zǎocān|Bữa sáng|🍳', '外卖|wàimài|Đồ ăn giao tận nơi|🛵', '饭盒|fànhé|Hộp cơm|🍱',
    '筷子|kuàizi|Đũa|🥢', '矿泉水|kuàngquánshuǐ|Nước khoáng|💧', '考勤|kǎoqín|Chấm công|✅',
    '调休|diàoxiū|Nghỉ bù|🔄', '出差|chūchāi|Đi công tác|✈️', '流水线|liúshuǐxiàn|Dây chuyền sản xuất|🏭',
    '班组长|bānzǔzhǎng|Tổ trưởng|👷', '交接班|jiāojiēbān|Giao ca|🤝', '夜班|yèbān|Ca đêm|🌙',
    '产量|chǎnliàng|Sản lượng|📊', '工位|gōngwèi|Vị trí làm việc|📍', '午休|wǔxiū|Nghỉ trưa|😴',
    '工牌|gōngpái|Thẻ nhân viên|🪪'
  ], sents: [
    '今天我在食堂吃了早餐，还带了饭盒和矿泉水上班。|Jīntiān wǒ zài shítáng chī le zǎocān, hái dài le fànhé hé kuàngquánshuǐ shàngbān.|Hôm nay mình ăn sáng ở căng tin, còn mang cả hộp cơm và nước khoáng đi làm.|今天 我 在 食堂 吃 了 早餐 还 带 了 饭盒 和 矿泉水 上班', '上班前别忘了打卡，不然考勤会出问题。|Shàngbān qián bié wàng le dǎkǎ, bùrán kǎoqín huì chū wèntí.|Trước khi vào làm đừng quên bấm thẻ, nếu không chấm công sẽ có vấn đề.|上班 前 别 忘 了 打卡 不然 考勤 会 出 问题', '如果要请假，请提前告诉班组长。|Rúguǒ yào qǐngjià, qǐng tíqián gàosù bānzǔzhǎng.|Nếu cần xin nghỉ, hãy báo trước cho tổ trưởng.|如果 要 请假 请 提前 告诉 班组长',
    '这个月加班比较多，加班费会在下个月发。|Zhège yuè jiābān bǐjiào duō, jiābānfèi huì zài xià gè yuè fā.|Tháng này tăng ca khá nhiều, tiền tăng ca sẽ được trả vào tháng sau.|这个 月 加班 比较 多 加班费 会 在 下 个 月 发', '夜班同事下班前要和白班同事交接班，说明今天的产量。|Yèbān tóngshì xiàbān qián yào hé bái bān tóngshì jiāojiēbān, shuōmíng jīntiān de chǎnliàng.|Đồng nghiệp ca đêm trước khi tan ca phải giao ca cho ca ngày và nói rõ sản lượng hôm nay.|夜班 同事 下班 前 要 和 白 班 同事 交接班 说明 今天 的 产量', '下周我要出差，回来以后再申请调休。|Xià zhōu wǒ yào chūchāi, huílái yǐhòu zài shēnqǐng diàoxiū.|Tuần sau mình đi công tác, về rồi sẽ xin nghỉ bù.|下 周 我 要 出差 回来 以后 再 申请 调休'
  ] },
  { id: 'n19', title: 'Bổ sung: Đi lại & đơn hàng', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🚌', color: '#F59E0B', words: [
    '地铁站|dìtiězhàn|Ga tàu điện ngầm|🚇', '堵车|dǔchē|Tắc đường|🚗', '电动车|diàndòngchē|Xe điện|🛵',
    '红绿灯|hónglǜdēng|Đèn giao thông|🚦', '报销|bàoxiāo|Thanh toán lại chi phí|🧾', '报价|bàojià|Báo giá|💲',
    '订单|dìngdān|Đơn hàng|📝', '客户|kèhù|Khách hàng|🤵', '原材料|yuáncáiliào|Nguyên vật liệu|🪵',
    '成品|chéngpǐn|Thành phẩm|🎁', '半成品|bànchéngpǐn|Bán thành phẩm|🧩', '仓库|cāngkù|Kho|🏚️',
    '库存|kùcún|Hàng tồn kho|📦', '出货|chūhuò|Xuất hàng|🚚', '物流|wùliú|Vận chuyển, logistics|🌐'
  ], sents: [
    '早上堵车很严重，我坐公交车到了地铁站才没迟到。|Zǎoshang dǔchē hěn yánzhòng, wǒ zuò gōngjiāochē dào le dìtiězhàn cái méi chídào.|Sáng nay tắc đường rất nặng, mình đi xe buýt đến ga tàu điện mới không bị muộn.|早上 堵车 很 严重 我 坐 公交车 到 了 地铁站 才 没 迟到', '骑电动车一定要戴头盔，过红绿灯时也要小心。|Qí diàndòngchē yídìng yào dài tóukuī, guò hónglǜdēng shí yě yào xiǎoxīn.|Đi xe điện nhất định phải đội mũ bảo hiểm, qua đèn giao thông cũng phải cẩn thận.|骑 电动车 一定 要 戴 头盔 过 红绿灯 时 也 要 小心', '客户今天确认了报价，下午会把订单发过来。|Kèhù jīntiān quèrèn le bàojià, xiàwǔ huì bǎ dìngdān fā guò lái.|Hôm nay khách hàng đã xác nhận báo giá, chiều sẽ gửi đơn hàng sang.|客户 今天 确认 了 报价 下午 会 把 订单 发 过 来',
    '出差的发票要在月底前交给财务报销。|Chūchāi de fāpiào yào zài yuèdǐ qián jiāogěi cáiwù bàoxiāo.|Hóa đơn đi công tác phải nộp cho kế toán trước cuối tháng để thanh toán.|出差 的 发票 要 在 月底 前 交给 财务 报销', '仓库里原材料的库存不多了，请尽快安排采购。|Cāngkù lǐ yuáncáiliào de kùcún bù duō le, qǐng jǐnkuài ānpái cǎigòu.|Tồn kho nguyên vật liệu trong kho không còn nhiều, hãy sắp xếp mua hàng sớm.|仓库 里 原材料 的 库存 不 多 了 请 尽快 安排 采购', '成品和半成品要分开放，出货前再核对一次数量。|Chéngpǐn hé bànchéngpǐn yào fēn kāifàng, chūhuò qián zài héduì yīcì shùliàng.|Thành phẩm và bán thành phẩm phải để riêng, trước khi xuất hàng đối chiếu lại số lượng một lần nữa.|成品 和 半成品 要 分 开放 出货 前 再 核对 一次 数量'
  ] },
  { id: 'n20', title: 'Bổ sung: Sức khỏe & bảo dưỡng', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🩺', color: '#10B981', words: [
    '体检|tǐjiǎn|Khám sức khỏe|🩺', '感冒药|gǎnmàoyào|Thuốc cảm|💊', '药店|yàodiàn|Hiệu thuốc|🏪',
    '休养|xiūyǎng|Tĩnh dưỡng|🛌', '培训|péixùn|Đào tạo|🧑‍🏫', '考核|kǎohé|Đánh giá, sát hạch|📝',
    '晋升|jìnshēng|Thăng chức|📈', '绩效|jìxiào|Hiệu suất công việc|🎯', '福利|fúlì|Phúc lợi|🎁',
    '试用期|shìyòngqī|Thời gian thử việc|⏳', '润滑油|rùnhuáyóu|Dầu bôi trơn|🛢️', '量具|liángjù|Dụng cụ đo|📏',
    '公差|gōngchā|Dung sai|↔️', '病假|bìngjià|Nghỉ ốm|🤒', '挂号|guàhào|Đăng ký khám bệnh|🏥',
    '退烧|tuìshāo|Hạ sốt|🌡️'
  ], sents: [
    '我昨晚发烧又咳嗽，今天去药店买了感冒药。|Wǒ zuówǎn fāshāo yòu késou, jīntiān qù yàodiàn mǎi le gǎnmàoyào.|Tối qua mình bị sốt lại còn ho, hôm nay ra hiệu thuốc mua thuốc cảm.|我 昨晚 发烧 又 咳嗽 今天 去 药店 买 了 感冒药', '公司每年都会安排体检，这也是员工福利的一部分。|Gōngsī měinián dōu huì ānpái tǐjiǎn, zhè yě shì yuángōng fúlì de yībùfèn.|Công ty mỗi năm đều sắp xếp khám sức khỏe, đây cũng là một phần phúc lợi của nhân viên.|公司 每年 都 会 安排 体检 这 也 是 员工 福利 的 一部分', '新员工在试用期要参加培训，期满后还有考核。|Xīn yuángōng zài shìyòngqī yào cānjiā péixùn, qīmǎn hòu háiyǒu kǎohé.|Nhân viên mới trong thời gian thử việc phải tham gia đào tạo, hết hạn còn có đợt đánh giá.|新 员工 在 试用期 要 参加 培训 期满 后 还有 考核',
    '绩效好的同事有机会晋升。|Jìxiào hǎo de tóngshì yǒu jīhuì jìnshēng.|Đồng nghiệp có hiệu suất tốt sẽ có cơ hội thăng chức.|绩效 好 的 同事 有 机会 晋升', '每天开机前先点检，再给设备加润滑油做保养。|Měitiān kāijī qián xiān diǎnjiǎn, zài gěi shèbèi jiā rùnhuáyóu zuò bǎoyǎng.|Mỗi ngày trước khi mở máy phải kiểm tra trước, rồi tra dầu bôi trơn cho thiết bị để bảo dưỡng.|每天 开机 前 先 点检 再 给 设备 加 润滑油 做 保养', '量具要定期校准，不然测出来的公差可能不准。|Liángjù yào dìngqī jiàozhǔn, bùrán cè chūlái de gōngchā kěnéng bùzhǔn.|Dụng cụ đo phải hiệu chuẩn định kỳ, nếu không dung sai đo được có thể không chính xác.|量具 要 定期 校准 不然 测 出来 的 公差 可能 不准'
  ] },
  { id: 'n21', title: 'Bổ sung: Nhà ở & tiến độ', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🏠', color: '#EC4899', words: [
    '房租|fángzū|Tiền thuê nhà|🏠', '水电费|shuǐdiànfèi|Tiền điện nước|💡', '房东|fángdōng|Chủ nhà|🔑',
    '搬家|bānjiā|Chuyển nhà|🚚', '洗衣机|xǐyījī|Máy giặt|🧺', '方案|fāngàn|Phương án|📋',
    '截止|jiézhǐ|Hết hạn, chốt|⏰', '优先|yōuxiān|Ưu tiên|🥇', '不良品|bùliángpǐn|Hàng lỗi|❌',
    '批次|pīcì|Lô hàng|📦', '押金|yājīn|Tiền đặt cọc|💰', '合租|hézū|Ở ghép|👥',
    '物业|wùyè|Ban quản lý tòa nhà|🏢', '门禁|ménjìn|Kiểm soát ra vào|🚪', '电梯|diàntī|Thang máy|🛗'
  ], sents: [
    '这个月的房租和水电费要在五号以前交给房东。|Zhège yuè de fángzū hé shuǐdiànfèi yào zài wǔ hào yǐqián jiāogěi fángdōng.|Tiền thuê nhà và tiền điện nước tháng này phải nộp cho chủ nhà trước ngày mùng 5.|这个 月 的 房租 和 水电费 要 在 五 号 以前 交给 房东', '我们下周搬家，洗衣机和空调都要先拆下来。|Wǒmen xià zhōu bānjiā, xǐyījī hé kōngtiáo dōu yào xiān chāi xià lái.|Tuần sau chúng mình chuyển nhà, máy giặt và điều hòa đều phải tháo xuống trước.|我们 下 周 搬家 洗衣机 和 空调 都 要 先 拆 下 来', '请你今天先汇报一下项目的进度，再把总结发给我。|Qǐng nǐ jīntiān xiān huìbào yíxià xiàngmù de jìndù, zài bǎ zǒngjié fāgěi wǒ.|Hôm nay bạn hãy báo cáo tiến độ dự án trước, rồi gửi bản tổng kết cho mình.|请 你 今天 先 汇报 一下 项目 的 进度 再 把 总结 发给 我',
    '这个方案的截止时间是周五，请大家优先处理。|Zhège fāngàn de jiézhǐ shíjiān shì zhōu wǔ, qǐng dàjiā yōuxiān chǔlǐ.|Hạn chót của phương án này là thứ Sáu, mọi người hãy ưu tiên xử lý.|这个 方案 的 截止 时间 是 周 五 请 大家 优先 处理', '发现不良品要马上隔离，不能混进合格品里。|Fāxiàn bùliángpǐn yào mǎshàng gélí, bùnéng hùn jìn hégépǐn lǐ.|Phát hiện hàng lỗi phải cách ly ngay, không được lẫn vào hàng đạt.|发现 不良品 要 马上 隔离 不能 混 进 合格品 里', '这个批次的产品需要返工，严重的就报废，并且要能追溯原因。|Zhège pīcì de chǎnpǐn xūyào fǎngōng, yánzhòng de jiù bàofèi, bìngqiě yào néng zhuīsù yuányīn.|Lô sản phẩm này cần làm lại, cái nào nặng thì hủy, và phải truy xuất được nguyên nhân.|这个 批次 的 产品 需要 返工 严重 的 就 报废 并且 要 能 追溯 原因'
  ] },
  { id: 'n22', title: 'Bổ sung: Thời tiết & email', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '⛈️', color: '#14B8A6', words: [
    '雨衣|yǔyī|Áo mưa|🧥', '天气预报|tiānqìyùbào|Dự báo thời tiết|🌦️', '台风|táifēng|Bão|🌀',
    '潮湿|cháoshī|Ẩm ướt|💦', '凉快|liángkuai|Mát mẻ|🍃', '回复|huífù|Trả lời, phản hồi|↩️',
    '抄送|chāosòng|Gửi CC|📧', '会议纪要|huìyìjìyào|Biên bản họp|📝', '议题|yìtí|Chủ đề thảo luận|💬',
    '静电|jìngdiàn|Tĩnh điện|⚡', '防尘|fángchén|Chống bụi|😷', '焊接|hànjiē|Hàn|🔥',
    '扭矩|niǔjǔ|Mô-men xoắn|🔩', '夹具|jiājù|Đồ gá kẹp|🗜️', '闷热|mēnrè|Oi bức|🥵',
    '雾|wù|Sương mù|🌫️'
  ], sents: [
    '天气预报说明天有台风，下雨时记得穿雨衣。|Tiānqìyùbào shuō míngtiān yǒu táifēng, xiàyǔ shí jìde chuān yǔyī.|Dự báo thời tiết nói ngày mai có bão, lúc mưa nhớ mặc áo mưa.|天气预报 说 明天 有 台风 下雨 时 记得 穿 雨衣', '这几天天气很潮湿，今天终于凉快了一点。|Zhè jǐtiān tiānqì hěn cháoshī, jīntiān zhōngyú liángkuai le yìdiǎn.|Mấy hôm nay thời tiết rất ẩm ướt, hôm nay cuối cùng cũng mát hơn một chút.|这 几天 天气 很 潮湿 今天 终于 凉快 了 一点', '我已经回复了客户的邮件，也抄送给了经理。|Wǒ yǐjīng huífù le kèhù de yóujiàn, yě chāosòng gěi le jīnglǐ.|Mình đã trả lời email của khách hàng, đồng thời gửi CC cho quản lý.|我 已经 回复 了 客户 的 邮件 也 抄送 给 了 经理',
    '会议纪要发出后，请大家确认今天的议题有没有遗漏。|Huìyìjìyào fāchū hòu, qǐng dàjiā quèrèn jīntiān de yìtí yǒuméiyǒu yílòu.|Sau khi gửi biên bản họp, mời mọi người xác nhận các chủ đề hôm nay có sót gì không.|会议纪要 发出 后 请 大家 确认 今天 的 议题 有没有 遗漏', '进入防尘区前要先消除静电。|Jìnrù fángchén qū qián yào xiān xiāochú jìngdiàn.|Trước khi vào khu chống bụi phải xử lý tĩnh điện trước.|进入 防尘 区 前 要 先 消除 静电', '焊接前先用夹具固定好，螺丝的扭矩要按标准来拧。|Hànjiē qián xiān yòng jiājù gùdìng hǎo, luósī de niǔjǔ yào àn biāozhǔn lái níng.|Trước khi hàn phải cố định bằng đồ gá kẹp, mô-men xoắn của ốc vít phải siết đúng tiêu chuẩn.|焊接 前 先 用 夹具 固定 好 螺丝 的 扭矩 要 按 标准 来 拧'
  ] },
  { id: 'n23', title: 'Bổ sung: Quan hệ & đổi chuyền', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '🎁', color: '#6366F1', words: [
    '邀请|yāoqǐng|Mời|💌', '请客|qǐngkè|Mời ăn|🍽️', '祝福|zhùfú|Lời chúc|🎊',
    '经理|jīnglǐ|Quản lý|👔', '合作|hézuò|Hợp tác|🤝', '开机|kāijī|Mở máy|▶️',
    '换线|huànxiàn|Đổi chuyền|🔀', '试产|shìchǎn|Sản xuất thử|🧪', '首次|shǒucì|Lần đầu|1️⃣',
    '聚餐|jùcān|Liên hoan|🍲', '干杯|gānbēi|Cạn ly|🍻', '迟到|chídào|Đến muộn|⏰',
    '道歉|dàoqiàn|Xin lỗi|🙇', '感谢|gǎnxiè|Cảm ơn|🙏', '客气|kèqi|Khách sáo|😊'
  ], sents: [
    '明天是同事的生日，大家准备了礼物和红包给他送祝福。|Míngtiān shì tóngshì de shēngrì, dàjiā zhǔnbèi le lǐwù hé hóngbāo gěi tā sòng zhùfú.|Ngày mai là sinh nhật đồng nghiệp, mọi người chuẩn bị quà và lì xì để gửi lời chúc.|明天 是 同事 的 生日 大家 准备 了 礼物 和 红包 给 他 送 祝福', '他今天请客，邀请我们一起去吃晚饭。|Tā jīntiān qǐngkè, yāoqǐng wǒmen yìqǐ qù chī wǎn fàn.|Hôm nay anh ấy mời ăn, rủ chúng mình cùng đi ăn tối.|他 今天 请客 邀请 我们 一起 去 吃 晚 饭', '经理希望各部门多沟通，也要协调好合作的时间。|Jīnglǐ xīwàng gè bùmén duō gōutōng, yě yào xiétiáo hǎo hézuò de shíjiān.|Quản lý mong các bộ phận trao đổi nhiều hơn và phối hợp tốt thời gian hợp tác.|经理 希望 各 部门 多 沟通 也 要 协调 好 合作 的 时间',
    '换线之前要先停机，换型完成后再重新开机。|Huànxiàn zhīqián yào xiān tíngjī, huànxíng wánchéng hòu zài chóngxīn kāijī.|Trước khi đổi chuyền phải dừng máy, đổi mã hàng xong mới mở máy lại.|换线 之前 要 先 停机 换型 完成 后 再 重新 开机', '新产品首次试产，请大家把每一步都记录下来。|Xīn chǎnpǐn shǒucì shìchǎn, qǐng dàjiā bǎ měiyībù dōu jìlù xiàlái.|Sản phẩm mới sản xuất thử lần đầu, mong mọi người ghi lại từng bước.|新 产品 首次 试产 请 大家 把 每一步 都 记录 下来', '试产完成以后，我们再开会总结。|Shìchǎn wánchéng yǐhòu, wǒmen zài kāihuì zǒngjié.|Sau khi sản xuất thử xong, chúng ta sẽ họp tổng kết.|试产 完成 以后 我们 再 开会 总结'
  ] },
  { id: 'n24', title: 'Bổ sung: Học tập & hồ sơ', sub: 'Soạn thêm theo mục Đời sống / Công ty / Công xưởng', ico: '📖', color: '#F97316', words: [
    '词典|cídiǎn|Từ điển|📖', '笔记本|bǐjìběn|Vở ghi chép|📓', '复习|fùxí|Ôn tập|🔁',
    '听力|tīnglì|Kỹ năng nghe|👂', '口语|kǒuyǔ|Kỹ năng nói|🗣️', '练习|liànxí|Luyện tập|✍️',
    '翻译|fānyì|Phiên dịch|🌐', '通话|tōnghuà|Cuộc gọi|📞', '资料|zīliào|Tài liệu|📚',
    '文件夹|wénjiànjiā|Thư mục|📁', '备份|bèifèn|Sao lưu|💾', '工艺|gōngyì|Quy trình công nghệ|⚙️',
    '图纸|túzhǐ|Bản vẽ|📐', '作业指导书|zuòyèzhǐdǎoshū|Hướng dẫn công việc (SOP)|📋', '规格|guīgé|Quy cách|📏',
    '标签|biāoqiān|Nhãn dán|🏷️', '条码|tiáomǎ|Mã vạch|🔢', '扫描|sǎomiáo|Quét|📷'
  ], sents: [
    '每天晚上我会复习一小时，先看笔记本，再查词典。|Měi tiān wǎn shàng wǒ huì fùxí yī xiǎoshí, xiān kàn bǐjìběn, zài chá cídiǎn.|Mỗi tối mình ôn một tiếng, xem vở ghi chép trước rồi tra từ điển.|每 天 晚 上 我 会 复习 一 小时 先 看 笔记本 再 查 词典', '想提高听力和口语，就要多练习，也可以多听别人通话。|Xiǎng tígāo tīnglì hé kǒuyǔ, jiùyào duō liànxí, yě kěyǐ duō tīng biérén tōnghuà.|Muốn nâng cao kỹ năng nghe và nói thì phải luyện tập nhiều, cũng có thể nghe người khác nói chuyện qua điện thoại.|想 提高 听力 和 口语 就要 多 练习 也 可以 多 听 别人 通话', '请把这份资料翻译成中文，放进共享的文件夹里并做好备份。|Qǐng bǎ zhèfèn zīliào fānyì chéng Zhōngwén, fàng jìn gòngxiǎng de wénjiànjiā lǐ bìng zuòhǎo bèifèn.|Hãy dịch tài liệu này sang tiếng Trung, bỏ vào thư mục dùng chung và nhớ sao lưu.|请 把 这份 资料 翻译 成 中文 放 进 共享 的 文件夹 里 并 做好 备份',
    '操作前先看图纸和作业指导书，确认工艺和规格。|Cāozuò qián xiān kàn túzhǐ hé zuòyèzhǐdǎoshū, quèrèn gōngyì hé guīgé.|Trước khi thao tác hãy xem bản vẽ và hướng dẫn công việc, xác nhận quy trình công nghệ và quy cách.|操作 前 先 看 图纸 和 作业指导书 确认 工艺 和 规格', '每个箱子都要贴标签，出货时扫描条码。|Měigè xiāngzi dōu yào tiē biāo qiān, chūhuò shí sǎomiáo tiáomǎ.|Mỗi thùng đều phải dán nhãn, khi xuất hàng thì quét mã vạch.|每个 箱子 都 要 贴 标 签 出货 时 扫描 条码', '如果扫描不出来，请马上告诉班组长。|Rúguǒ sǎomiáo bù chūlái, qǐng mǎshàng gàosù bānzǔzhǎng.|Nếu quét không ra, hãy báo ngay cho tổ trưởng.|如果 扫描 不 出来 请 马上 告诉 班组长'
  ] },
  { id: 'n25', title: 'Tuần 25/12: Sinh hoạt, mua sắm, du lịch', sub: 'Tổng hợp tuần 25/12/2026 — Đời sống / Công ty / Công xưởng', ico: '🧳', color: '#0EA5E9', words: [
    '熬夜|áoyè|Thức khuya|🌙', '散步|sànbù|Đi dạo, tản bộ|🚶', '补水|bǔshuǐ|Bổ sung nước, uống đủ nước|💧',
    '小票|xiǎopiào|Hóa đơn mua hàng, biên lai nhỏ|🧾', '退换|tuìhuàn|Đổi trả hàng|🔄', '订房|dìngfáng|Đặt phòng khách sạn|🏨',
    '行李箱|xínglixiāng|Vali hành lý|🧳', '行程|xíngchéng|Lịch trình chuyến đi|🗺️', '退房|tuìfáng|Trả phòng khách sạn (Check-out)|🔑',
    '换钱|huànqián|Đổi tiền|💱'
  ], sents: [
    '为了避免换季感冒，最近我尽量不熬夜，每天晚饭后还会出去散步并多补水。|Wèile bìmiǎn huànjì gǎnmào, zuìjìn wǒ jǐnliàng bù áoyè, měitiān wǎnfàn hòu hái huì chūqù sànbù bìng duō bǔshuǐ.|Để tránh bị cảm khi giao mùa, dạo này tôi cố gắng không thức khuya, mỗi ngày sau bữa tối còn ra ngoài đi dạo và uống thêm nhiều nước.|为了 避免 换 季 感冒 最近 我 尽量 不 熬夜 每天 晚饭 后 还 会 出去 散步 并 多 补水',
    '结账时可以直接扫码付款，记得把小票留好，万一商品有问题才方便去柜台退换。|Jiézhàng shí kěyǐ zhíjiē sǎomǎ fùkuǎn, jìde bǎ xiǎopiào liúhǎo, wànyī shāngpǐn yǒu wèntí cái fāngbiàn qù guìtái tuìhuàn.|Khi thanh toán có thể quét mã trực tiếp, nhớ giữ kỹ hóa đơn nhỏ để nhỡ sản phẩm có vấn đề thì còn tiện ra quầy đổi trả.|结账 时 可以 直接 扫码 付 款 记得 把 小票 留 好 万一 商品 有 问题 才 方便 去 柜台 退换',
    '出发前我已经提前订房并确认好行程，只要把行李箱收拾妥当，明天就能轻松出发。|Chūfā qián wǒ yǐjīng tíqián dìngfáng bìng què rèn hǎo xíngchéng, zhǐyào bǎ xínglixiāng shōushi tuǒdang, míngtiān jiù néng qīngsōng chūfā.|Trước khi xuất phát tôi đã đặt phòng sớm và xác nhận xong lịch trình, chỉ cần thu xếp vali gọn gàng nữa là ngày mai có thể đi một cách nhẹ nhàng.|出发 前 我 已经 提前 订房 并 确认 好 行程 只要 把 行李箱 收拾 妥当 明天 就 能 轻松 出发',
    '明天中午退房之前，我们得先去附近的银行换钱，免得路上不方便买东西。|Míngtiān zhōngwǔ tuìfáng zhīqián, wǒmen děi xiān qù fùjìn de yínháng huànqián, miǎnde lùshang bù fāngbiàn mǎi dōngxi.|Trước khi trả phòng vào trưa mai, chúng ta phải ra ngân hàng gần đây đổi tiền trước để tránh dọc đường bất tiện khi mua đồ.|明天 中午 退房 之前 我们 得 先 去 附近 的 银行 换钱 免得 路上 不 方便 买 东西'
  ] },
  { id: 'n26', title: 'Tuần 25/12: Hỏi đường, bến xe & ga', sub: 'Tổng hợp tuần 25/12/2026 — Đời sống / Công ty / Công xưởng', ico: '🚉', color: '#14B8A6', words: [
    '十字路口|shízìlùkǒu|Ngã tư đường|🚦', '往右拐|wǎngyòuguǎi|Rẽ phải|↪️', '对面|duìmiàn|Đối diện|↔️',
    '汽车站|qìchēzhàn|Bến xe khách|🚌', '检票口|jiǎnpiàokǒu|Cổng soát vé|🎫', '站台|zhàntái|Sân ga, bến đón tàu|🚉',
    '晚点|wǎndiǎn|Trễ giờ, chậm chuyến|⏰', '末班车|mòbānchē|Chuyến xe / tàu cuối trong ngày|🌙'
  ], sents: [
    '您从这里一直直走，过了前面的红绿灯以后往右拐，地铁口就在银行对面。|Nín cóng zhèlǐ yìzhí zhízǒu, guòle qiánmiàn de hónglǜdēng yǐhòu wǎng yòu guǎi, dìtiěkǒu jiù zài yínháng duìmiàn.|Anh/chị từ đây cứ đi thẳng, qua đèn giao thông phía trước rồi rẽ phải, lối vào tàu điện ngầm nằm ngay đối diện ngân hàng.|您 从 这里 一直 直走 过 了 前面 的 红绿灯 以后 往右拐 地铁 口 就 在 银行 对面',
    '前面那个十字路口经常堵车，所以我建议您绕一下路，以免赶不上约定时间。|Qiánmiàn nàge shízìlùkǒu jīngcháng dǔchē, suǒyǐ wǒ jiànyì nín rào yíxià lù, yǐmiǎn gǎnbúshàng yuēdìng shíjiān.|Ngã tư phía trước thường xuyên kẹt xe, nên tôi khuyên anh/chị đi vòng một chút để tránh không kịp giờ hẹn.|前面 那个 十字路口 经常 堵车 所以 我 建 议 您 绕 一下 路 以免 赶 不 上 约定 时间',
    '请问去二号站台应该从哪个检票口进站，另外这趟车有没有晚点的通知？|Qǐngwèn qù èr hào zhàntái yīnggāi cóng nǎge jiǎnpiàokǒu jìnzhàn, lìngwài zhè tàng chē yǒuméiyǒu wǎndiǎn de tōngzhī?|Xin hỏi đi ra sân ga số 2 thì phải vào từ cổng soát vé nào, ngoài ra chuyến tàu này có thông báo bị trễ giờ không?|请问 去 二 号 站台 应该 从 哪个 检票口 进 站 另外 这 趟 车 有没有 晚点 的 通知',
    '我们得快点去汽车站或火车站买票，否则错过了末班车就只能在附近住一晚了。|Wǒmen děi kuàidiǎn qù qìchēzhàn huò huǒchēzhàn mǎipiào, fǒuzé cuòguòle mòbānchē jiù zhǐnéng zài fùjìn zhù yì wǎn le.|Chúng ta phải nhanh chóng ra bến xe hoặc ga tàu mua vé, nếu không lỡ chuyến cuối thì chỉ còn cách ở lại gần đây một đêm.|我们 得 快点 去 汽车站 或 火车站 买 票 否则 错 过 了 末班车 就 只能 在 附近 住 一 晚 了'
  ] },
  { id: 'n27', title: 'Tuần 25/12: Họp hành, tiến độ, hồ sơ', sub: 'Tổng hợp tuần 25/12/2026 — Đời sống / Công ty / Công xưởng', ico: '📋', color: '#8B5CF6', words: [
    '议程|yìchéng|Chương trình / nội dung cuộc họp|📋', '发言|fāyán|Phát biểu ý kiến|🎤', '月报|yuèbào|Báo cáo tháng|📊',
    '对接|duìjiē|Kết nối, đầu mối làm việc trực tiếp|🔗', '延误|yánwù|Chậm trễ, bị trì hoãn|⏳', '加急|jiājí|Làm gấp, xử lý khẩn|⚡',
    '收尾|shōuwěi|Hoàn tất giai đoạn cuối|🏁', '盖章|gàizhāng|Đóng dấu xác nhận|🔏', '原件|yuánjiàn|Bản gốc|📄',
    '复印件|fùyìnjiàn|Bản sao, bản photo|🖨️'
  ], sents: [
    '开会前请大家先熟悉议程，等会轮到发言时再结合月报数据进行重点说明。|Kāihuì qián qǐng dàjiā xiān shúxī yìchéng, děng huì lúndào fāyán shí zài jiéhé yuèbào shùjù jìnxíng zhòngdiǎn shuōmíng.|Trước khi họp xin mọi người xem qua nội dung cuộc họp trước, lát nữa đến lượt phát biểu thì kết hợp số liệu báo cáo tháng để trình bày trọng tâm.|开会 前 请 大家 先 熟悉 议程 等 会 轮 到 发言 时 再 结合 月报 数据 进行 重点 说明',
    '既然这个任务需要加急收尾，我们就赶紧安排专人对接，避免交付时间再次延误。|Jìrán zhège rènwu xūyào jiājí shōuwěi, wǒmen jiù gǎnjǐn ānpái zhuānrén duìjiē, bìmiǎn jiāofù shíjiān zàicì yánwù.|Đã biết nhiệm vụ này cần làm gấp để hoàn tất, vậy chúng ta mau chóng cử người phụ trách kết nối trực tiếp để tránh thời gian giao hàng lại bị trễ thêm.|既然 这个 任务 需要 加急 收尾 我们 就 赶紧 安排 专 人 对接 避免 交付 时间 再次 延误',
    '提交报销单时请同时附上发票原件和盖章的复印件，这样财务审核会快很多。|Tíjiāo bàoxiāodān shí qǐng tóngshí fùshàng fāpiào yuánjiàn hé gàizhāng de fùyìnjiàn, zhèyàng cáiwù shěnhé huì kuài hěnduō.|Khi nộp phiếu thanh toán chi phí xin đính kèm cả hóa đơn gốc lẫn bản sao có đóng dấu, như vậy kế toán duyệt sẽ nhanh hơn nhiều.|提交 报销 单 时 请 同时 附 上 发票 原件 和 盖章 的 复印件 这样 财务 审核 会 快 很多'
  ] },
  { id: 'n28', title: 'Tuần 25/12: Vận hành, sự cố, chuyền', sub: 'Tổng hợp tuần 25/12/2026 — Đời sống / Công ty / Công xưởng', ico: '🔧', color: '#EF4444', words: [
    '上料|shàngliào|Cấp liệu, đưa nguyên liệu vào máy|📥', '下料|xiàliào|Lấy sản phẩm/liệu ra khỏi máy|📤', '全检|quánjiǎn|Kiểm tra 100% số lượng|💯',
    '目检|mùjiǎn|Kiểm tra ngoại quan bằng mắt|👀', '漏装|lòuzhuāng|Lắp thiếu linh kiện|🧩', '虚焊|xūhàn|Hàn giả, mối hàn hở không bám|🔥',
    '划伤|huáshāng|Trầy xước bề mặt|🔪', '返修|fǎnxiū|Sửa lại sản phẩm lỗi (Repair)|🔧', '节拍平衡|jiépāipínghéng|Cân bằng nhịp chuyền (Line balancing)|⚖️',
    '瓶颈|píngjǐng|Điểm nghẽn năng suất trên chuyền (Bottleneck)|🍾'
  ], sents: [
    '上料前要先核对批次标签，下料后的产品必须先经过目检，必要时还要安排全检。|Shàngliào qián yào xiān héduì pīcì biāoqiān, xiàliào hòu de chǎnpǐn bìxū xiān jīngguò mùjiǎn, bìyào shí hái yào ānpái quánjiǎn.|Trước khi cấp liệu phải đối chiếu nhãn lô hàng trước, sản phẩm sau khi ra khỏi máy bắt buộc phải qua kiểm tra ngoại quan, khi cần thiết còn phải kiểm tra 100%.|上料 前 要 先 核对 批次 标签 下料 后 的 产品 必须 先 经过 目检 必要 时 还要 安排 全检',
    '这批板子出现了虚焊和漏装现象，请立刻挑出来放到返修区，同时防止外壳被划伤。|Zhè pī bǎnzi chūxiànle xūhàn hé lòuzhuāng xiànxiàng, qǐng lìkè tiāo chūlái fàngdào fǎnxiūqū, tóngshí fángzhǐ wàiké bèi huáshāng.|Lô mạch này xuất hiện lỗi hàn giả và lắp thiếu, hãy lập tức nhặt riêng ra đưa vào khu sửa chữa, đồng thời tránh làm trầy xước vỏ ngoài.|这 批 板 子 出现 了 虚焊 和 漏装 现象 请 立刻 挑 出 来 放到 返修 区 同时 防止 外 壳 被 划伤',
    '新员工要严格按照作业指导书操作，工程师则负责调整工位以消除瓶颈并实现节拍平衡。|Xīn yuángōng yào yángé ànzhào zuòyè zhǐdǎoshū cāozuò, gōngchéngshī zé fùzé tiáozhěng gōngwèi yǐ xiāochú píngjǐng bìng shíxiàn jiépāi pínghéng.|Nhân viên mới phải thao tác nghiêm ngặt theo hướng dẫn công việc chuẩn, còn kỹ sư phụ trách điều chỉnh trạm làm việc để loại bỏ điểm nghẽn và cân bằng nhịp chuyền.|新 员工 要 严格 按照 作业指导书 操作 工程师 则 负责 调整 工位 以 消除 瓶颈 并 实现 节拍平衡'
  ] }
];
/* ---- Mở nội dung theo ngày + pinyin tạm thời ---- */
Object.assign(EXTRA_PY, { '你的': 'nǐ de', '我的': 'wǒ de', '没有': 'méi yǒu', '时候': 'shíhou', '办': 'bàn', '张': 'zhāng', '多': 'duō', '一下': 'yíxià', '件': 'jiàn', '能': 'néng', '到': 'dào', '双': 'shuāng', '回': 'huí', '吧': 'ba', '加': 'jiā' });
/* Pinyin cho từ lẻ trong câu của các đợt HanziType (n9–n16) */
Object.assign(EXTRA_PY, { '虽然': 'suī rán', '最近': 'zuì jìn', '比较': 'bǐ jiào', '晚': 'wǎn', '但是': 'dàn shì', '还是': 'hái shì', '尽量': 'jǐn liàng', '每天': 'měi tiān', '保持': 'bǎo chí', '身体': 'shēn tǐ', '如果': 'rú guǒ', '经过': 'jīng guò', '就': 'jiù', '帮': 'bāng', '一瓶': 'yì píng', '早点': 'zǎo diǎn', '为了': 'wèi le', '赶上': 'gǎn shàng', '本': 'běn', '周': 'zhōu', '交付': 'jiāo fù', '各': 'gè', '提前': 'tí qián', '并': 'bìng', '前': 'qián', '最终': 'zuì zhōng', '方案': 'fāng àn', '把': 'bǎ', '问题': 'wèn tí', '清楚': 'qīng chu', '向': 'xiàng', '主管': 'zhǔ guǎn', '以免': 'yǐ miǎn', '下': 'xià', '一班': 'yì bān', '出现': 'chū xiàn', '误解': 'wù jiě', '产': 'chǎn', '线': 'xiàn', '突然': 'tū rán', '工': 'gōng', '程': 'chéng', '部': 'bù', '立刻': 'lì kè', '过来': 'guò lái', '设备': 'shè bèi', '同时': 'tóng shí', '更换': 'gēng huàn', '损坏': 'sǔn huài', '和': 'hé', '只要': 'zhǐ yào', '按时': 'àn shí', '库存': 'kù cún', '减少': 'jiǎn shǎo', '提高': 'tí gāo', '生产': 'shēng chǎn', '白天': 'bái tiān', '房间': 'fáng jiān', '好好': 'hǎo hāo', '生': 'shēng', '活': 'huó', '品': 'pǐn', '所以': 'suǒ yǐ', '跟': 'gēn', '看看': 'kàn kan', '家里': 'jiā lǐ', '还有': 'hái yǒu', '地方': 'dì fang', '组': 'zǔ', '必须': 'bì xū', '加强': 'jiā qiáng', '万': 'wàn', '别': 'bié', '等到': 'děng dào', '临近': 'lín jìn', '才': 'cái', '匆忙': 'cōng máng', '一旦': 'yí dàn', '项目': 'xiàng mù', '调整': 'tiáo zhěng', '相关': 'xiāng guān', '人员': 'rén yuán', '这样': 'zhè yàng', '大家': 'dà jiā', '才能': 'cái néng', '及时': 'jí shí', '重新': 'chóng xīn', '规划': 'guī huà', '开': 'kāi', '做好': 'zuò hǎo', '现': 'xiàn', '异': 'yì', '常': 'cháng', '及': 'jí', '时': 'shí', '处': 'chǔ', '理': 'lǐ', '避免': 'bì miǎn', '因为': 'yīn wèi', '而': 'ér', '影响': 'yǐng xiǎng', '批': 'pī', '物': 'wù', '料': 'liào', '达': 'dá', '不到': 'bú dào', '标准': 'biāo zhǔn', '不能': 'bù néng', '直接': 'zhí jiē', '按': 'àn', '规': 'guī', '定': 'dìng', '是否': 'shì fǒu', '平时': 'píng shí', '饮食': 'yǐn shí', '合理': 'hé lǐ', '睡眠': 'shuì mián', '不仅': 'bù jǐn', '快速': 'kuài sù', '强': 'qiáng', '度': 'dù', '还': 'hái', '有效': 'yǒu xiào', '疲劳': 'pí láo', '出发': 'chū fā', '随身': 'suí shēn', '物品': 'wù pǐn', '路上': 'lù shang', '遇到': 'yù dào', '堵': 'dǔ', '车': 'chē', '家人': 'jiā rén', '也': 'yě', '彼此': 'bǐ cǐ', '等待': 'děng dài', '岗位': 'gǎng wèi', '明确': 'míng què', '主动': 'zhǔ dòng', '承担': 'chéng dān', '大': 'dà', '幅': 'fú', '提': 'tí', '整体': 'zhěng tǐ', '反复': 'fǎn fù', '报': 'bào', '表': 'biǎo', '提交': 'tí jiāo', '仔细': 'zǐ xì', '数据': 'shù jù', '通过': 'tōng guò', '结果': 'jié guǒ', '发现': 'fā xiàn', '异常': 'yì cháng', '后': 'hòu', '夜': 'yè', '班': 'bān', '与': 'yǔ', '白': 'bái', '记录': 'jì lù', '写': 'xiě', '状态': 'zhuàng tài', '确保': 'què bǎo', '顺利': 'shùn lì', '控制': 'kòng zhì', '生活': 'shēng huó', '压力': 'yā lì', '从而': 'cóng ér', '更': 'gèng', '有点': 'yǒu diǎn', '早': 'zǎo', '起': 'qǐ', '走': 'zǒu', '让': 'ràng', '自己': 'zì jǐ', '像': 'xiàng', '回到': 'huí dào', '一样': 'yí yàng', '恢复': 'huī fù', '精神': 'jīng shén', '会议': 'huì yì', '结束': 'jié shù', '尽快': 'jǐn kuài', '各项': 'gè xiàng', '计划': 'jì huà', '具体': 'jù tǐ', '中': 'zhōng', '群': 'qún', '里': 'lǐ', '进展': 'jìn zhǎn', '后续': 'hòu xù', '互相': 'hù xiāng', '正式': 'zhèng shì', '出来': 'chū lái', '之前': 'zhī qián', '一份': 'yí fèn', '关键': 'guān jiàn', '风险': 'fēng xiǎn', '方便': 'fāng biàn', '随时': 'suí shí', '每次': 'měi cì', '都': 'dōu', '标': 'biāo', '测量': 'cè liáng', '应': 'yīng', '立': 'lì', '即': 'jí', '暂停': 'zàn tíng', '仪器': 'yí qì', '防止': 'fáng zhǐ', '不良': 'bù liáng', '流入': 'liú rù', '一道': 'yí dào', '工序': 'gōng xù', '锻炼': 'duàn liàn', '适当': 'shì dàng', '环境': 'huán jìng', '家务': 'jiā wù', '带': 'dài', '水果': 'shuǐ guǒ', '过去': 'guò qù', '不过': 'bú guò', '记得': 'jì de', '上线': 'shàng xiàn', '经验': 'jīng yàn', '保存': 'bǎo cún', '阶': 'jiē', '段': 'duàn', '重点': 'zhòng diǎn', '申': 'shēn', '单': 'dān', '由': 'yóu', '负责人': 'fù zé rén', '等': 'děng', '执行': 'zhí xíng', '合格': 'hé gé', '运行': 'yùn xíng', '情况': 'qíng kuàng', '就要': 'jiù yào', '排': 'pái', '尽': 'jǐn', '量': 'liàng', '减': 'jiǎn', '少': 'shǎo', '批次': 'pī cì', '测试': 'cè shì', '查明': 'chá míng', '原因': 'yuán yīn', '继续': 'jì xù', '换': 'huàn', '季': 'jì', '容易': 'róng yì', '犯': 'fàn', '困': 'kùn', '打算': 'dǎ suàn', '做': 'zuò', '列': 'liè', '出': 'chū', '老人': 'lǎo rén', '今晚': 'jīn wǎn', '完': 'wán', '更新': 'gēng xīn', '交': 'jiāo', '收': 'shōu', '尾': 'wěi', '阶段': 'jiē duàn', '遗': 'yí', '留': 'liú', '问': 'wèn', '题': 'tí', '无': 'wú', '误': 'wù', '上报': 'shàng bào', '维持': 'wéi chí', '盯': 'dīng', '紧': 'jǐn', '查': 'chá', '转': 'zhuǎn', '穿': 'chuān', '衣': 'yī', '一些': 'yì xiē', '门前': 'mén qián', '忘': 'wàng', '刚': 'gāng', '衣物': 'yī wù', '进屋': 'jìn wū', '临': 'lín', '又': 'yòu', '几句': 'jǐ jù', '问问': 'wèn wen', '日': 'rì', '清单': 'qīng dān', '有没有': 'yǒu méi yǒu', '漏': 'lòu', '记': 'jì', '下来': 'xià lái', '材料': 'cái liào', '登记': 'dēng jì', '财务': 'cái wù', '对': 'duì', '超': 'chāo', '项': 'xiàng', '导致': 'dǎo zhì', '解除': 'jiě chú', '警': 'jǐng', '造成': 'zào chéng', '损失': 'sǔn shī', '定期': 'dìng qī', '降': 'jiàng', '温': 'wēn', '明显': 'míng xiǎn', '出门': 'chū mén', '回来': 'huí lái', '简单': 'jiǎn dān', '看清': 'kàn qīng', '销': 'xiāo', '去向': 'qù xiàng', '第二天': 'dì èr tiān', '很多': 'hěn duō', '新': 'xīn', '节点': 'jié diǎn', '最后': 'zuì hòu', '既': 'jì', '领导': 'lǐng dǎo', '决策': 'jué cè', '填写': 'tián xiě', '或': 'huò', '处理': 'chǔ lǐ', '解决': 'jiě jué', '技': 'jì', '术': 'shù', '员': 'yuán', '对照': 'duì zhào' });
/* Pinyin cho từ lẻ trong câu của các đợt bổ sung (n17–n24) */
Object.assign(EXTRA_PY, { '进': 'jìn', '车间': 'chē jiān', '破': 'pò', '看': 'kàn', '已经': 'yǐ jīng', '外面': 'wài miàn', '洗': 'xǐ', '挂': 'guà', '上': 'shàng', '噪音': 'zào yīn', '很大': 'hěn dà', '不然': 'bù rán', '告诉': 'gào sù', '说明': 'shuō míng', '以后': 'yǐ hòu', '申请': 'shēn qǐng', '严重': 'yán zhòng', '迟到': 'chí dào', '骑': 'qí', '一定': 'yí dìng', '过': 'guò', '月底': 'yuè dǐ', '交给': 'jiāo gěi', '分': 'fēn', '开放': 'kāi fàng', '一次': 'yī cì', '数量': 'shù liàng', '昨晚': 'zuó wǎn', '每年': 'měi nián', '员工': 'yuán gōng', '一部分': 'yī bù fèn', '参加': 'cān jiā', '期满': 'qī mǎn', '机会': 'jī huì', '开机': 'kāi jī', '测': 'cè', '可能': 'kě néng', '不准': 'bù zhǔn', '以前': 'yǐ qián', '拆': 'chāi', '发给': 'fā gěi', '马上': 'mǎ shàng', '混': 'hùn', '合格品': 'hé gé pǐn', '产品': 'chǎn pǐn', '并且': 'bìng qiě', '几天': 'jǐ tiān', '终于': 'zhōng yú', '经理': 'jīng lǐ', '发出': 'fā chū', '遗漏': 'yí lòu', '进入': 'jìn rù', '区': 'qū', '消除': 'xiāo chú', '固定': 'gù dìng', '拧': 'níng', '准备': 'zhǔn bèi', '送': 'sòng', '饭': 'fàn', '希望': 'xī wàng', '每一步': 'měi yī bù', '每': 'měi', '天': 'tiān', '小时': 'xiǎo shí', '别人': 'bié rén', '这份': 'zhè fèn', '成': 'chéng', '共享': 'gòng xiǎng', '操作': 'cāo zuò', '每个': 'měi gè', '箱子': 'xiāng zi', '贴': 'tiē', '签': 'qiān' });
/* Pinyin cho từ lẻ trong câu của PDF tuần 25/12/2026 (n25–n28) */
Object.assign(EXTRA_PY, { '晚饭': 'wǎn fàn', '出去': 'chū qù', '付': 'fù', '款': 'kuǎn', '万一': 'wàn yī', '商品': 'shāng pǐn', '柜台': 'guì tái', '收拾': 'shōu shi', '妥当': 'tuǒ dang', '轻松': 'qīng sōng', '中午': 'zhōng wǔ', '得': 'děi', '附近': 'fù jìn', '免得': 'miǎn de', '东西': 'dōng xi', '您': 'Nín', '从': 'cóng', '一直': 'yì zhí', '前面': 'qián miàn', '那个': 'nà ge', '经常': 'jīng cháng', '建': 'jiàn', '议': 'yì', '绕': 'rào', '路': 'lù', '赶': 'gǎn', '约定': 'yuē dìng', '应该': 'yīng gāi', '哪个': 'nǎ ge', '站': 'zhàn', '另外': 'lìng wài', '趟': 'tàng', '票': 'piào', '否则': 'fǒu zé', '错': 'cuò', '只能': 'zhǐ néng', '住': 'zhù', '熟悉': 'shú xī', '轮': 'lún', '结合': 'jié hé', '进行': 'jìn xíng', '既然': 'Jì rán', '赶紧': 'gǎn jǐn', '专': 'zhuān', '再次': 'zài cì', '附': 'fù', '审核': 'shěn hé', '快': 'kuài', '必要': 'bì yào', '还要': 'hái yào', '板': 'bǎn', '子': 'zi', '现象': 'xiàn xiàng', '挑': 'tiāo', '放到': 'fàng dào', '外': 'wài', '壳': 'ké', '被': 'bèi', '严格': 'yán gé', '按照': 'àn zhào', '工程师': 'gōng chéng shī', '则': 'zé', '负责': 'fù zé', '以': 'yǐ', '实现': 'shí xiàn' });
const FRESH_PY = new Set(), FRESH_INFO = { next: 0 };
(function () {
  const [y, m, d] = DRIP_START.split('-').map(Number), now = Date.now(), DAY = 864e5;
  const oldPy = new Set(); UNITS.forEach(u => { u.words.forEach(w => oldPy.add(w.py)); u.sents.forEach(s => oldPy.add(s.py)); });
  const ev = [];
  DRIP.forEach((c, i) => {
    const wk = DRIP_ON ? Math.floor(i / DRIP_PER_WEEK) : 0, fresh = DRIP_ON ? FRESH_DAYS : 0;
    const rel = new Date(y, m - 1, d + wk * DRIP_DAYS).getTime(), until = new Date(y, m - 1, d + wk * DRIP_DAYS + fresh).getTime();
    if (rel > now) { ev.push(rel); return; }
    const u = unit(c.id, c.title, c.sub, c.ico, c.color, c.words, c.sents);
    u.rel = rel; u.until = until; u.isNew = until > now;
    if (u.isNew) { ev.push(until); u.words.forEach(w => { if (!oldPy.has(w.py)) FRESH_PY.add(w.py); }); u.sents.forEach(s => { if (!oldPy.has(s.py)) FRESH_PY.add(s.py); }); }
    UNITS.push(u);
  });
  FRESH_INFO.next = ev.length ? Math.min.apply(null, ev) : 0;
})();
