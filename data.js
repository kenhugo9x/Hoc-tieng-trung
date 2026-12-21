/* ===== DỮ LIỆU HỌC TIẾNG TRUNG (cho người Việt) =====
 * Từ:   "chữ|pinyin|nghĩa Việt|emoji"
 * Câu:  "chữ Hán|pinyin|nghĩa Việt|token1 token2 ..."  (token dùng cho bài ghép câu)
 */
const pw = s => { const [zh, py, vi, ico] = s.split('|'); return { zh, py, vi, ico }; };
const ps = s => { const [zh, py, vi, t] = s.split('|'); return { zh, py, vi, t: t.split(' ') }; };
const unit = (id, title, sub, ico, color, words, sents) =>
  ({ id, title, sub, ico, color, words: words.map(pw), sents: sents.map(ps) });

const UNITS = [
  unit('u1', 'Chào hỏi', 'Xin chào, cảm ơn, tạm biệt', '👋', '#1FA99A', [
    '你好|nǐ hǎo|Xin chào|👋', '您好|nín hǎo|Chào (lịch sự)|🙇', '早上好|zǎoshang hǎo|Chào buổi sáng|🌅',
    '谢谢|xièxie|Cảm ơn|🙏', '不客气|bú kèqi|Không có gì|😊', '对不起|duìbuqǐ|Xin lỗi|😔',
    '没关系|méi guānxi|Không sao đâu|👌', '再见|zàijiàn|Tạm biệt|🖐️', '晚安|wǎn\'ān|Chúc ngủ ngon|🌙',
    '请|qǐng|Xin mời / Làm ơn|🤲', '是|shì|Là / Vâng|✅', '不|bù|Không|❌', '好|hǎo|Tốt / Khỏe|👍',
    '见|jiàn|Gặp|🤝', '我|wǒ|Tôi|🙋', '你|nǐ|Bạn|🫵', '很|hěn|Rất|➕', '吗|ma|(trợ từ nghi vấn)|❔'
  ], [
    '谢谢你！|Xièxie nǐ!|Cảm ơn bạn!|谢谢 你',
    '不客气，再见！|Bú kèqi, zàijiàn!|Không có gì, tạm biệt!|不客气 再见',
    '对不起，没关系。|Duìbuqǐ, méi guānxi.|Xin lỗi — Không sao đâu.|对不起 没关系',
    '你好吗？|Nǐ hǎo ma?|Bạn khỏe không?|你 好 吗',
    '我很好，谢谢。|Wǒ hěn hǎo, xièxie.|Tôi khỏe, cảm ơn.|我 很 好 谢谢',
    '早上好，你好吗？|Zǎoshang hǎo, nǐ hǎo ma?|Chào buổi sáng, bạn khỏe không?|早上好 你 好 吗',
    '晚安，再见。|Wǎn\'ān, zàijiàn.|Chúc ngủ ngon, tạm biệt.|晚安 再见'
  ]),

  unit('u2', 'Làm quen', 'Tên, quốc tịch, nghề nghiệp', '🤝', '#3B82F6', [
    '他|tā|Anh ấy|👨', '她|tā|Cô ấy|👩', '我们|wǒmen|Chúng tôi|👥', '叫|jiào|Tên là / Gọi là|🏷️',
    '名字|míngzi|Tên|📛', '什么|shénme|Cái gì|❓', '人|rén|Người|🧍', '越南|Yuènán|Việt Nam|🇻🇳',
    '中国|Zhōngguó|Trung Quốc|🇨🇳', '学生|xuésheng|Học sinh|🎒', '老师|lǎoshī|Giáo viên|👩‍🏫',
    '朋友|péngyou|Bạn bè|🧑‍🤝‍🧑', '认识|rènshi|Quen biết|🪪', '高兴|gāoxìng|Vui mừng|😄', '的|de|(của)|🔗'
  ], [
    '你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?|你 叫 什么 名字',
    '我叫阿明。|Wǒ jiào Āmíng.|Tôi tên là A Minh.|我 叫 阿明',
    '我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.|我 是 越南 人',
    '你是中国人吗？|Nǐ shì Zhōngguó rén ma?|Bạn là người Trung Quốc à?|你 是 中国 人 吗',
    '他是我的朋友。|Tā shì wǒ de péngyou.|Anh ấy là bạn của tôi.|他 是 我 的 朋友',
    '很高兴认识你。|Hěn gāoxìng rènshi nǐ.|Rất vui được quen bạn.|很 高兴 认识 你',
    '我不是老师。|Wǒ bú shì lǎoshī.|Tôi không phải giáo viên.|我 不 是 老师'
  ]),

  unit('u3', 'Số đếm', 'Từ 0 đến 1000, tuổi tác', '🔢', '#8B5CF6', [
    '一|yī|Một (1)|1️⃣', '二|èr|Hai (2)|2️⃣', '三|sān|Ba (3)|3️⃣', '四|sì|Bốn (4)|4️⃣', '五|wǔ|Năm (5)|5️⃣',
    '六|liù|Sáu (6)|6️⃣', '七|qī|Bảy (7)|7️⃣', '八|bā|Tám (8)|8️⃣', '九|jiǔ|Chín (9)|9️⃣', '十|shí|Mười (10)|🔟',
    '零|líng|Không (0)|0️⃣', '百|bǎi|Trăm|💯', '千|qiān|Nghìn|🔝', '几|jǐ|Mấy?|🔍', '个|gè|Cái / Người (lượng từ)|📎',
    '两|liǎng|Hai (đếm số lượng)|✌️', '岁|suì|Tuổi|🎂', '有|yǒu|Có|🤲'
  ], [
    '我有三个朋友。|Wǒ yǒu sān gè péngyou.|Tôi có ba người bạn.|我 有 三 个 朋友',
    '你几岁？|Nǐ jǐ suì?|Bạn mấy tuổi?|你 几 岁',
    '我二十五岁。|Wǒ èrshíwǔ suì.|Tôi hai mươi lăm tuổi.|我 二 十 五 岁',
    '你有几个朋友？|Nǐ yǒu jǐ gè péngyou?|Bạn có mấy người bạn?|你 有 几 个 朋友',
    '他有两个朋友。|Tā yǒu liǎng gè péngyou.|Anh ấy có hai người bạn.|他 有 两 个 朋友',
    '我有一百个学生。|Wǒ yǒu yìbǎi gè xuésheng.|Tôi có một trăm học sinh.|我 有 一 百 个 学生'
  ]),

  unit('u4', 'Ăn uống', 'Món ăn, đồ uống, gọi món', '🍜', '#F59E0B', [
    '米饭|mǐfàn|Cơm|🍚', '盒饭|héfàn|Cơm hộp|🍱', '面条|miàntiáo|Mì|🍜', '水|shuǐ|Nước|💧', '茶|chá|Trà|🍵',
    '冰茶|bīngchá|Trà đá|🧊', '咖啡|kāfēi|Cà phê|☕', '牛奶|niúnǎi|Sữa|🥛', '鸡蛋|jīdàn|Trứng|🥚', '肉|ròu|Thịt|🥩',
    '鱼|yú|Cá|🐟', '蔬菜|shūcài|Rau|🥬', '苹果|píngguǒ|Táo|🍎', '香蕉|xiāngjiāo|Chuối|🍌', '吃|chī|Ăn|🍴',
    '喝|hē|Uống|🥤', '饿|è|Đói|🤤', '渴|kě|Khát|🥵', '好吃|hǎochī|Ngon|😋', '想|xiǎng|Muốn / Nghĩ|💭',
    '要|yào|Cần / Muốn lấy|🙌', '这个|zhège|Cái này|👉'
  ], [
    '我想吃米饭。|Wǒ xiǎng chī mǐfàn.|Tôi muốn ăn cơm.|我 想 吃 米饭',
    '我想喝咖啡。|Wǒ xiǎng hē kāfēi.|Tôi muốn uống cà phê.|我 想 喝 咖啡',
    '你饿吗？|Nǐ è ma?|Bạn đói không?|你 饿 吗',
    '我很渴，我要喝水。|Wǒ hěn kě, wǒ yào hē shuǐ.|Tôi khát, tôi muốn uống nước.|我 很 渴 我 要 喝 水',
    '这个很好吃！|Zhège hěn hǎochī!|Cái này rất ngon!|这个 很 好吃',
    '我不吃肉，我吃鱼。|Wǒ bù chī ròu, wǒ chī yú.|Tôi không ăn thịt, tôi ăn cá.|我 不 吃 肉 我 吃 鱼',
    '我要一个盒饭。|Wǒ yào yí gè héfàn.|Tôi lấy một hộp cơm.|我 要 一 个 盒饭'
  ]),

  unit('u5', 'Gia đình', 'Người thân trong nhà', '👨‍👩‍👧', '#EC4899', [
    '爸爸|bàba|Bố|👨', '妈妈|māma|Mẹ|👩', '哥哥|gēge|Anh trai|👦', '姐姐|jiějie|Chị gái|👧', '弟弟|dìdi|Em trai|🧒',
    '妹妹|mèimei|Em gái|👶', '儿子|érzi|Con trai|👦', '女儿|nǚ\'ér|Con gái|👧', '老公|lǎogōng|Chồng|🤵',
    '老婆|lǎopo|Vợ|👰', '家|jiā|Nhà / Gia đình|🏠', '孩子|háizi|Con cái / Trẻ em|🧒', '爷爷|yéye|Ông nội|👴',
    '奶奶|nǎinai|Bà nội|👵', '口|kǒu|Khẩu (đếm người trong nhà)|👪', '爱|ài|Yêu|❤️'
  ], [
    '我家有五口人。|Wǒ jiā yǒu wǔ kǒu rén.|Nhà tôi có năm người.|我 家 有 五 口 人',
    '我有一个哥哥。|Wǒ yǒu yí gè gēge.|Tôi có một anh trai.|我 有 一 个 哥哥',
    '她是我的妈妈。|Tā shì wǒ de māma.|Bà ấy là mẹ tôi.|她 是 我 的 妈妈',
    '我爱我的家。|Wǒ ài wǒ de jiā.|Tôi yêu gia đình tôi.|我 爱 我 的 家',
    '你有孩子吗？|Nǐ yǒu háizi ma?|Bạn có con chưa?|你 有 孩子 吗'
  ]),

  unit('u6', 'Thời gian', 'Giờ giấc, ngày tháng, lịch hẹn', '⏰', '#06B6D4', [
    '今天|jīntiān|Hôm nay|📅', '明天|míngtiān|Ngày mai|⏭️', '昨天|zuótiān|Hôm qua|⏮️', '现在|xiànzài|Bây giờ|⏱️',
    '早上|zǎoshang|Buổi sáng|🌄', '下午|xiàwǔ|Buổi chiều|🌇', '晚上|wǎnshang|Buổi tối|🌃', '点|diǎn|Giờ (đúng)|🕐',
    '分钟|fēnzhōng|Phút|⏲️', '星期|xīngqī|Thứ / Tuần|🗓️', '月|yuè|Tháng|🌙', '号|hào|Ngày (mùng…)|🔖',
    '年|nián|Năm|🎆', '时间|shíjiān|Thời gian|⌛', '周末|zhōumò|Cuối tuần|🛋️', '半|bàn|Rưỡi / Nửa|➗'
  ], [
    '现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?|现在 几 点',
    '现在八点半。|Xiànzài bā diǎn bàn.|Bây giờ là tám rưỡi.|现在 八 点 半',
    '今天几号？|Jīntiān jǐ hào?|Hôm nay là ngày mấy?|今天 几 号',
    '明天星期几？|Míngtiān xīngqī jǐ?|Ngày mai là thứ mấy?|明天 星期 几',
    '今天是星期一。|Jīntiān shì xīngqīyī.|Hôm nay là thứ Hai.|今天 是 星期 一',
    '我们晚上见。|Wǒmen wǎnshang jiàn.|Tối nay gặp nhé.|我们 晚上 见',
    '周末你有时间吗？|Zhōumò nǐ yǒu shíjiān ma?|Cuối tuần bạn có rảnh không?|周末 你 有 时间 吗'
  ]),

  unit('u7', 'Công ty', 'Văn phòng, đồng nghiệp, tăng ca', '🏢', '#6366F1', [
    '公司|gōngsī|Công ty|🏢', '老板|lǎobǎn|Sếp / Ông chủ|👔', '同事|tóngshì|Đồng nghiệp|🤝', '上班|shàngbān|Đi làm|🚶',
    '下班|xiàbān|Tan làm|🏃', '打卡|dǎkǎ|Chấm công|⏰', '加班|jiābān|Tăng ca|🌙', '开会|kāihuì|Họp|👥',
    '工资|gōngzī|Tiền lương|💵', '请假|qǐngjià|Xin nghỉ|🙋', '电脑|diànnǎo|Máy tính|💻', '打印|dǎyìn|In ấn|🖨️',
    '报告|bàogào|Báo cáo|📊', '邮件|yóujiàn|Email|📧', '手机|shǒujī|Điện thoại|📱', '工作|gōngzuò|Công việc|💼',
    '忙|máng|Bận|😵', '累|lèi|Mệt|😮‍💨', '休息|xiūxi|Nghỉ ngơi|😴', '在|zài|Ở / Đang|📍', '发|fā|Gửi|📤', '给|gěi|Cho / Đưa|🎁'
  ], [
    '我八点上班。|Wǒ bā diǎn shàngbān.|Tôi đi làm lúc 8 giờ.|我 八 点 上班',
    '今天要加班吗？|Jīntiān yào jiābān ma?|Hôm nay có tăng ca không?|今天 要 加班 吗',
    '老板在开会。|Lǎobǎn zài kāihuì.|Sếp đang họp.|老板 在 开会',
    '我想请假。|Wǒ xiǎng qǐngjià.|Tôi muốn xin nghỉ.|我 想 请假',
    '请发邮件给我。|Qǐng fā yóujiàn gěi wǒ.|Vui lòng gửi email cho tôi.|请 发 邮件 给 我',
    '我今天很忙，很累。|Wǒ jīntiān hěn máng, hěn lèi.|Hôm nay tôi rất bận và rất mệt.|我 今天 很 忙 很 累'
  ]),

  unit('u8', 'Công xưởng 1', 'Dụng cụ, máy móc, sửa chữa', '🏭', '#EF4444', [
    '工厂|gōngchǎng|Nhà máy / Công xưởng|🏭', '机器|jīqì|Máy móc|⚙️', '螺丝刀|luósīdāo|Tuốc nơ vít|🪛', '扳手|bānshǒu|Cờ lê|🔧',
    '螺丝|luósī|Ốc vít|🔩', '拧紧|níngjǐn|Vặn chặt|🔒', '零件|língjiàn|Linh kiện|🧩', '修理|xiūlǐ|Sửa chữa|🛠️',
    '修|xiū|Sửa|🔨', '坏了|huài le|Hỏng rồi|💥', '了|le|(trợ từ: đã / rồi)|✔️', '检查|jiǎnchá|Kiểm tra|🔍',
    '台|tái|Cái (lượng từ cho máy)|🖥️', '根|gēn|Sợi / Cái (lượng từ)|➰', '动手|dòngshǒu|Bắt tay làm|🙌',
    '这|zhè|Này / Đây|👈', '来|lái|Đến / Để (tôi làm)|🚶'
  ], [
    '这台机器坏了。|Zhè tái jīqì huài le.|Cái máy này hỏng rồi.|这 台 机器 坏了',
    '请检查这个零件。|Qǐng jiǎnchá zhège língjiàn.|Vui lòng kiểm tra linh kiện này.|请 检查 这个 零件',
    '请拧紧螺丝。|Qǐng níngjǐn luósī.|Vui lòng vặn chặt ốc vít.|请 拧紧 螺丝',
    '给我螺丝刀。|Gěi wǒ luósīdāo.|Đưa tôi tuốc nơ vít.|给 我 螺丝刀',
    '我来修理。|Wǒ lái xiūlǐ.|Để tôi sửa.|我 来 修理',
    '修好了吗？|Xiū hǎo le ma?|Sửa xong chưa?|修 好 了 吗'
  ]),

  unit('u9', 'Công xưởng 2', 'Điện, an toàn lao động', '⚡', '#F97316', [
    '断电|duàndiàn|Ngắt điện|🔌', '通电|tōngdiàn|Cấp điện|💡', '电线|diànxiàn|Dây điện|🧵', '电池|diànchí|Pin|🔋',
    '电压|diànyā|Điện áp|⚡', '万用表|wànyòngbiǎo|Đồng hồ vạn năng|📟', '接触不良|jiēchù bùliáng|Tiếp xúc kém|🔌',
    '开关|kāiguān|Công tắc|🎚️', '温度|wēndù|Nhiệt độ|🌡️', '安全|ānquán|An toàn|🛡️', '安全帽|ānquánmào|Mũ bảo hộ|⛑️',
    '戴|dài|Đội / Đeo|🪖', '先|xiān|Trước|1️⃣', '再|zài|Rồi / Lại|🔁', '高|gāo|Cao|📈', '低|dī|Thấp|📉',
    '用|yòng|Dùng|🧰', '注意|zhùyì|Chú ý|⚠️'
  ], [
    '先断电再动手。|Xiān duàndiàn zài dòngshǒu.|Ngắt điện trước rồi mới làm.|先 断电 再 动手',
    '这根电线接触不良。|Zhè gēn diànxiàn jiēchù bùliáng.|Sợi dây điện này tiếp xúc kém.|这 根 电线 接触不良',
    '请戴安全帽。|Qǐng dài ānquánmào.|Vui lòng đội mũ bảo hộ.|请 戴 安全帽',
    '温度很高。|Wēndù hěn gāo.|Nhiệt độ rất cao.|温度 很 高',
    '请用万用表检查。|Qǐng yòng wànyòngbiǎo jiǎnchá.|Hãy dùng đồng hồ vạn năng để kiểm tra.|请 用 万用表 检查',
    '注意安全！|Zhùyì ānquán!|Chú ý an toàn!|注意 安全'
  ]),

  unit('u10', 'Mua sắm', 'Giá cả, thanh toán, quét mã', '🛒', '#10B981', [
    '钱|qián|Tiền|💰', '多少|duōshao|Bao nhiêu|🔢', '贵|guì|Đắt|💎', '便宜|piányi|Rẻ|🏷️', '现金|xiànjīn|Tiền mặt|💵',
    '扫码|sǎomǎ|Quét mã|📱', '微信|Wēixìn|WeChat|💬', '支付宝|Zhīfùbǎo|Alipay|💳', '超市|chāoshì|Siêu thị|🛒',
    '结账|jiézhàng|Thanh toán|🧾', '买|mǎi|Mua|🛍️', '卖|mài|Bán|🏪', '块|kuài|Đồng (tệ) / Cục|🪙',
    '袋子|dàizi|Túi|👜', '发票|fāpiào|Hoá đơn|🧾', '打折|dǎzhé|Giảm giá|🔖', '商店|shāngdiàn|Cửa hàng|🏬',
    '太|tài|Quá|🔝', '一点|yìdiǎn|Một chút|🤏', '可以|kěyǐ|Có thể / Được|👌', '一共|yígòng|Tổng cộng|➕'
  ], [
    '这个多少钱？|Zhège duōshao qián?|Cái này bao nhiêu tiền?|这个 多少 钱',
    '太贵了，便宜一点。|Tài guì le, piányi yìdiǎn.|Đắt quá, rẻ chút đi.|太 贵 了 便宜 一点',
    '可以扫码吗？|Kěyǐ sǎomǎ ma?|Quét mã được không?|可以 扫码 吗',
    '我要买这个。|Wǒ yào mǎi zhège.|Tôi muốn mua cái này.|我 要 买 这个',
    '可以用微信吗？|Kěyǐ yòng Wēixìn ma?|Dùng WeChat được không?|可以 用 微信 吗',
    '请给我发票。|Qǐng gěi wǒ fāpiào.|Vui lòng cho tôi hoá đơn.|请 给 我 发票',
    '一共三十块。|Yígòng sānshí kuài.|Tổng cộng 30 tệ.|一共 三 十 块'
  ]),

  unit('u11', 'Đi lại', 'Hỏi đường, phương tiện, du lịch', '✈️', '#0EA5E9', [
    '地铁|dìtiě|Tàu điện ngầm|🚇', '公交车|gōngjiāochē|Xe buýt|🚌', '出租车|chūzūchē|Taxi|🚕', '摩托车|mótuōchē|Xe máy|🛵',
    '头盔|tóukuī|Mũ bảo hiểm|🪖', '加油站|jiāyóuzhàn|Cây xăng|⛽', '机场|jīchǎng|Sân bay|🛫', '火车站|huǒchēzhàn|Ga tàu|🚉',
    '酒店|jiǔdiàn|Khách sạn|🏨', '厕所|cèsuǒ|Nhà vệ sinh|🚻', '哪儿|nǎr|Ở đâu|📍', '左转|zuǒzhuǎn|Rẽ trái|⬅️',
    '右转|yòuzhuǎn|Rẽ phải|➡️', '直走|zhízǒu|Đi thẳng|⬆️', '掉头|diàotóu|Quay đầu xe|↩️', '远|yuǎn|Xa|🛣️',
    '近|jìn|Gần|📌', '去|qù|Đi / Đến|🚶', '护照|hùzhào|Hộ chiếu|🛂', '然后|ránhòu|Sau đó|🔜', '请问|qǐngwèn|Xin hỏi|🙋',
    '坐|zuò|Ngồi / Đi (xe)|💺'
  ], [
    '请问，厕所在哪儿？|Qǐngwèn, cèsuǒ zài nǎr?|Xin hỏi, nhà vệ sinh ở đâu?|请问 厕所 在 哪儿',
    '直走，然后右转。|Zhízǒu, ránhòu yòuzhuǎn.|Đi thẳng rồi rẽ phải.|直走 然后 右转',
    '我想去机场。|Wǒ xiǎng qù jīchǎng.|Tôi muốn đến sân bay.|我 想 去 机场',
    '加油站远吗？|Jiāyóuzhàn yuǎn ma?|Cây xăng có xa không?|加油站 远 吗',
    '酒店很近。|Jiǔdiàn hěn jìn.|Khách sạn rất gần.|酒店 很 近',
    '请戴头盔。|Qǐng dài tóukuī.|Vui lòng đội mũ bảo hiểm.|请 戴 头盔',
    '我坐地铁去公司。|Wǒ zuò dìtiě qù gōngsī.|Tôi đi tàu điện ngầm đến công ty.|我 坐 地铁 去 公司'
  ]),

  unit('u12', 'Cứu nguy', 'Nghe không hiểu, cần giúp, bệnh viện', '🆘', '#DC2626', [
    '听|tīng|Nghe|👂', '说|shuō|Nói|🗣️', '懂|dǒng|Hiểu|💡', '明白|míngbai|Rõ / Hiểu rồi|✅', '慢|màn|Chậm|🐢',
    '一遍|yíbiàn|Một lần (từ đầu đến cuối)|🔁', '帮忙|bāngmáng|Giúp đỡ|🆘', '医院|yīyuàn|Bệnh viện|🏥', '医生|yīshēng|Bác sĩ|🧑‍⚕️',
    '头疼|tóuténg|Đau đầu|🤕', '发烧|fāshāo|Sốt|🤒', '药|yào|Thuốc|💊', '警察|jǐngchá|Cảnh sát|👮', '危险|wēixiǎn|Nguy hiểm|☠️',
    '会|huì|Biết / Sẽ|🧠', '中文|Zhōngwén|Tiếng Trung|🇨🇳', '不好意思|bù hǎoyìsi|Ngại quá / Xin lỗi|🙈', '没|méi|Không (có)|🚫', '需要|xūyào|Cần|🙏'
  ], [
    '我没听懂。|Wǒ méi tīng dǒng.|Tôi nghe không hiểu.|我 没 听 懂',
    '请说慢一点。|Qǐng shuō màn yìdiǎn.|Vui lòng nói chậm chút.|请 说 慢 一点',
    '可以再说一遍吗？|Kěyǐ zài shuō yíbiàn ma?|Có thể nói lại một lần không?|可以 再 说 一遍 吗',
    '我不会说中文。|Wǒ bú huì shuō Zhōngwén.|Tôi không biết nói tiếng Trung.|我 不 会 说 中文',
    '我需要帮忙。|Wǒ xūyào bāngmáng.|Tôi cần giúp đỡ.|我 需要 帮忙',
    '我头疼，医院在哪儿？|Wǒ tóuténg, yīyuàn zài nǎr?|Tôi đau đầu, bệnh viện ở đâu?|我 头疼 医院 在 哪儿',
    '我明白了。|Wǒ míngbai le.|Tôi hiểu rồi.|我 明白 了'
  ]),

  unit('u13', 'Thời tiết & cảm xúc', 'Nóng lạnh, vui buồn, sở thích', '🌤️', '#14B8A6', [
    '天气|tiānqì|Thời tiết|🌤️', '热|rè|Nóng|🥵', '冷|lěng|Lạnh|🥶', '下雨|xiàyǔ|Trời mưa|🌧️', '晴天|qíngtiān|Trời nắng|☀️',
    '风|fēng|Gió|🌬️', '开心|kāixīn|Vui|😊', '难过|nánguò|Buồn|😢', '生气|shēngqì|Tức giận|😠', '喜欢|xǐhuan|Thích|💗',
    '漂亮|piàoliang|Đẹp|🌸', '害怕|hàipà|Sợ|😨', '笑|xiào|Cười|😆', '睡觉|shuìjiào|Ngủ|😴', '这里|zhèlǐ|Ở đây|📍'
  ], [
    '今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.|今天 天气 很 好',
    '今天很热。|Jīntiān hěn rè.|Hôm nay rất nóng.|今天 很 热',
    '明天会下雨。|Míngtiān huì xiàyǔ.|Ngày mai sẽ mưa.|明天 会 下雨',
    '我很开心。|Wǒ hěn kāixīn.|Tôi rất vui.|我 很 开心',
    '我喜欢喝咖啡。|Wǒ xǐhuan hē kāfēi.|Tôi thích uống cà phê.|我 喜欢 喝 咖啡',
    '这里很漂亮。|Zhèlǐ hěn piàoliang.|Ở đây rất đẹp.|这里 很 漂亮',
    '周末我想睡觉。|Zhōumò wǒ xiǎng shuìjiào.|Cuối tuần tôi muốn ngủ.|周末 我 想 睡觉'
  ])
];

