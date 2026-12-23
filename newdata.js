/* ===== NỘI DUNG MỚI THEO TUẦN (tự mở theo ngày) =====
 * Mỗi "đợt" mở sau 7 ngày. Từ mới được ép HIỆN pinyin 3 ngày đầu, sau đó pinyin theo cài đặt của người dùng.
 * Cập nhật sau này: chỉ cần thêm đợt mới vào DRIP bên dưới (và tăng phiên bản app).
 * Định dạng như data.js: từ "chữ|pinyin|nghĩa|emoji", câu "chữ Hán|pinyin|nghĩa|token token ...". */
const DRIP_START = '2026-12-21';   // THỨ HAI đầu tiên (0h): tuần 0. Mỗi tuần mới (0h thứ Hai) mở thêm DRIP_PER_WEEK đợt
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
    '习惯|xíguàn|Thói quen; quen với|🏡', '放松|fàngsōng|Thư giãn, thả lỏng|🌿', '安排|ānpái|Sắp xếp, bố trí|🛒',
    '提醒|tíxǐng|Nhắc nhở, lưu ý|☕', '健康|jiànkāng|Sức khỏe; khỏe mạnh|🧺', '顺路|shùnlù|Tiện đường|💤',
    '协调|xiétiáo|Điều phối, phối hợp|💼', '进度|jìndù|Tiến độ công việc|📋', '交班|jiāobān|Giao ca, bàn giao ca trực|📊',
    '汇报|huìbào|Báo cáo (lên cấp trên/nhóm)|🤝', '部门|bùmén|Bộ phận, phòng ban|📝', '故障|gùzhàng|Sự cố, trục trặc máy móc|🏭',
    '耗材|hàocái|Vật tư tiêu hao|⚙️', '治具|zhìjù|Đồ gá / Jig / Carrier|🔧', '调试|tiáoshì|Chạy thử, hiệu chỉnh, debug thiết bị|🛠️',
    '保养|bǎoyǎng|Bảo dưỡng định kỳ (PM)|📏', '备件|bèijiàn|Phụ tùng thay thế (Spare parts)|🧰'
  ], sents: [
    '虽然最近下班比较晚，但是我还是尽量每天早睡，保持身体健康。|Suīrán zuìjìn xiàbān bǐjiào wǎn, dànshì wǒ háishì jǐnliàng měitiān zǎoshuì, bǎochí shēntǐ jiànkāng.|Tuy dạo này tan ca hơi muộn, nhưng tôi vẫn cố gắng đi ngủ sớm mỗi ngày để giữ gìn sức khỏe.|虽然 最近 下班 比较 晚 但是 我 还是 尽量 每天 早睡 保持 身体 健康',
    '如果你今天顺路经过超市，就帮我买一瓶水，顺便提醒我晚上早点休息。|Rúguǒ nǐ jīntiān shùnlù jīngguò chāoshì, jiù bāng wǒ mǎi yì píng shuǐ, shùnbiàn tíxǐng wǒ wǎnshang zǎodiǎn xiūxi.|Nếu hôm nay bạn tiện đường đi qua siêu thị thì mua giúp mình một chai nước, tiện thể nhắc mình tối nay nghỉ ngơi sớm.|如果 你 今天 顺路 经过 超市 就 帮 我 买 一瓶 水 顺便 提醒 我 晚上 早点 休息',
    '为了赶上本周的交付进度，我们需要各部门提前协调，并在下午五点前确认最终方案。|Wèile gǎnshàng běn zhōu de jiāofù jìndù, wǒmen xūyào gè bùmén tíqián xiétiáo, bìng zài xiàwǔ wǔ diǎn qián què rèn zuìzhōng fāng\'àn.|Để kịp tiến độ giao hàng tuần này, chúng ta cần các bộ phận phối hợp trước và xác nhận phương án cuối cùng trước 5 giờ chiều.|为了 赶上 本 周 的 交付 进度 我们 需要 各 部门 提前 协调 并 在 下午 五 点 前 确认 最终 方案',
    '交班前请先把今天的问题整理清楚，然后向主管汇报，以免下一班出现误解。|Jiāobān qián qǐng xiān bǎ jīntiān de wèntí zhěnglǐ qīngchu, ránhòu xiàng zhǔguǎn huìbào, yǐmiǎn xià yì bān chūxiàn wùjiě.|Trước khi giao ca hãy sắp xếp rõ các vấn đề hôm nay, sau đó báo cáo với quản lý để tránh hiểu lầm ở ca sau.|交班 前 请 先 把 今天 的 问题 整理 清楚 然后 向 主管 汇报 以免 下 一班 出现 误解',
    '产线突然出现故障，工程部立刻过来调试设备，同时更换损坏的治具和备件。|Chǎnxiàn tūrán chūxiàn gùzhàng, gōngchéngbù lìkè guòlái tiáoshì shèbèi, tóngshí gēnghuàn sǔnhuài de zhìjù hé bèijiàn.|Dây chuyền đột ngột gặp sự cố, bộ phận kỹ thuật lập tức qua hiệu chỉnh thiết bị, đồng thời thay đồ gá và phụ tùng bị hỏng.|产 线 突然 出现 故障 工 程 部 立刻 过来 调试 设备 同时 更换 损坏 的 治具 和 备件',
    '只要按时完成设备保养并提前核对耗材库存，就能减少停机时间，提高生产效率。|Zhǐyào ànshí wánchéng shèbèi bǎoyǎng bìng tíqián héduì hàocái kùcún, jiù néng jiǎnshǎo tíngjī shíjiān, tígāo shēngchǎn xiàolǜ.|Chỉ cần hoàn thành bảo dưỡng thiết bị đúng hạn và kiểm tra tồn kho vật tư tiêu hao sớm thì có thể giảm thời gian dừng máy và tăng hiệu suất sản xuất.|只要 按时 完成 设备 保养 并 提前 核对 耗材 库存 就 能 减少 停机 时间 提高 生产 效率'
  ] },
  { id: 'n10', title: 'Công việc & đời sống 07–09/12', sub: 'Tổng hợp từ HanziType 07–09/12', ico: '🗒️', color: '#8B5CF6', words: [
    '作息|zuòxī|Nhịp sinh hoạt, giờ giấc nghỉ ngơi|👨‍👩‍👧', '采购|cǎigòu|Mua sắm đồ dùng, đi chợ mua đồ|🚶', '照顾|zhàogù|Chăm sóc, quan tâm|🍎',
    '商量|shāngliang|Bàn bạc, thương lượng|📅', '沟通|gōutōng|Trao đổi, giao tiếp|🗂️', '任务|rènwu|Nhiệm vụ công việc|📣',
    '总结|zǒngjié|Tổng kết, tóm tắt|✅', '配合|pèihé|Phối hợp, hỗ trợ nhau|🕐', '期限|qíxiàn|Thời hạn, deadline|🧾',
    '通知|tōngzhī|Thông báo|📌', '产能|chǎnnéng|Năng lực sản xuất, công suất chuyền|🔩', '良率|liánglǜ|Tỷ lệ đạt chuẩn, tỷ lệ hàng tốt (Yield)|🦺',
    '报废|bàofèi|Phế phẩm, hủy bỏ hàng lỗi|📦', '点检|diǎnjiǎn|Kiểm tra đầu ca / kiểm tra điểm (Check sheet)|🔌', '停机|tíngjī|Dừng máy, ngưng vận hành|🧪',
    '放行|fàngxíng|Cho phép xuất/chạy tiếp (Release/Pass)|🚧'
  ], sents: [
    '虽然今天白天工作很忙，但是晚上回家我还是想先打扫房间，再好好充电休息。|Suīrán jīntiān báitiān gōngzuò hěn máng, dànshì wǎnshang huíjiā wǒ háishì xiǎng xiān dǎsǎo fángjiān, zài hǎohāo chōngdiàn xiūxi.|Tuy ban ngày hôm nay làm việc rất bận, nhưng tối về nhà tôi vẫn muốn quét dọn phòng trước, rồi nghỉ ngơi nạp lại năng lượng cho đàng hoàng.|虽然 今天 白天 工作 很 忙 但是 晚上 回家 我 还是 想 先 打扫 房间 再 好好 充电 休息',
    '周末我们要去采购生活用品，所以先跟你商量一下，顺便看看家里还有什么需要照顾的地方。|Zhōumò wǒmen yào qù cǎigòu shēnghuó yòngpǐn, suǒyǐ xiān gēn nǐ shāngliang yíxià, shùnbiàn kànkan jiālǐ hái yǒu shénme xūyào zhàogù de dìfang.|Cuối tuần chúng ta sẽ đi mua đồ sinh hoạt, nên trao đổi trước với bạn một chút, tiện thể xem trong nhà còn chỗ nào cần chăm lo, để ý không.|周末 我们 要 去 采购 生 活 用 品 所以 先 跟 你 商量 一下 顺便 看看 家里 还有 什么 需要 照顾 的 地方',
    '为了按时完成本周的任务，各组必须加强沟通和配合，千万别等到临近期限才匆忙总结。|Wèile ànshí wánchéng běn zhōu de rènwu, gè zǔ bìxū jiāqiáng gōutōng hé pèihé, qiānwàn bié děngdào línjìn qíxiàn cái cōngmáng zǒngjié.|Để hoàn thành nhiệm vụ tuần này đúng hạn, các nhóm phải tăng cường trao đổi và phối hợp, tuyệt đối đừng đợi sát deadline mới vội vàng tổng kết.|为了 按时 完成 本 周 的 任务 各 组 必须 加强 沟通 和 配合 千 万 别 等到 临近 期限 才 匆忙 总结',
    '一旦项目时间有调整，请立刻发通知给相关人员，这样大家才能及时重新规划工作。|Yídàn xiàngmù shíjiān yǒu tiáozhěng, qǐng lìkè fā tōngzhī gěi xiāngguān rényuán, zhèyàng dàjiā cáinéng jíshí chóngxīn guīhuà gōngzuò.|Một khi thời gian dự án có điều chỉnh, hãy lập tức gửi thông báo cho những người liên quan, như vậy mọi người mới kịp sắp xếp lại công việc.|一旦 项目 时间 有 调整 请 立刻 发 通知 给 相关 人员 这样 大家 才能 及时 重新 规划 工作',
    '开线前要先做好设备点检，如果发现异常就及时处理，避免因为停机而影响今天的产能。|Kāixiàn qián yào xiān zuòhǎo shèbèi diǎnjiǎn, rúguǒ fāxiàn yìcháng jiù jíshí chǔlǐ, bìmiǎn yīnwèi tíngjī ér yǐngxiǎng jīntiān de chǎnnéng.|Trước khi mở chuyền phải làm tốt việc kiểm tra đầu ca cho thiết bị, nếu phát hiện bất thường thì xử lý kịp thời, tránh vì dừng máy mà ảnh hưởng đến năng lực sản xuất hôm nay.|开 线 前 要 先 做好 设备 点检 如果 发 现 异 常 就 及 时 处 理 避免 因为 停机 而 影响 今天 的 产能',
    '这批物料如果良率达不到标准，就不能直接放行，必须按规定隔离并确认是否报废。|Zhè pī wùliào rúguǒ liánglǜ dábúdào biāozhǔn, jiù bùnéng zhíjiē fàngxíng, bìxū àn guīdìng gélí bìng què rèn shìfǒu bàofèi.|Lô vật liệu này nếu tỷ lệ đạt chuẩn không đủ tiêu chuẩn thì không thể cho đi tiếp trực tiếp, phải cách ly theo quy định và xác nhận có báo phế hay không.|这 批 物 料 如果 良率 达 不到 标准 就 不能 直接 放行 必须 按 规 定 隔离 并 确认 是否 报废'
  ] },
  { id: 'n11', title: 'Công việc & đời sống 09–11/12', sub: 'Tổng hợp từ HanziType 09–11/12', ico: '🧩', color: '#F59E0B', words: [
    '营养|yíngyǎng|Dinh dưỡng, chất bổ|🎒', '整理|zhěnglǐ|Sắp xếp, thu dọn gọn gàng|🧹', '联系|liánxì|Liên lạc, liên hệ|💡',
    '节省|jiéshěng|Tiết kiệm (thời gian, chi phí)|🪴', '适应|shìyìng|Thích nghi, làm quen với|🛍️', '缓解|huǎnjiě|Giảm bớt, xoa dịu (mệt mỏi, căng thẳng)|🌙',
    '核对|héduì|Đối chiếu, kiểm tra lại số liệu|💬', '效率|xiàolǜ|Hiệu suất, hiệu quả làm việc|🔍', '反馈|fǎnkuì|Phản hồi, báo lại ý kiến|📎',
    '批准|pīzhǔn|Phê duyệt, thông qua|🖇️', '责任|zérèn|Trách nhiệm|🏢', '分工|fēngōng|Phân công công việc|📈',
    '巡检|xúnjiǎn|Kiểm tra tuần tra định kỳ trên chuyền (IPQC/Patrol)|🧯', '参数|cānshù|Thông số kỹ thuật, thông số máy|🪛', '偏差|piānchā|Sai lệch, độ lệch chuẩn|📟',
    '隔离|gēlí|Cách ly (hàng lỗi / khu vực nghi ngờ)|🔬', '复测|fùcè|Đo lại, kiểm tra lại (Retest)|🚨', '交接|jiāojiē|Bàn giao (ca làm việc, thiết bị, vật tư)|⏱️'
  ], sents: [
    '平时多注意饮食营养并合理安排睡眠，不仅能快速适应高强度工作，还能有效缓解疲劳。|Píngshí duō zhùyì yǐnshí yíngyǎng bìng hélǐ ānpái shuìmián, bùjǐn néng kuàisù shìyìng gāo qiángdù gōngzuò, hái néng yǒuxiào huǎnjiě píláo.|Bình thường chú ý thêm dinh dưỡng ăn uống và sắp xếp giấc ngủ hợp lý, không chỉ giúp nhanh chóng thích nghi với công việc cường độ cao mà còn giảm bớt mệt mỏi hiệu quả.|平时 多 注意 饮食 营养 并 合理 安排 睡眠 不仅 能 快速 适应 高 强 度 工作 还 能 有效 缓解 疲劳',
    '出发前先把随身物品整理好，如果路上遇到堵车就提前联系家人，这样也能节省彼此等待的时间。|Chūfā qián xiān bǎ suíshēn wùpǐn zhěnglǐ hǎo, rúguǒ lùshang yùdào dǔchē jiù tíqián liánxì jiārén, zhèyàng yě néng jiéshěng bǐcǐ děngdài de shíjiān.|Trước khi xuất phát hãy sắp xếp gọn gàng đồ đạc mang theo, nếu trên đường gặp tắc xe thì liên lạc trước với người nhà, như vậy cũng tiết kiệm thời gian chờ đợi của đôi bên.|出发 前 先 把 随身 物品 整理 好 如果 路上 遇到 堵 车 就 提前 联系 家人 这样 也 能 节省 彼此 等待 的 时间',
    '只要各岗位明确分工并主动承担责任，就能大幅提高整体效率，避免反复返工。|Zhǐyào gè gǎngwèi míngquè fēngōng bìng zhǔdòng chéngdān zérèn, jiù néng dàfú tígāo zhěngtǐ xiàolǜ, bìmiǎn fǎnfù fǎngōng.|Chỉ cần các vị trí phân công rõ ràng và chủ động nhận trách nhiệm thì có thể nâng cao đáng kể hiệu suất chung, tránh phải làm đi làm lại nhiều lần.|只要 各 岗位 明确 分工 并 主动 承担 责任 就 能 大 幅 提 高 整体 效率 避免 反复 返工',
    '报表提交前请先仔细核对数据，一旦主管批准通过，就把结果及时反馈给相关部门。|Bàobiǎo tíjiāo qián qǐng xiān zǐxì héduì shùjù, yídàn zhǔguǎn pīzhǔn tōngguò, jiù bǎ jiéguǒ jíshí fǎnkuì gěi xiāngguān bùmén.|Trước khi nộp báo cáo hãy đối chiếu kỹ số liệu trước, một khi quản lý phê duyệt thông qua thì phản hồi ngay kết quả cho các bộ phận liên quan.|报 表 提交 前 请 先 仔细 核对 数据 一旦 主管 批准 通过 就 把 结果 及时 反馈 给 相关 部门',
    '巡检时如果发现设备参数出现偏差，必须立刻停机隔离异常品，并在调整后安排复测。|Xúnjiǎn shí rúguǒ fāxiàn shèbèi cānshù chūxiàn piānchā, bìxū lìkè tíngjī gélí yìchángpǐn, bìng zài tiáozhěng hòu ānpái fùcè.|Khi đi tuần tra kiểm tra nếu phát hiện thông số thiết bị xuất hiện sai lệch, phải lập tức dừng máy cách ly sản phẩm bất thường và sắp xếp đo kiểm lại sau khi hiệu chỉnh.|巡检 时 如果 发现 设备 参数 出现 偏差 必须 立刻 停机 隔离 异常 品 并 在 调整 后 安排 复测',
    '夜班与白班交接时要把异常记录写清楚，同时确认治具和备件状态，确保下一班顺利生产。|Yèbān yǔ báibān jiāojiē shí yào bǎ yìcháng jìlù xiě qīngchu, tóngshí què rèn zhìjù hé bèijiàn zhuàngtài, quèbǎo xià yì bān shùnlì shēngchǎn.|Khi ca đêm và ca ngày bàn giao phải ghi rõ lịch sử bất thường, đồng thời xác nhận tình trạng đồ gá và phụ tùng để đảm bảo ca tiếp theo sản xuất suôn sẻ.|夜 班 与 白 班 交接 时 要 把 异常 记录 写 清楚 同时 确认 治具 和 备件 状态 确保 下 一班 顺利 生产'
  ] },
  { id: 'n12', title: 'Công việc & đời sống 12–14/12', sub: 'Tổng hợp từ HanziType 12–14/12', ico: '🛠️', color: '#10B981', words: [
    '规律|guīlǜ|Có quy luật, đều đặn|🚌', '预算|yùsuàn|Ngân sách, dự trù chi tiêu|🧘', '陪伴|péibàn|Đồng hành, ở bên cạnh|🏡',
    '减轻|jiǎnqīng|Làm nhẹ bớt, giảm bớt (gánh nặng)|🌿', '习惯性|xíguànxìng|Tính thói quen, mang tính quen thuộc|🛒', '充电站|chōngdiànzhàn|Trạm sạc (hoặc nơi tái tạo năng lượng)|☕',
    '落实|luòshí|Triển khai thực tế, đưa vào thực hiện|🧠', '评估|pínggū|Đánh giá, thẩm định|💼', '流程|liúchéng|Quy trình làm việc|📋',
    '督促|dūcù|Đôn đốc, thúc giục|📊', '备忘|bèiwàng|Ghi nhớ, biên bản ghi nhớ|🤝', '同步|tóngbù|Đồng bộ thông tin, cập nhật cùng nhau|📝',
    '节拍|jiépāi|Nhịp chạy chuyền, thời gian chu kỳ (Cycle time)|🏭', '换型|huànxíng|Đổi mã hàng / đổi model trên chuyền (Changeover)|⚙️', '校准|jiàozhǔn|Hiệu chuẩn, cân chỉnh độ chính xác (Calibration)|🔧',
    '抽检|chōujiǎn|Kiểm tra lấy mẫu ngẫu nhiên (Sampling inspection)|🛠️', '防呆|fángdāi|Chống nhầm lẫn, cơ cấu chống sai thao tác (Poka-yoke)|📏', '复产|fùchǎn|Khôi phục sản xuất trở lại|🧰'
  ], sents: [
    '只要保持规律的作息并合理控制预算，就能减轻生活压力，从而有更多时间陪伴家人。|Zhǐyào bǎochí guīlǜ de zuòxī bìng hélǐ kòngzhì yùsuàn, jiù néng jiǎnqīng shēnghuó yālì, cóng\'ér yǒu gèng duō shíjiān péibàn jiārén.|Chỉ cần giữ nhịp sinh hoạt đều đặn và kiểm soát ngân sách hợp lý thì có thể giảm bớt áp lực cuộc sống, từ đó có nhiều thời gian ở bên gia đình hơn.|只要 保持 规律 的 作息 并 合理 控制 预算 就 能 减轻 生活 压力 从而 有 更 多 时间 陪伴 家人',
    '虽然周末天气有点冷，但是我还是习惯性早起走一走，让自己像回到充电站一样恢复精神。|Suīrán zhōumò tiānqì yǒudiǎn lěng, dànshì wǒ háishì xíguànxìng zǎoqǐ zǒu yì zǒu, ràng zìjǐ xiàng huídào chōngdiànzhàn yíyàng huīfù jīngshén.|Tuy thời tiết cuối tuần hơi lạnh, nhưng tôi vẫn theo thói quen dậy sớm đi dạo một chút, để bản thân như quay lại trạm sạc mà hồi phục tinh thần.|虽然 周末 天气 有点 冷 但是 我 还是 习惯性 早 起 走 一 走 让 自己 像 回到 充电站 一样 恢复 精神',
    '会议结束后请尽快把各项计划落实到具体流程中，同时在群里同步进展，避免后续互相督促。|Huìyì jiéshù hòu qǐng jǐnkuài bǎ gè xiàng jìhuà luòshí dào jùtǐ liúchéng zhōng, tóngshí zài qúnlǐ tóngbù jìnzhǎn, bìmiǎn hòuxù hùxiāng dūcù.|Sau khi họp xong hãy nhanh chóng đưa các kế hoạch vào quy trình cụ thể, đồng thời cập nhật đồng bộ tiến độ trong nhóm để tránh về sau phải nhắc nhở qua lại.|会议 结束 后 请 尽快 把 各项 计划 落实 到 具体 流程 中 同时 在 群 里 同步 进展 避免 后续 互相 督促',
    '在正式评估结果出来之前，先写一份备忘记录关键风险，方便大家随时核对和跟进。|Zài zhèngshì pínggū jiéguǒ chūlái zhīqián, xiān xiě yí fèn bèiwàng jìlù guānjiàn fēngxiǎn, fāngbiàn dàjiā suíshí héduì hé gēnjìn.|Trước khi có kết quả đánh giá chính thức, hãy viết trước một bản ghi nhớ lưu lại các rủi ro then chốt để mọi người tiện đối chiếu và theo dõi bất cứ lúc nào.|在 正式 评估 结果 出来 之前 先 写 一份 备忘 记录 关键 风险 方便 大家 随时 核对 和 跟进',
    '每次换型前都要完成设备校准和防呆检查，确认节拍达标后再安排抽检，这样才能顺利复产。|Měi cì huànxíng qián dōu yào wánchéng shèbèi jiàozhǔn hé fángdāi jiǎnchá, què rèn jiépāi dábiāo hòu zài ānpái chōujiǎn, zhèyàng cáinéng shùnlì fùchǎn.|Mỗi lần đổi mã hàng trước đó đều phải hoàn tất hiệu chuẩn thiết bị và kiểm tra chống nhầm, xác nhận nhịp chạy đạt chuẩn rồi mới sắp xếp kiểm tra mẫu, như vậy mới khôi phục sản xuất suôn sẻ được.|每次 换型 前 都 要 完成 设备 校准 和 防呆 检查 确认 节拍 达 标 后 再 安排 抽检 这样 才能 顺利 复产',
    '如果抽检时发现测量数据异常，应立即暂停放行并重新校准仪器，防止不良品流入下一道工序。|Rúguǒ chōujiǎn shí fāxiàn cèliáng shùjù yìcháng, yīng lìjí zàntíng fàngxíng bìng chóngxīn jiàozhǔn yíqì, fángzhǐ bùliángpǐn liúrù xià yí dào gōngxù.|Nếu khi kiểm tra mẫu phát hiện số liệu đo lường bất thường, cần lập tức tạm dừng cho qua và hiệu chuẩn lại dụng cụ, ngăn chặn hàng lỗi chảy sang công đoạn tiếp theo.|如果 抽检 时 发现 测量 数据 异常 应 立 即 暂停 放行 并 重新 校准 仪器 防止 不良 品 流入 下 一道 工序'
  ] },
  { id: 'n13', title: 'Công việc & đời sống 14–16/12', sub: 'Tổng hợp từ HanziType 14–16/12', ico: '📚', color: '#EC4899', words: [
    '坚持|jiānchí|Kiên trì, duy trì|🧺', '储蓄|chǔxù|Tiết kiệm tiền, tích lũy|💤', '分担|fēndān|San sẻ, cùng gánh vác|👨‍👩‍👧',
    '舒适|shūshì|Thoải mái, dễ chịu|🚶', '顺便|shùnbiàn|Tiện thể, nhân tiện|🍎', '跟进|gēnjìn|Theo dõi sát sao, bám sát tiến độ|🗂️',
    '复盘|fùpán|Nhìn lại, rà soát sau khi làm xong (Review)|📣', '审批|shěnpī|Xét duyệt, phê duyệt|✅', '统筹|tǒngchóu|Điều hành tổng thể, bao quát chung|🕐',
    '归档|guīdàng|Lưu trữ hồ sơ, sắp xếp vào kho lưu|🧾', '对齐|duìqí|Thống nhất quan điểm/mục tiêu (Align)|📌', '首件|shǒujiàn|Hàng mẫu đầu ca / đầu lô (FAI)|🔩',
    '待料|dàiliào|Chờ vật tư, thiếu nguyên liệu trên chuyền|🦺', '返工|fǎngōng|Làm lại hàng lỗi (Rework)|📦', '追溯|zhuīsù|Truy xuất nguồn gốc (Traceability)|🔌',
    '满载|mǎnzài|Chạy đủ tải, hết công suất thiết kế|🧪', '放空|fàngkōng|Chạy không tải, xả trống|🚧'
  ], sents: [
    '只要每天坚持锻炼并适当储蓄，不仅能让生活环境更舒适，还能在家里互相分担家务。|Zhǐyào měitiān jiānchí duànliàn bìng shìdàng chǔxù, bùjǐn néng ràng shēnghuó huánjìng gèng shūshì, hái néng zài jiālǐ hùxiāng fēndān jiāwù.|Chỉ cần mỗi ngày kiên trì tập luyện và tích lũy hợp lý, không chỉ giúp môi trường sống thoải mái hơn mà còn san sẻ việc nhà với nhau trong gia đình.|只要 每天 坚持 锻炼 并 适当 储蓄 不仅 能 让 生活 环境 更 舒适 还 能 在 家里 互相 分担 家务',
    '如果周末有朋友聚会，你可以顺便带点水果过去，不过记得别太晚才回家。|Rúguǒ zhōumò yǒu péngyou jùhuì, nǐ kěyǐ shùnbiàn dài diǎn shuǐguǒ guòqù, búguò jìde bié tài wǎn cái huíjiā.|Nếu cuối tuần có buổi gặp gỡ bạn bè thì bạn có thể tiện tay mang ít trái cây qua đó, nhưng nhớ đừng về nhà quá muộn.|如果 周末 有 朋友 聚会 你 可以 顺便 带 点 水果 过去 不过 记得 别 太 晚 才 回家',
    '项目上线后我们要及时复盘问题，把经验归档保存，同时和各组对齐下一阶段的跟进重点。|Xiàngmù shàngxiàn hòu wǒmen yào jíshí fùpán wèntí, bǎ jīngyàn guīdàng bǎocún, tóngshí hé gè zǔ duìqí xià yì jiēduàn de gēnjìn zhòngdiǎn.|Sau khi dự án lên sóng chúng ta cần kịp thời rà soát lại vấn đề, lưu trữ kinh nghiệm vào hồ sơ, đồng thời thống nhất với các nhóm trọng điểm theo dõi ở giai đoạn tiếp theo.|项目 上线 后 我们 要 及时 复盘 问题 把 经验 归档 保存 同时 和 各 组 对齐 下 一 阶 段 的 跟进 重点',
    '申请单提交前请先由负责人统筹核查，等审批通过后再正式执行。|Shēnqǐngdān tíjiāo qián qǐng xiān yóu fùzérén tǒngchóu héchá, děng shěnpī tōngguò hòu zài zhèngshì zhíxíng.|Trước khi nộp phiếu đề xuất hãy để người phụ trách điều phối kiểm tra tổng thể trước, đợi phê duyệt thông qua rồi mới chính thức thực hiện.|申 请 单 提交 前 请 先 由 负责人 统筹 核查 等 审批 通过 后 再 正式 执行',
    '首件确认合格后产线才能满载运行，如果遇到待料情况就要及时调整排程，尽量减少返工。|Shǒujiàn què rèn hégé hòu chǎnxiàn cáinéng mǎnzài yùnxíng, rúguǒ yùdào dàiliào qíngkuàng jiù yào jíshí tiáozhěng páichéng, jǐnliàng jiǎnshǎo fǎngōng.|Sau khi xác nhận hàng mẫu đầu đạt chuẩn thì dây chuyền mới có thể chạy đủ tải, nếu gặp tình trạng chờ vật tư thì cần điều chỉnh lịch trình kịp thời để giảm tối đa việc làm lại.|首件 确认 合格 后 产 线 才能 满载 运行 如果 遇到 待料 情况 就要 及时 调整 排 程 尽 量 减 少 返工',
    '一旦发现批次异常，必须立刻做好物料追溯并暂停放空测试，查明原因后再继续生产。|Yídàn fāxiàn pīcì yìcháng, bìxū lìkè zuòhǎo wùliào zhuīsù bìng zàntíng fàngkōng cèshì, chámíng yuányīn hòu zài jìxù shēngchǎn.|Một khi phát hiện bất thường theo lô, phải lập tức truy xuất nguồn gốc vật liệu và tạm dừng chạy thử không tải, làm rõ nguyên nhân rồi mới tiếp tục sản xuất.|一旦 发现 批次 异常 必须 立刻 做好 物 料 追溯 并 暂停 放空 测试 查明 原因 后 再 继续 生产'
  ] },
  { id: 'n14', title: 'Công việc & đời sống 16–18/12', sub: 'Tổng hợp từ HanziType 16–18/12', ico: '🔖', color: '#14B8A6', words: [
    '规律化|guīlǜhuà|Chuẩn hóa theo nề nếp, đều đặn|📅', '采购单|cǎigòudān|Danh sách mua sắm|🎒', '收纳|shōunà|Cất gọn, lưu trữ đồ đạc|🧹',
    '补觉|bǔjiào|Ngủ bù|💡', '照料|zhàoliào|Chăm sóc, săn sóc|🪴', '商议|shāngyì|Bàn bạc, thống nhất|🛍️',
    '复核|fùhé|Kiểm tra lại, rà soát lần hai|💬', '沉淀|chéndiàn|Tích lũy kinh nghiệm, đúc kết|🔍', '排期|páiqī|Lên lịch trình, xếp lịch|📎',
    '督导|dūdǎo|Giám sát, hướng dẫn đôn đốc|🖇️', '纪要|jìyào|Biên bản tóm tắt (cuộc họp)|🏢', '对齐会|duìqíhuì|Cuộc họp đồng bộ mục tiêu/thông tin|📈',
    '首检|shǒujiǎn|Kiểm tra sản phẩm đầu ca/đầu lô|🧯', '缺料|quēliào|Thiếu vật tư, hụt nguyên liệu|🪛', '报废率|bàofèilǜ|Tỷ lệ phế phẩm|📟',
    '防错|fángcuò|Cơ chế phòng ngừa sai sót|🔬', '满产|mǎnchǎn|Chạy hết công suất, sản xuất tối đa|🚨', '复线|fùxiàn|Khôi phục lại dây chuyền|⏱️'
  ], sents: [
    '最近换季容易犯困，所以我打算先补觉再做收纳，顺便把采购单列出来。|Zuìjìn huànjì róngyì fànkùn, suǒyǐ wǒ dǎsuàn xiān bǔjiào zài zuò shōunà, shùnbiàn bǎ cǎigòudān liè chūlái.|Dạo này giao mùa dễ buồn ngủ, nên tôi định ngủ bù trước rồi mới cất dọn đồ đạc, tiện thể lập sẵn danh sách mua sắm.|最近 换 季 容易 犯 困 所以 我 打算 先 补觉 再 做 收纳 顺便 把 采购单 列 出 来',
    '家里老人需要多照料，我们今晚一起商议一下，尽量让作息规律化。|Jiālǐ lǎorén xūyào duō zhàoliào, wǒmen jīnwǎn yìqǐ shāngyì yíxià, jǐnliàng ràng zuòxī guīlǜhuà.|Người lớn trong nhà cần được chăm sóc nhiều hơn, tối nay chúng ta cùng bàn bạc một chút, cố gắng đưa nhịp sinh hoạt vào nề nếp.|家里 老人 需要 多 照料 我们 今晚 一起 商议 一下 尽量 让 作息 规律化',
    '开完对齐会后请尽快整理纪要并更新排期，再交由负责人复核确认。|Kāiwán duìqíhuì hòu qǐng jǐnkuài zhěnglǐ jìyào bìng gēngxīn páiqī, zài jiāoyóu fùzérén fùhé què rèn.|Sau khi họp đồng bộ xong hãy nhanh chóng tổng hợp biên bản và cập nhật lịch trình, rồi chuyển cho người phụ trách kiểm tra lại để xác nhận.|开 完 对齐会 后 请 尽快 整理 纪要 并 更新 排期 再 交 由 负责人 复核 确认',
    '项目收尾阶段要做好经验沉淀，同时由各组督导跟进遗留问题。|Xiàngmù shōuwěi jiēduàn yào zuòhǎo jīngyàn chéndiàn, tóngshí yóu gè zǔ dū dǎo gēnjìn yíliú wèntí.|Giai đoạn kết thúc dự án cần làm tốt việc đúc kết kinh nghiệm, đồng thời để giám sát các nhóm bám sát các vấn đề còn tồn đọng.|项目 收 尾 阶段 要 做好 经验 沉淀 同时 由 各 组 督导 跟进 遗 留 问 题',
    '首检通过并确认防错无误后才能复线，一旦出现缺料就要立刻上报调整。|Shǒujiǎn tōngguò bìng què rèn fángcuò wúwù hòu cáinéng fùxiàn, yídàn chūxiàn quēliào jiù yào lìkè shàngbào tiáozhěng.|Kiểm tra đầu ca đạt và xác nhận cơ chế chống sai không có vấn đề mới được khôi phục dây chuyền, một khi thiếu vật tư thì phải báo cáo điều chỉnh ngay.|首检 通过 并 确认 防错 无 误 后 才能 复线 一旦 出现 缺料 就要 立刻 上报 调整',
    '维持满产的同时必须盯紧报废率，发现异常参数及时停机排查。|Wéichí mǎnchǎn de tóngshí bìxū dīngjǐn bàofèilǜ, fāxiàn yìcháng cānshù jíshí tíngjī páichá.|Vừa duy trì chạy hết công suất vừa phải bám sát tỷ lệ phế phẩm, phát hiện thông số bất thường thì dừng máy kiểm tra kịp thời.|维持 满产 的 同时 必须 盯 紧 报废率 发 现 异 常 参数 及时 停机 排 查'
  ] },
  { id: 'n15', title: 'Công việc & đời sống 19–21/12', sub: 'Tổng hợp từ HanziType 19–21/12', ico: '🎯', color: '#6366F1', words: [
    '保暖|bǎonuǎn|Giữ ấm|🌙', '采购员|cǎigòuyuán|Người đi mua sắm / phụ trách mua hàng|🚌', '晾晒|liàngshài|Phơi phóng, hong khô|🧘',
    '作息表|zuòxībiǎo|Thời gian biểu sinh hoạt|🏡', '叮嘱|dīngzhǔ|Dặn dò kỹ lưỡng|🌿', '清淡|qīngdàn|Thanh đạm, ít dầu mỡ|🛒',
    '交办|jiāobàn|Giao việc, ủy thác thực hiện|🧠', '核销|héxiāo|Đối trừ, quyết toán/thanh toán chứng từ|💼', '台账|táizhàng|Sổ theo dõi, bảng kê hệ thống (Ledger)|📋',
    '催办|cuībàn|Thúc giục xử lý công việc|📊', '定稿|dìnggǎo|Chốt bản thảo cuối cùng|🤝', '传阅|chuányuè|Chuyển xem lần lượt (tài liệu/thông báo)|📝',
    '换料|huànliào|Đổi cuộn/lô vật liệu trên máy|🏭', '清线|qīngxiàn|Dọn sạch vật tư/sản phẩm cũ trên chuyền|⚙️', '点位|diǎnwèi|Tọa độ/điểm thao tác, điểm kiểm tra|🔧',
    '误判|wùpàn|Đánh giá nhầm, báo lỗi giả (False call)|🛠️', '锁机|suǒjī|Khóa máy tự động khi có cảnh báo|📏', '复机|fùjī|Khởi động chạy lại máy sau khi xử lý|🧰'
  ], sents: [
    '天气转冷后记得多穿衣保暖，饮食尽量清淡一些，晚上按作息表休息，出门前别忘了把刚晾晒好的衣物收进屋。|Tiānqì zhuǎn lěng hòu jìde duō chuānyī bǎonuǎn, yǐnshí jǐnliàng qīngdàn yìxiē, wǎnshang àn zuòxībiǎo xiūxi, chūmén qián bié wàngle bǎ gāng liàngshài hǎo de yīwù shōu jìn wū.|Trời trở lạnh thì nhớ mặc thêm đồ giữ ấm, ăn uống cố gắng thanh đạm một chút, tối nghỉ ngơi theo thời gian biểu, trước khi ra ngoài đừng quên cất quần áo vừa phơi vào nhà.|天气 转 冷 后 记得 多 穿 衣 保暖 饮食 尽量 清淡 一些 晚上 按 作息表 休息 出 门前 别 忘 了 把 刚 晾晒 好 的 衣物 收 进屋',
    '临出门前家人又叮嘱了几句，让我顺便问问采购员本周的日用品清单有没有漏记。|Lín chūmén qián jiārén yòu dīngzhǔ le jǐ jù, ràng wǒ shùnbiàn wènwen cǎigòuyuán běn zhōu de rìyòngpǐn qīngdān yǒuméiyǒu lòujì.|Trước lúc ra khỏi cửa người nhà lại dặn dò thêm vài câu, bảo tôi tiện thể hỏi nhân viên mua hàng xem danh sách đồ dùng tuần này có ghi thiếu gì không.|临 出 门前 家人 又 叮嘱 了 几句 让 我 顺便 问问 采购员 本 周 的 日 用 品 清单 有没有 漏 记',
    '交办下来的材料先做台账登记并传阅确认，等定稿后再提交财务核销，别忘了对超时项及时催办。|Jiāobàn xiàlái de cáiliào xiān zuò táizhàng dēngjì bìng chuányuè què rèn, děng dìnggǎo hòu zài tíjiāo cáiwù héxiāo, bié wàngle duì chāoshí xiàng jíshí cuī bàn.|Tài liệu được giao xuống hãy lập sổ theo dõi và chuyển xem xác nhận trước, đợi chốt bản thảo rồi mới nộp kế toán đối trừ, đừng quên đôn đốc kịp thời các mục trễ hạn.|交办 下来 的 材料 先 做 台账 登记 并 传阅 确认 等 定稿 后 再 提交 财务 核销 别 忘 了 对 超 时 项 及时 催办',
    '换料前必须先完成清线并核对点位，如果出现误判导致锁机，查明原因并解除报警后才能复机。|Huànliào qián bìxū xiān wánchéng qīngxiàn bìng héduì diǎnwèi, rúguǒ chūxiàn wùpàn dǎozhì suǒjī, chámíng yuányīn bìng jiěchú bàojǐng hòu cáinéng fùjī.|Trước khi đổi vật liệu phải hoàn tất dọn chuyền và đối chiếu điểm thao tác trước, nếu xảy ra báo lỗi giả dẫn đến khóa máy thì làm rõ nguyên nhân và xóa cảnh báo xong mới được mở lại máy.|换料 前 必须 先 完成 清线 并 核对 点位 如果 出现 误判 导致 锁机 查明 原因 并 解除 报 警 后 才能 复机',
    '为了减少误判造成的停机损失，班组要定期更新点位台账，并在每次清线后复核换料记录。|Wèile jiǎnshǎo wùpàn zàochéng de tíngjī sǔnshī, bānzǔ yào dìngqī gēngxīn diǎnwèi táizhàng, bìng zài měi cì qīngxiàn hòu fùhé huànliào jìlù.|Để giảm thiệt hại dừng máy do đánh giá nhầm, tổ sản xuất cần cập nhật sổ điểm định kỳ và kiểm tra lại nhật ký đổi vật liệu sau mỗi lần dọn chuyền.|为了 减少 误判 造成 的 停机 损失 班 组 要 定期 更新 点位 台账 并 在 每次 清线 后 复核 换料 记录'
  ] },
  { id: 'n16', title: 'Công việc & đời sống 20–22/12', sub: 'Tổng hợp từ HanziType 20–22/12', ico: '🏷️', color: '#F97316', words: [
    '保暖衣|bǎonuǎnyī|Áo giữ nhiệt|☕', '备餐|bèicān|Chuẩn bị bữa ăn trước|🧺', '通风|tōngfēng|Thông gió, mở cửa cho thoáng|💤',
    '记账|jìzhàng|Ghi chép chi tiêu|👨‍👩‍👧', '早睡|zǎoshuì|Đi ngủ sớm|🚶', '添衣|tiānyī|Mặc thêm áo|🍎',
    '周报|zhōubào|Báo cáo tuần|🗂️', '立项|lìxiàng|Lập dự án, duyệt đề tài mới|📣', '交底|jiāodǐ|Quán triệt kỹ thuật / bàn giao chi tiết đầu việc|✅',
    '核查|héchá|Kiểm tra xác minh lại|🕐', '留痕|liúhén|Lưu vết, lưu bằng chứng hồ sơ|🧾', '签字|qiānzì|Ký tên xác nhận|📌',
    '调机|tiáojī|Căn chỉnh máy móc (Setup/Tune)|🔩', '治具码|zhìjùmǎ|Mã đồ gá / mã Jig|🦺', '首件单|shǒujiàndān|Phiếu xác nhận hàng mẫu đầu (FAI sheet)|📦',
    '卡料|kǎliào|Kẹt vật liệu trong máy|🔌', '报警码|bàojǐngmǎ|Mã lỗi cảnh báo (Alarm code)|🧪', '复检|fùjiǎn|Kiểm tra lại lần hai|🚧'
  ], sents: [
    '今天降温比较明显，出门记得添衣和穿保暖衣，晚上回来先给房间通风，再简单备餐。|Jīntiān jiàngwēn bǐjiào míngxiǎn, chūmén jìde tiānyī hé chuān bǎonuǎnyī, wǎnshang huílái xiān gěi fángjiān tōngfēng, zài jiǎndān bèicān.|Hôm nay nhiệt độ giảm khá rõ, ra ngoài nhớ mặc thêm áo và áo giữ nhiệt, tối về nhà thì mở thông gió cho phòng trước rồi hãy chuẩn bị bữa ăn đơn giản.|今天 降 温 比较 明显 出门 记得 添衣 和 穿 保暖衣 晚上 回来 先 给 房间 通风 再 简单 备餐',
    '如果每天坚持记账并尽量早睡，不仅能看清开销去向，第二天精神也会好很多。|Rúguǒ měitiān jiānchí jìzhàng bìng jǐnliàng zǎoshuì, bùjǐn néng kànqīng kāixiāo qùxiàng, dì èr tiān jīngshén yě huì hǎo hěnduō.|Nếu mỗi ngày kiên trì ghi chép chi tiêu và cố gắng đi ngủ sớm thì không chỉ nắm rõ tiền đi đâu mà tinh thần hôm sau cũng tốt hơn nhiều.|如果 每天 坚持 记账 并 尽量 早睡 不仅 能 看清 开 销 去向 第二天 精神 也 会 好 很多',
    '新项目立项后要先开会交底，把关键节点核查清楚并做好留痕，最后由主管签字确认。|Xīn xiàngmù lìxiàng hòu yào xiān kāihuì jiāodǐ, bǎ guānjiàn jiédiǎn héchá qīngchu bìng zuòhǎo liúhén, zuìhòu yóu zhǔguǎn qiānzì què rèn.|Sau khi lập dự án mới cần họp quán triệt chi tiết trước, kiểm tra rõ các mốc quan trọng và lưu vết hồ sơ, cuối cùng do quản lý ký tên xác nhận.|新 项目 立项 后 要 先 开会 交底 把 关键 节点 核查 清楚 并 做好 留痕 最后 由 主管 签字 确认',
    '提交周报前请把本周的异常数据再核查一遍，这样既方便领导决策，也避免后续沟通反复。|Tíjiāo zhōubào qián qǐng bǎ běn zhōu de yìcháng shùjù zài héchá yíbiàn, zhèyàng jì fāngbiàn lǐngdǎo juécè, yě bìmiǎn hòuxù gōutōng fǎnfù.|Trước khi nộp báo cáo tuần hãy kiểm tra lại các số liệu bất thường trong tuần một lần nữa, như vậy vừa tiện cho cấp trên quyết định vừa tránh trao đổi qua lại nhiều lần về sau.|提交 周报 前 请 把 本 周 的 异常 数据 再 核查 一遍 这样 既 方便 领导 决策 也 避免 后续 沟通 反复',
    '开线调机时要先核对治具码并填写首件单，如果出现卡料或异常报警码，必须处理完并复检合格才能继续。|Kāixiàn tiáojī shí yào xiān héduì zhìjùmǎ bìng tiánxiě shǒujiàndān, rúguǒ chūxiàn kǎliào huò yìcháng bàojǐngmǎ, bìxū chǔlǐ wán bìng fùjiǎn hégé cáinéng jìxù.|Khi mở chuyền căn chỉnh máy phải đối chiếu mã đồ gá và điền phiếu hàng mẫu đầu trước, nếu xảy ra kẹt vật liệu hoặc mã lỗi cảnh báo bất thường thì phải xử lý xong và kiểm tra lại đạt chuẩn mới được chạy tiếp.|开 线 调机 时 要 先 核对 治具码 并 填写 首件单 如果 出现 卡料 或 异常 报警码 必须 处理 完 并 复检 合格 才能 继续',
    '每次解决卡料问题后都要记录报警码，方便下一班技术员快速对照并复检设备状态。|Měi cì jiějué kǎliào wèntí hòu dōu yào jìlù bàojǐngmǎ, fāngbiàn xià yì bān jìshùyuán kuàisù duìzhào bìng fùjiǎn shèbèi zhuàngtài.|Sau mỗi lần xử lý sự cố kẹt vật liệu đều phải ghi lại mã cảnh báo, giúp kỹ thuật viên ca sau đối chiếu nhanh và kiểm tra lại tình trạng thiết bị.|每次 解决 卡料 问题 后 都 要 记录 报警码 方便 下 一班 技 术 员 快速 对照 并 复检 设备 状态'
  ] }
];
/* ---- Mở nội dung theo ngày + pinyin tạm thời ---- */
Object.assign(EXTRA_PY, { '你的': 'nǐ de', '我的': 'wǒ de', '没有': 'méi yǒu', '时候': 'shíhou', '办': 'bàn', '张': 'zhāng', '多': 'duō', '一下': 'yíxià', '件': 'jiàn', '能': 'néng', '到': 'dào', '双': 'shuāng', '回': 'huí', '吧': 'ba', '加': 'jiā' });
/* Pinyin cho từ lẻ trong câu của các đợt HanziType (n9–n16) */
Object.assign(EXTRA_PY, { '虽然': 'suī rán', '最近': 'zuì jìn', '比较': 'bǐ jiào', '晚': 'wǎn', '但是': 'dàn shì', '还是': 'hái shì', '尽量': 'jǐn liàng', '每天': 'měi tiān', '保持': 'bǎo chí', '身体': 'shēn tǐ', '如果': 'rú guǒ', '经过': 'jīng guò', '就': 'jiù', '帮': 'bāng', '一瓶': 'yì píng', '早点': 'zǎo diǎn', '为了': 'wèi le', '赶上': 'gǎn shàng', '本': 'běn', '周': 'zhōu', '交付': 'jiāo fù', '各': 'gè', '提前': 'tí qián', '并': 'bìng', '前': 'qián', '最终': 'zuì zhōng', '方案': 'fāng àn', '把': 'bǎ', '问题': 'wèn tí', '清楚': 'qīng chu', '向': 'xiàng', '主管': 'zhǔ guǎn', '以免': 'yǐ miǎn', '下': 'xià', '一班': 'yì bān', '出现': 'chū xiàn', '误解': 'wù jiě', '产': 'chǎn', '线': 'xiàn', '突然': 'tū rán', '工': 'gōng', '程': 'chéng', '部': 'bù', '立刻': 'lì kè', '过来': 'guò lái', '设备': 'shè bèi', '同时': 'tóng shí', '更换': 'gēng huàn', '损坏': 'sǔn huài', '和': 'hé', '只要': 'zhǐ yào', '按时': 'àn shí', '库存': 'kù cún', '减少': 'jiǎn shǎo', '提高': 'tí gāo', '生产': 'shēng chǎn', '白天': 'bái tiān', '房间': 'fáng jiān', '好好': 'hǎo hāo', '生': 'shēng', '活': 'huó', '品': 'pǐn', '所以': 'suǒ yǐ', '跟': 'gēn', '看看': 'kàn kan', '家里': 'jiā lǐ', '还有': 'hái yǒu', '地方': 'dì fang', '组': 'zǔ', '必须': 'bì xū', '加强': 'jiā qiáng', '万': 'wàn', '别': 'bié', '等到': 'děng dào', '临近': 'lín jìn', '才': 'cái', '匆忙': 'cōng máng', '一旦': 'yí dàn', '项目': 'xiàng mù', '调整': 'tiáo zhěng', '相关': 'xiāng guān', '人员': 'rén yuán', '这样': 'zhè yàng', '大家': 'dà jiā', '才能': 'cái néng', '及时': 'jí shí', '重新': 'chóng xīn', '规划': 'guī huà', '开': 'kāi', '做好': 'zuò hǎo', '现': 'xiàn', '异': 'yì', '常': 'cháng', '及': 'jí', '时': 'shí', '处': 'chǔ', '理': 'lǐ', '避免': 'bì miǎn', '因为': 'yīn wèi', '而': 'ér', '影响': 'yǐng xiǎng', '批': 'pī', '物': 'wù', '料': 'liào', '达': 'dá', '不到': 'bú dào', '标准': 'biāo zhǔn', '不能': 'bù néng', '直接': 'zhí jiē', '按': 'àn', '规': 'guī', '定': 'dìng', '是否': 'shì fǒu', '平时': 'píng shí', '饮食': 'yǐn shí', '合理': 'hé lǐ', '睡眠': 'shuì mián', '不仅': 'bù jǐn', '快速': 'kuài sù', '强': 'qiáng', '度': 'dù', '还': 'hái', '有效': 'yǒu xiào', '疲劳': 'pí láo', '出发': 'chū fā', '随身': 'suí shēn', '物品': 'wù pǐn', '路上': 'lù shang', '遇到': 'yù dào', '堵': 'dǔ', '车': 'chē', '家人': 'jiā rén', '也': 'yě', '彼此': 'bǐ cǐ', '等待': 'děng dài', '岗位': 'gǎng wèi', '明确': 'míng què', '主动': 'zhǔ dòng', '承担': 'chéng dān', '大': 'dà', '幅': 'fú', '提': 'tí', '整体': 'zhěng tǐ', '反复': 'fǎn fù', '报': 'bào', '表': 'biǎo', '提交': 'tí jiāo', '仔细': 'zǐ xì', '数据': 'shù jù', '通过': 'tōng guò', '结果': 'jié guǒ', '发现': 'fā xiàn', '异常': 'yì cháng', '后': 'hòu', '夜': 'yè', '班': 'bān', '与': 'yǔ', '白': 'bái', '记录': 'jì lù', '写': 'xiě', '状态': 'zhuàng tài', '确保': 'què bǎo', '顺利': 'shùn lì', '控制': 'kòng zhì', '生活': 'shēng huó', '压力': 'yā lì', '从而': 'cóng ér', '更': 'gèng', '有点': 'yǒu diǎn', '早': 'zǎo', '起': 'qǐ', '走': 'zǒu', '让': 'ràng', '自己': 'zì jǐ', '像': 'xiàng', '回到': 'huí dào', '一样': 'yí yàng', '恢复': 'huī fù', '精神': 'jīng shén', '会议': 'huì yì', '结束': 'jié shù', '尽快': 'jǐn kuài', '各项': 'gè xiàng', '计划': 'jì huà', '具体': 'jù tǐ', '中': 'zhōng', '群': 'qún', '里': 'lǐ', '进展': 'jìn zhǎn', '后续': 'hòu xù', '互相': 'hù xiāng', '正式': 'zhèng shì', '出来': 'chū lái', '之前': 'zhī qián', '一份': 'yí fèn', '关键': 'guān jiàn', '风险': 'fēng xiǎn', '方便': 'fāng biàn', '随时': 'suí shí', '每次': 'měi cì', '都': 'dōu', '标': 'biāo', '测量': 'cè liáng', '应': 'yīng', '立': 'lì', '即': 'jí', '暂停': 'zàn tíng', '仪器': 'yí qì', '防止': 'fáng zhǐ', '不良': 'bù liáng', '流入': 'liú rù', '一道': 'yí dào', '工序': 'gōng xù', '锻炼': 'duàn liàn', '适当': 'shì dàng', '环境': 'huán jìng', '家务': 'jiā wù', '带': 'dài', '水果': 'shuǐ guǒ', '过去': 'guò qù', '不过': 'bú guò', '记得': 'jì de', '上线': 'shàng xiàn', '经验': 'jīng yàn', '保存': 'bǎo cún', '阶': 'jiē', '段': 'duàn', '重点': 'zhòng diǎn', '申': 'shēn', '单': 'dān', '由': 'yóu', '负责人': 'fù zé rén', '等': 'děng', '执行': 'zhí xíng', '合格': 'hé gé', '运行': 'yùn xíng', '情况': 'qíng kuàng', '就要': 'jiù yào', '排': 'pái', '尽': 'jǐn', '量': 'liàng', '减': 'jiǎn', '少': 'shǎo', '批次': 'pī cì', '测试': 'cè shì', '查明': 'chá míng', '原因': 'yuán yīn', '继续': 'jì xù', '换': 'huàn', '季': 'jì', '容易': 'róng yì', '犯': 'fàn', '困': 'kùn', '打算': 'dǎ suàn', '做': 'zuò', '列': 'liè', '出': 'chū', '老人': 'lǎo rén', '今晚': 'jīn wǎn', '完': 'wán', '更新': 'gēng xīn', '交': 'jiāo', '收': 'shōu', '尾': 'wěi', '阶段': 'jiē duàn', '遗': 'yí', '留': 'liú', '问': 'wèn', '题': 'tí', '无': 'wú', '误': 'wù', '上报': 'shàng bào', '维持': 'wéi chí', '盯': 'dīng', '紧': 'jǐn', '查': 'chá', '转': 'zhuǎn', '穿': 'chuān', '衣': 'yī', '一些': 'yì xiē', '门前': 'mén qián', '忘': 'wàng', '刚': 'gāng', '衣物': 'yī wù', '进屋': 'jìn wū', '临': 'lín', '又': 'yòu', '几句': 'jǐ jù', '问问': 'wèn wen', '日': 'rì', '清单': 'qīng dān', '有没有': 'yǒu méi yǒu', '漏': 'lòu', '记': 'jì', '下来': 'xià lái', '材料': 'cái liào', '登记': 'dēng jì', '财务': 'cái wù', '对': 'duì', '超': 'chāo', '项': 'xiàng', '导致': 'dǎo zhì', '解除': 'jiě chú', '警': 'jǐng', '造成': 'zào chéng', '损失': 'sǔn shī', '定期': 'dìng qī', '降': 'jiàng', '温': 'wēn', '明显': 'míng xiǎn', '出门': 'chū mén', '回来': 'huí lái', '简单': 'jiǎn dān', '看清': 'kàn qīng', '销': 'xiāo', '去向': 'qù xiàng', '第二天': 'dì èr tiān', '很多': 'hěn duō', '新': 'xīn', '节点': 'jié diǎn', '最后': 'zuì hòu', '既': 'jì', '领导': 'lǐng dǎo', '决策': 'jué cè', '填写': 'tián xiě', '或': 'huò', '处理': 'chǔ lǐ', '解决': 'jiě jué', '技': 'jì', '术': 'shù', '员': 'yuán', '对照': 'duì zhào' });
const FRESH_PY = new Set(), FRESH_INFO = { next: 0 };
(function () {
  const [y, m, d] = DRIP_START.split('-').map(Number), now = Date.now(), DAY = 864e5;
  const oldPy = new Set(); UNITS.forEach(u => { u.words.forEach(w => oldPy.add(w.py)); u.sents.forEach(s => oldPy.add(s.py)); });
  const ev = [];
  DRIP.forEach((c, i) => {
    const rel = new Date(y, m - 1, d + Math.floor(i / DRIP_PER_WEEK) * DRIP_DAYS).getTime(), until = new Date(y, m - 1, d + Math.floor(i / DRIP_PER_WEEK) * DRIP_DAYS + FRESH_DAYS).getTime();
    if (rel > now) { ev.push(rel); return; }
    const u = unit(c.id, c.title, c.sub, c.ico, c.color, c.words, c.sents);
    u.rel = rel; u.until = until; u.isNew = until > now;
    if (u.isNew) { ev.push(until); u.words.forEach(w => { if (!oldPy.has(w.py)) FRESH_PY.add(w.py); }); u.sents.forEach(s => { if (!oldPy.has(s.py)) FRESH_PY.add(s.py); }); }
    UNITS.push(u);
  });
  FRESH_INFO.next = ev.length ? Math.min.apply(null, ev) : 0;
})();