/* Pinyin cho token không nằm trong danh sách từ */
const EXTRA_PY = { '阿明': 'Āmíng' };

/* Hội thoại kiểu WeChat: mỗi lượt chọn 1 trong 3 câu trả lời */
const dlg = (id, title, ico, steps) => ({ id, title, ico, steps });
const o = (zh, py, vi, ok) => ({ zh, py, vi, ok: !!ok });
const DIALOGS = [
  dlg('d1', 'Làm quen lần đầu', '🤝', [
    { zh: '你好！我叫小王，你叫什么名字？', py: 'Nǐ hǎo! Wǒ jiào Xiǎo Wáng, nǐ jiào shénme míngzi?', vi: 'Xin chào! Tôi là Tiểu Vương, bạn tên gì?',
      opts: [o('我叫阿明，很高兴认识你。', 'Wǒ jiào Āmíng, hěn gāoxìng rènshi nǐ.', 'Tôi là A Minh, rất vui được quen bạn.', 1), o('我想吃米饭。', 'Wǒ xiǎng chī mǐfàn.', 'Tôi muốn ăn cơm.'), o('再见，明天见。', 'Zàijiàn, míngtiān jiàn.', 'Tạm biệt, mai gặp.')] },
    { zh: '你是中国人吗？', py: 'Nǐ shì Zhōngguó rén ma?', vi: 'Bạn là người Trung Quốc à?',
      opts: [o('不是，我是越南人。', 'Bú shì, wǒ shì Yuènán rén.', 'Không, tôi là người Việt Nam.', 1), o('我有两个哥哥。', 'Wǒ yǒu liǎng gè gēge.', 'Tôi có hai anh trai.'), o('这个多少钱？', 'Zhège duōshao qián?', 'Cái này bao nhiêu tiền?')] },
    { zh: '你是学生吗？', py: 'Nǐ shì xuésheng ma?', vi: 'Bạn là học sinh à?',
      opts: [o('不是，我在工厂工作。', 'Bú shì, wǒ zài gōngchǎng gōngzuò.', 'Không, tôi làm việc ở nhà máy.', 1), o('谢谢，不客气。', 'Xièxie, bú kèqi.', 'Cảm ơn, không có gì.'), o('现在八点。', 'Xiànzài bā diǎn.', 'Bây giờ là 8 giờ.')] }
  ]),
  dlg('d2', 'Gọi món ở quán ăn', '🍜', [
    { zh: '欢迎光临！你想吃什么？', py: 'Huānyíng guānglín! Nǐ xiǎng chī shénme?', vi: 'Chào mừng quý khách! Bạn muốn ăn gì?',
      opts: [o('我想吃面条。', 'Wǒ xiǎng chī miàntiáo.', 'Tôi muốn ăn mì.', 1), o('我想去机场。', 'Wǒ xiǎng qù jīchǎng.', 'Tôi muốn đến sân bay.'), o('我是老师。', 'Wǒ shì lǎoshī.', 'Tôi là giáo viên.')] },
    { zh: '你想喝什么？', py: 'Nǐ xiǎng hē shénme?', vi: 'Bạn muốn uống gì?',
      opts: [o('我要一杯冰茶。', 'Wǒ yào yì bēi bīngchá.', 'Cho tôi một ly trà đá.', 1), o('我很累。', 'Wǒ hěn lèi.', 'Tôi rất mệt.'), o('酒店很近。', 'Jiǔdiàn hěn jìn.', 'Khách sạn rất gần.')] },
    { zh: '一共三十块。', py: 'Yígòng sānshí kuài.', vi: 'Tổng cộng 30 tệ.',
      opts: [o('可以扫码吗？', 'Kěyǐ sǎomǎ ma?', 'Quét mã được không?', 1), o('我头疼。', 'Wǒ tóuténg.', 'Tôi đau đầu.'), o('明天会下雨。', 'Míngtiān huì xiàyǔ.', 'Ngày mai sẽ mưa.')] }
  ]),
  dlg('d3', 'Sếp & văn phòng', '👔', [
    { zh: '早！今天要加班吗？', py: 'Zǎo! Jīntiān yào jiābān ma?', vi: 'Chào buổi sáng! Hôm nay có tăng ca không?',
      opts: [o('要加班，晚上八点下班。', 'Yào jiābān, wǎnshang bā diǎn xiàbān.', 'Có tăng ca, 8 giờ tối tan làm.', 1), o('我喜欢喝茶。', 'Wǒ xǐhuan hē chá.', 'Tôi thích uống trà.'), o('厕所在哪儿？', 'Cèsuǒ zài nǎr?', 'Nhà vệ sinh ở đâu?')] },
    { zh: '你的报告做好了吗？', py: 'Nǐ de bàogào zuò hǎo le ma?', vi: 'Báo cáo của bạn làm xong chưa?',
      opts: [o('做好了，我发邮件给你。', 'Zuò hǎo le, wǒ fā yóujiàn gěi nǐ.', 'Xong rồi, tôi gửi email cho anh.', 1), o('我不会说中文。', 'Wǒ bú huì shuō Zhōngwén.', 'Tôi không biết nói tiếng Trung.'), o('他是我的朋友。', 'Tā shì wǒ de péngyou.', 'Anh ấy là bạn tôi.')] },
    { zh: '好的，谢谢！', py: 'Hǎo de, xièxie!', vi: 'Được, cảm ơn!',
      opts: [o('不客气。', 'Bú kèqi.', 'Không có gì.', 1), o('我想请假。', 'Wǒ xiǎng qǐngjià.', 'Tôi muốn xin nghỉ.'), o('这里很漂亮。', 'Zhèlǐ hěn piàoliang.', 'Ở đây rất đẹp.')] }
  ]),
  dlg('d4', 'Sửa máy ở công xưởng', '🏭', [
    { zh: '这台机器坏了。', py: 'Zhè tái jīqì huài le.', vi: 'Cái máy này hỏng rồi.',
      opts: [o('先断电，我来检查。', 'Xiān duàndiàn, wǒ lái jiǎnchá.', 'Ngắt điện trước, để tôi kiểm tra.', 1), o('我想吃米饭。', 'Wǒ xiǎng chī mǐfàn.', 'Tôi muốn ăn cơm.'), o('明天星期几？', 'Míngtiān xīngqī jǐ?', 'Ngày mai là thứ mấy?')] },
    { zh: '是电线接触不良吗？', py: 'Shì diànxiàn jiēchù bùliáng ma?', vi: 'Có phải dây điện tiếp xúc kém không?',
      opts: [o('对，这根电线接触不良。', 'Duì, zhè gēn diànxiàn jiēchù bùliáng.', 'Đúng, sợi dây này tiếp xúc kém.', 1), o('我二十五岁。', 'Wǒ èrshíwǔ suì.', 'Tôi 25 tuổi.'), o('今天很热。', 'Jīntiān hěn rè.', 'Hôm nay rất nóng.')] },
    { zh: '你要用什么工具？', py: 'Nǐ yào yòng shénme gōngjù?', vi: 'Bạn cần dùng dụng cụ gì?',
      opts: [o('请给我螺丝刀。', 'Qǐng gěi wǒ luósīdāo.', 'Đưa tôi tuốc nơ vít.', 1), o('我有三个朋友。', 'Wǒ yǒu sān gè péngyou.', 'Tôi có ba người bạn.'), o('再见！', 'Zàijiàn!', 'Tạm biệt!')] },
    { zh: '修好了吗？', py: 'Xiū hǎo le ma?', vi: 'Sửa xong chưa?',
      opts: [o('修好了，你试试。', 'Xiū hǎo le, nǐ shìshi.', 'Xong rồi, anh thử xem.', 1), o('我不是老师。', 'Wǒ bú shì lǎoshī.', 'Tôi không phải giáo viên.'), o('请戴头盔。', 'Qǐng dài tóukuī.', 'Vui lòng đội mũ bảo hiểm.')] }
  ]),
  dlg('d5', 'Hỏi đường', '🧭', [
    { zh: '你好，需要帮忙吗？', py: 'Nǐ hǎo, xūyào bāngmáng ma?', vi: 'Xin chào, bạn cần giúp đỡ không?',
      opts: [o('请问，加油站在哪儿？', 'Qǐngwèn, jiāyóuzhàn zài nǎr?', 'Xin hỏi, cây xăng ở đâu?', 1), o('我喜欢咖啡。', 'Wǒ xǐhuan kāfēi.', 'Tôi thích cà phê.'), o('我八点上班。', 'Wǒ bā diǎn shàngbān.', 'Tôi 8 giờ đi làm.')] },
    { zh: '直走，然后右转。', py: 'Zhízǒu, ránhòu yòuzhuǎn.', vi: 'Đi thẳng rồi rẽ phải.',
      opts: [o('远吗？', 'Yuǎn ma?', 'Có xa không?', 1), o('他是我的朋友。', 'Tā shì wǒ de péngyou.', 'Anh ấy là bạn tôi.'), o('我要买这个。', 'Wǒ yào mǎi zhège.', 'Tôi muốn mua cái này.')] },
    { zh: '不远，很近。', py: 'Bù yuǎn, hěn jìn.', vi: 'Không xa, rất gần.',
      opts: [o('谢谢你！', 'Xièxie nǐ!', 'Cảm ơn bạn!', 1), o('对不起，我不饿。', 'Duìbuqǐ, wǒ bú è.', 'Xin lỗi, tôi không đói.'), o('我家有五口人。', 'Wǒ jiā yǒu wǔ kǒu rén.', 'Nhà tôi có 5 người.')] }
  ]),
  dlg('d6', 'Nghe không kịp', '🙋', [
    { zh: '你几点下班？我们一起去吃饭，好吗？', py: 'Nǐ jǐ diǎn xiàbān? Wǒmen yìqǐ qù chīfàn, hǎo ma?', vi: 'Mấy giờ bạn tan làm? Mình cùng đi ăn nhé?',
      opts: [o('不好意思，我没听懂，请说慢一点。', 'Bù hǎoyìsi, wǒ méi tīng dǒng, qǐng shuō màn yìdiǎn.', 'Xin lỗi, tôi nghe không hiểu, nói chậm chút ạ.', 1), o('我是越南人。', 'Wǒ shì Yuènán rén.', 'Tôi là người Việt.'), o('明天会下雨。', 'Míngtiān huì xiàyǔ.', 'Ngày mai sẽ mưa.')] },
    { zh: '你几点下班？我们一起去吃饭。', py: 'Nǐ jǐ diǎn xiàbān? Wǒmen yìqǐ qù chīfàn.', vi: 'Mấy giờ bạn tan làm? Mình cùng đi ăn.',
      opts: [o('我六点下班，好的！', 'Wǒ liù diǎn xiàbān, hǎo de!', 'Tôi 6 giờ tan làm, được thôi!', 1), o('我想请假。', 'Wǒ xiǎng qǐngjià.', 'Tôi muốn xin nghỉ.'), o('请戴安全帽。', 'Qǐng dài ānquánmào.', 'Vui lòng đội mũ bảo hộ.')] }
  ])
];

/* Phản xạ nhanh 1 chạm */
const PHRASES = [
  { ico: '🙋', label: 'Nghe không hiểu', zh: '不好意思，我没听懂。', py: 'Bù hǎoyìsi, wǒ méi tīng dǒng.' },
  { ico: '🐢', label: 'Nói chậm chút', zh: '请说慢一点，谢谢。', py: 'Qǐng shuō màn yìdiǎn, xièxie.' },
  { ico: '🔁', label: 'Nói lại giúp', zh: '可以再说一遍吗？', py: 'Kěyǐ zài shuō yíbiàn ma?' },
  { ico: '✍️', label: 'Viết ra giúp', zh: '可以写下来吗？', py: 'Kěyǐ xiě xiàlái ma?' },
  { ico: '⚡', label: 'Ngắt điện trước', zh: '先断电再动手。', py: 'Xiān duàndiàn zài dòngshǒu.' },
  { ico: '📱', label: 'Quét mã nhé', zh: '可以扫码吗？', py: 'Kěyǐ sǎomǎ ma?' },
  { ico: '💰', label: 'Bao nhiêu tiền', zh: '这个多少钱？', py: 'Zhège duōshao qián?' },
  { ico: '🏷️', label: 'Rẻ chút được không', zh: '可以便宜一点吗？', py: 'Kěyǐ piányi yìdiǎn ma?' },
  { ico: '🚻', label: 'Nhà vệ sinh', zh: '请问，厕所在哪儿？', py: 'Qǐngwèn, cèsuǒ zài nǎr?' },
  { ico: '⛽', label: 'Cây xăng ở đâu', zh: '请问，加油站在哪儿？', py: 'Qǐngwèn, jiāyóuzhàn zài nǎr?' },
  { ico: '🆘', label: 'Giúp tôi với', zh: '请帮帮我！', py: 'Qǐng bāngbang wǒ!' },
  { ico: '🏥', label: 'Cần đi bệnh viện', zh: '我需要去医院。', py: 'Wǒ xūyào qù yīyuàn.' },
  { ico: '🗣️', label: 'Không biết tiếng Trung', zh: '我不会说中文。', py: 'Wǒ bú huì shuō Zhōngwén.' },
  { ico: '👌', label: 'Hiểu rồi', zh: '我明白了，这就去办。', py: 'Wǒ míngbai le, zhè jiù qù bàn.' },
  { ico: '🙏', label: 'Cảm ơn', zh: '谢谢你的帮助！', py: 'Xièxie nǐ de bāngzhù!' }
];

/* Bảng Pinyin */
const INITIALS = [
  ['b', '波', 'bō', 'Giống “p” tiếng Việt: hai môi khép rồi bật nhẹ, KHÔNG bật hơi.'],
  ['p', '坡', 'pō', 'Hai môi khép rồi bật hơi mạnh ra ngoài (như “pờ” có hơi).'],
  ['m', '摸', 'mō', 'Giống “m” tiếng Việt.'],
  ['f', '佛', 'fó', 'Giống “ph” tiếng Việt: răng trên chạm môi dưới.'],
  ['d', '大地', 'dà dì', 'Giống “t” tiếng Việt: đầu lưỡi chạm lợi trên, không bật hơi.'],
  ['t', '他', 'tā', 'Giống “th” tiếng Việt, bật hơi mạnh.'],
  ['n', '那', 'nà', 'Giống “n” tiếng Việt.'],
  ['l', '辣', 'là', 'Giống “l” tiếng Việt.'],
  ['g', '哥', 'gē', 'Giống “c/k” tiếng Việt, không bật hơi.'],
  ['k', '科', 'kē', 'Giống “kh” bật hơi mạnh, âm đi từ cuống họng.'],
  ['h', '喝', 'hē', 'Giống “h” nhưng ma sát mạnh hơn ở cổ họng (gần “kh” nhẹ).'],
  ['j', '鸡', 'jī', 'Gần “ch” tiếng Việt nhưng mặt lưỡi dẹt, miệng như cười, không bật hơi.'],
  ['q', '七', 'qī', 'Như “j” nhưng bật hơi mạnh (gần “ch” có hơi).'],
  ['x', '西', 'xī', 'Gần “x” tiếng Việt nhưng miệng cười, lưỡi dẹt sát vòm.'],
  ['zh', '知', 'zhī', 'Uốn lưỡi, gần “tr” tiếng Việt, không bật hơi.'],
  ['ch', '吃', 'chī', 'Uốn lưỡi, như “zh” nhưng bật hơi mạnh.'],
  ['sh', '诗', 'shī', 'Uốn lưỡi, giống “s” nặng (như “sh” trong “show”).'],
  ['r', '日', 'rì', 'Uốn lưỡi, gần “r” trong “rơ” nhẹ (như “j” trong “jazz” nhẹ).'],
  ['z', '资', 'zī', 'Đầu lưỡi chạm sau răng, gần “tz”, không bật hơi.'],
  ['c', '次', 'cì', 'Như “z” nhưng bật hơi mạnh (như “ts” có hơi).'],
  ['s', '思', 'sī', 'Giống “s” tiếng Việt (đầu lưỡi sau răng).']
];
const FINALS = [
  ['a', '啊', 'ā', 'Mở miệng rộng, như “a”.'], ['o', '哦', 'ō', 'Tròn môi, như “ô”.'],
  ['e', '鹅', 'é', 'Gần “ơ”, kéo từ cổ họng, miệng không tròn.'], ['i', '衣', 'yī', 'Như “i”.'],
  ['u', '乌', 'wū', 'Như “u”, môi tròn nhô ra.'], ['ü', '鱼', 'yú', 'Môi tròn nhỏ như “u”, nhưng lưỡi đặt như đọc “i”.'],
  ['ai', '爱', 'ài', 'Như “ai”.'], ['ei', '黑', 'hēi', 'Như “ây”.'], ['ao', '好', 'hǎo', 'Như “ao”.'], ['ou', '后', 'hòu', 'Như “âu”.'],
  ['an', '安', 'ān', 'Như “an”.'], ['en', '恩人', 'ēn rén', 'Như “ân”.'], ['ang', '昂', 'áng', 'Như “ang”.'], ['eng', '灯', 'dēng', 'Như “âng” (ơng).'],
  ['ong', '东', 'dōng', 'Như “ung” (ôông).'], ['er', '二', 'èr', 'Uốn lưỡi khi đọc “ơ”.'],
  ['ia', '家', 'jiā', 'i + a, đọc liền “ia”.'], ['ie', '姐', 'jiě', 'i + ê, đọc liền “iê”.'], ['iao', '小', 'xiǎo', 'i + ao, gần “eo”.'],
  ['iu', '六', 'liù', 'i + ou, đọc “iêu” ngắn (iou).'], ['ian', '天', 'tiān', 'i + en, gần “iên”.'], ['in', '心', 'xīn', 'Như “in”.'],
  ['iang', '想', 'xiǎng', 'i + ang, đọc liền.'], ['ing', '星', 'xīng', 'Như “inh”.'], ['iong', '用', 'yòng', 'i + ong, gần “iung”.'],
  ['ua', '花', 'huā', 'Như “oa”.'], ['uo', '我', 'wǒ', 'u + o, gần “ua/uô”.'], ['uai', '快', 'kuài', 'Như “oai”.'],
  ['ui', '水', 'shuǐ', 'u + ei, gần “uây”.'], ['uan', '万', 'wàn', 'Như “oan”.'], ['un', '春', 'chūn', 'u + en, gần “uân”.'],
  ['uang', '床', 'chuáng', 'Như “oang”.'], ['ueng', '翁', 'wēng', 'Như “uơng”.'],
  ['üe', '月', 'yuè', 'ü + ê, gần “uê”.'], ['üan', '远', 'yuǎn', 'ü + an, gần “uyên”.'], ['ün', '云', 'yún', 'Như “uyn”.']
];
const TONES = [
  ['ā', '妈', 'mā', 'Thanh 1 (ngang): cao và đều, như hát nốt cao kéo dài.'],
  ['á', '麻', 'má', 'Thanh 2 (lên): đi lên như dấu sắc, như hỏi “Hả?”.'],
  ['ǎ', '马', 'mǎ', 'Thanh 3 (xuống rồi lên): trầm xuống thấp rồi nhích lên (gần dấu hỏi).'],
  ['à', '骂', 'mà', 'Thanh 4 (xuống): hạ giọng nhanh, dứt khoát như dấu nặng mạnh.'],
  ['a', '吗', 'ma', 'Thanh nhẹ: đọc nhẹ, ngắn, không dấu.']
];
/* Bộ luyện nghe thanh điệu: 4 chữ cùng âm khác thanh */
const TONE_SETS = [
  { base: 'ma', ch: ['妈', '麻', '马', '骂'], py: ['mā', 'má', 'mǎ', 'mà'] },
  { base: 'ba', ch: ['八', '拔', '把', '爸'], py: ['bā', 'bá', 'bǎ', 'bà'] },
  { base: 'shi', ch: ['诗', '十', '使', '是'], py: ['shī', 'shí', 'shǐ', 'shì'] },
  { base: 'yi', ch: ['一', '姨', '椅', '意'], py: ['yī', 'yí', 'yǐ', 'yì'] },
  { base: 'wu', ch: ['屋', '无', '五', '物'], py: ['wū', 'wú', 'wǔ', 'wù'] },
  { base: 'tang', ch: ['汤', '糖', '躺', '烫'], py: ['tāng', 'táng', 'tǎng', 'tàng'] },
  { base: 'fu', ch: ['夫', '福', '府', '父'], py: ['fū', 'fú', 'fǔ', 'fù'] },
  { base: 'qi', ch: ['七', '骑', '起', '气'], py: ['qī', 'qí', 'qǐ', 'qì'] }
];

/* Tập viết: chữ Hán cơ bản + Hán Việt */
const CHARS = [
  ['一', 'yī', 'nhất', 'Một', 1, '1 nét ngang, viết từ trái sang phải.'],
  ['二', 'èr', 'nhị', 'Hai', 2, '2 nét ngang: nét trên ngắn, nét dưới dài.'],
  ['三', 'sān', 'tam', 'Ba', 3, '3 nét ngang: trên ngắn – giữa ngắn – dưới dài.'],
  ['十', 'shí', 'thập', 'Mười', 2, 'Ngang trước, sổ sau: hình chữ thập.'],
  ['人', 'rén', 'nhân', 'Người', 2, 'Phẩy rồi mác: hình người dang chân đứng.'],
  ['大', 'dà', 'đại', 'To lớn', 3, 'Người (人) dang rộng hai tay: to lớn.'],
  ['小', 'xiǎo', 'tiểu', 'Nhỏ', 3, 'Sổ móc ở giữa và hai chấm hai bên.'],
  ['山', 'shān', 'sơn', 'Núi', 3, 'Hình ba đỉnh núi, đỉnh giữa cao nhất.'],
  ['水', 'shuǐ', 'thủy', 'Nước', 4, 'Dòng nước chảy: sổ móc giữa, hai bên là giọt nước.'],
  ['火', 'huǒ', 'hỏa', 'Lửa', 4, 'Hình ngọn lửa bùng lên, hai chấm là tàn lửa.'],
  ['木', 'mù', 'mộc', 'Cây', 4, 'Thân cây (ngang+sổ), cành và rễ (phẩy, mác).'],
  ['口', 'kǒu', 'khẩu', 'Miệng', 3, 'Hình cái miệng: sổ, ngang gập, ngang đáy.'],
  ['日', 'rì', 'nhật', 'Mặt trời / Ngày', 4, 'Hình mặt trời, nét ngang giữa là tia nắng.'],
  ['月', 'yuè', 'nguyệt', 'Mặt trăng / Tháng', 4, 'Hình trăng khuyết với hai vạch.'],
  ['中', 'zhōng', 'trung', 'Giữa / Trung', 4, 'Một nét sổ xuyên qua giữa ô vuông (口).'],
  ['工', 'gōng', 'công', 'Công việc', 3, 'Ngang – sổ – ngang: như cây thước thợ.'],
  ['厂', 'chǎng', 'xưởng', 'Nhà xưởng', 2, 'Ngang rồi phẩy: hình mái che sườn núi.'],
  ['电', 'diàn', 'điện', 'Điện', 5, 'Hình ô ruộng có tia chớp đi xuống.'],
  ['门', 'mén', 'môn', 'Cửa', 3, 'Hình hai cánh cửa đóng lại.'],
  ['女', 'nǚ', 'nữ', 'Phụ nữ', 3, 'Hình người phụ nữ ngồi gập gối.'],
  ['子', 'zǐ', 'tử', 'Con', 3, 'Hình em bé dang tay.'],
  ['好', 'hǎo', 'hảo', 'Tốt', 6, '女 (nữ) + 子 (tử): người mẹ có con là điều tốt.'],
  ['休', 'xiū', 'hưu', 'Nghỉ', 6, '亻(người) + 木 (cây): người tựa cây nghỉ ngơi.'],
  ['明', 'míng', 'minh', 'Sáng', 8, '日 (mặt trời) + 月 (mặt trăng): sáng rõ.'],
  ['林', 'lín', 'lâm', 'Rừng', 8, '木 + 木: hai cây thành rừng nhỏ.'],
  ['家', 'jiā', 'gia', 'Nhà', 10, '宀 (mái nhà) + 豕 (con heo): nhà có nuôi heo.'],
  ['上', 'shàng', 'thượng', 'Trên', 3, 'Vạch ngang dài ở dưới, dấu chỉ phía trên.'],
  ['下', 'xià', 'hạ', 'Dưới', 3, 'Vạch ngang dài ở trên, dấu chỉ phía dưới.'],
  ['王', 'wáng', 'vương', 'Vua', 4, 'Ba nét ngang nối bằng nét sổ: trời – người – đất.'],
  ['田', 'tián', 'điền', 'Ruộng', 5, 'Hình thửa ruộng chia bốn ô.'],
  ['车', 'chē', 'xa', 'Xe', 4, 'Hình chiếc xe nhìn từ trên xuống (giản thể).']
];

const TIPS = [
  'Mỗi ngày 10 phút còn hơn 1 tiếng dồn cuối tuần! 🐼',
  'Chạm vào chữ Hán để nghe phát âm, rồi đọc theo thật to nhé.',
  'Tắt Pinyin (nút Py) khi đã quen mặt chữ để luyện đọc chữ Hán thật.',
  'Vào tab Ôn tập mỗi ngày: từ đúng lúc sắp quên sẽ được nhắc lại.',
  'Thanh 3 hay đọc sai nhất: nhớ “xuống thấp rồi mới lên”.',
  'Câu “我没听懂” rất hữu ích khi đi làm – bấm ⚡ Phản xạ nhanh để nghe.',
  'Sai cũng không sao, câu sai sẽ được hỏi lại cuối bài.',
  'Hãy tập viết 5 chữ mỗi ngày trong tab Chữ Hán ✍️'
];
