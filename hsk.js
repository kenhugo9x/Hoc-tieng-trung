/* ===== TỪ VỰNG THEO ĐỀ CƯƠNG HSK MỚI (công bố 11/2025) =====
 * HSK 1: 162 từ app chưa có, chia 11 chủ đề. Danh sách từ: github.com/drkameleon/complete-hsk-vocabulary (MIT); nghĩa Việt và câu mẫu soạn riêng.
 * Mã chặng h<bậc>_<số> (h1_1, h1_2…). Định dạng từ/câu như data.js. Các chặng này đứng ngay sau u6 và có extra = true:
 * không chặn lộ trình của người đã học qua u6 (xem unlocked/currentLesson trong learn.js). */
(function () {
  const REL = new Date(2026, 11, 27).getTime();   // có rel để app báo "Có nội dung mới"
  const L = [
    unit('h1_1', 'HSK 1: Đại từ & chỉ định', 'Các bạn, họ, cái này, cái kia', '👉', '#0EA5E9', [
      '你们|nǐmen|Các bạn|👥', '您|nín|Ngài / Ông / Bà (lịch sự)|🙇', '他们|tāmen|Họ (nam hoặc cả nam lẫn nữ)|👬', '她们|tāmen|Họ (toàn nữ)|👭',
      '它|tā|Nó (con vật, đồ vật)|🐾', '它们|tāmen|Chúng nó (con vật, đồ vật)|🐣', '大家|dàjiā|Mọi người|🙌', '们|men|(hậu tố số nhiều chỉ người)|➕',
      '那|nà|Kia / Đó|👉', '那些|nàxiē|Những cái kia|📦', '这些|zhèxiē|Những cái này|🧺', '那儿|nàr|Ở đó (khẩu ngữ)|📍',
      '那里|nàlǐ|Ở đó|🗺️', '那边|nàbiān|Bên kia|↗️', '这儿|zhèr|Ở đây (khẩu ngữ)|📌', '这边|zhèbiān|Bên này|👈'
    ], [
      '你们是学生吗？|Nǐmen shì xuésheng ma?|Các bạn là học sinh à?|你们 是 学生 吗',
      '他们是我的朋友。|Tāmen shì wǒ de péngyou.|Họ là bạn của tôi.|他们 是 我的 朋友',
      '那是什么？|Nà shì shénme?|Kia là cái gì?|那 是 什么',
      '您在这儿工作吗？|Nín zài zhèr gōngzuò ma?|Ông làm việc ở đây ạ?|您 在 这儿 工作 吗',
      '这些苹果很便宜。|Zhèxiē píngguǒ hěn piányi.|Những quả táo này rất rẻ.|这些 苹果 很 便宜',
      '它喜欢喝牛奶。|Tā xǐhuan hē niúnǎi.|Nó thích uống sữa.|它 喜欢 喝 牛奶'
    ]),
    unit('h1_2', 'HSK 1: Từ để hỏi & hư từ', 'Ai, nào, thế nào, cũng, đều', '❓', '#8B5CF6', [
      '谁|shéi|Ai|🕵️', '哪|nǎ|Nào|❔', '哪里|nǎlǐ|Ở đâu|🧭', '哪些|nǎxiē|Những cái nào|🗃️',
      '怎么|zěnme|Thế nào / Làm sao|🤔', '怎么样|zěnmeyàng|Như thế nào / Ra sao|💭', '呢|ne|(trợ từ) còn… thì sao? / nhỉ|💬', '吧|ba|(trợ từ) nhé / đi / chứ|🗨️',
      '和|hé|Và / Với|🔗', '也|yě|Cũng|➰', '都|dōu|Đều|💯', '还|hái|Vẫn / Còn|🔄',
      '只|zhǐ|Chỉ|☝️', '真|zhēn|Thật là / Thật|✨', '非常|fēicháng|Vô cùng / Rất|🔥', '正在|zhèngzài|Đang (làm gì)|⏳'
    ], [
      '他是谁？|Tā shì shéi?|Anh ấy là ai?|他 是 谁',
      '我很好，你呢？|Wǒ hěn hǎo, nǐ ne?|Tôi khỏe, còn bạn?|我 很 好 你 呢',
      '你怎么去公司？|Nǐ zěnme qù gōngsī?|Bạn đến công ty bằng cách nào?|你 怎么 去 公司',
      '我和他都是老师。|Wǒ hé tā dōu shì lǎoshī.|Tôi và anh ấy đều là giáo viên.|我 和 他 都 是 老师',
      '我正在工作。|Wǒ zhèngzài gōngzuò.|Tôi đang làm việc.|我 正在 工作',
      '今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?|今天 天气 怎么样'
    ]),
    unit('h1_3', 'HSK 1: Số lượng & lượng từ', 'Quyển, chiếc, một ít, một nửa', '🔢', '#F59E0B', [
      '第|dì|Thứ (số thứ tự)|🥇', '本|běn|Quyển, cuốn (lượng từ sách)|📗', '件|jiàn|Chiếc, cái (áo, sự việc)|👚', '些|xiē|Vài / Một ít|🤏',
      '一些|yìxiē|Một ít / Một số|🍬', '有些|yǒuxiē|Có một số|🔸', '有的|yǒude|Có cái / Có người|🔹', '有点儿|yǒudiǎnr|Hơi / Có chút|😐',
      '一半|yíbàn|Một nửa|🌗', '元|yuán|Đồng (tiền Trung Quốc)|💴', '分|fēn|Phút / Điểm / Xu|🔢', '字|zì|Chữ|🔤',
      '多|duō|Nhiều|📈', '少|shǎo|Ít|📉'
    ], [
      '我有一本书。|Wǒ yǒu yì běn shū.|Tôi có một quyển sách.|我 有 一 本 书',
      '我买两件衣服。|Wǒ mǎi liǎng jiàn yīfu.|Tôi mua hai cái áo.|我 买 两 件 衣服',
      '我今天有点儿累。|Wǒ jīntiān yǒudiǎnr lèi.|Hôm nay tôi hơi mệt.|我 今天 有点儿 累',
      '有的人喜欢喝茶。|Yǒude rén xǐhuan hē chá.|Có người thích uống trà.|有的 人 喜欢 喝 茶',
      '我会说一些中文。|Wǒ huì shuō yìxiē Zhōngwén.|Tôi biết nói một ít tiếng Trung.|我 会 说 一些 中文'
    ]),
    unit('h1_4', 'HSK 1: Thời gian', 'Năm nay, buổi sáng, lúc nào', '🕒', '#10B981', [
      '天|tiān|Ngày / Trời|☀️', '日|rì|Ngày (trong lịch)|📅', '今年|jīnnián|Năm nay|🗓️', '明年|míngnián|Năm sau|⏭️',
      '去年|qùnián|Năm ngoái|⏮️', '星期日|xīngqīrì|Chủ nhật|🛐', '星期天|xīngqītiān|Chủ nhật (khẩu ngữ)|🌞', '上午|shàngwǔ|Buổi sáng (trước trưa)|🌅',
      '中午|zhōngwǔ|Buổi trưa|🕛', '白天|báitiān|Ban ngày|🌤️', '早|zǎo|Sớm|🐓', '晚|wǎn|Muộn|🌙',
      '小时|xiǎoshí|Tiếng đồng hồ|⏰', '时候|shíhou|Lúc / Khi|⌛'
    ], [
      '今年我二十岁。|Jīnnián wǒ èrshí suì.|Năm nay tôi 20 tuổi.|今年 我 二 十 岁',
      '明天上午我上班。|Míngtiān shàngwǔ wǒ shàngbān.|Sáng mai tôi đi làm.|明天 上午 我 上班',
      '星期天你做什么？|Xīngqītiān nǐ zuò shénme?|Chủ nhật bạn làm gì?|星期天 你 做 什么',
      '我工作八个小时。|Wǒ gōngzuò bā gè xiǎoshí.|Tôi làm việc tám tiếng.|我 工作 八 个 小时',
      '你什么时候来？|Nǐ shénme shíhou lái?|Khi nào bạn đến?|你 什么 时候 来'
    ]),
    unit('h1_5', 'HSK 1: Vị trí & nơi chốn', 'Trên dưới, trong ngoài, cửa hàng', '🧭', '#EC4899', [
      '上|shàng|Trên / Lên|⬆️', '下|xià|Dưới / Xuống|⬇️', '前|qián|Trước|⏩', '后|hòu|Sau|⏪',
      '里|lǐ|Trong|📥', '外|wài|Ngoài|📤', '外边|wàibian|Bên ngoài|🏞️', '边|biān|Bên / Phía|↔️',
      '房间|fángjiān|Phòng|🚪', '店|diàn|Cửa hàng / Tiệm|🏪', '书店|shūdiàn|Hiệu sách|📚', '饭店|fàndiàn|Nhà hàng / Khách sạn|🍽️',
      '电影院|diànyǐngyuàn|Rạp chiếu phim|🎦', '国|guó|Nước, quốc gia|🌏'
    ], [
      '书店在哪里？|Shūdiàn zài nǎlǐ?|Hiệu sách ở đâu?|书店 在 哪里',
      '我在房间里。|Wǒ zài fángjiān lǐ.|Tôi ở trong phòng.|我 在 房间 里',
      '他在外边。|Tā zài wàibian.|Anh ấy ở bên ngoài.|他 在 外边',
      '手机在桌子上。|Shǒujī zài zhuōzi shàng.|Điện thoại ở trên bàn.|手机 在 桌子 上',
      '你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?|你 是 哪 国 人'
    ]),
    unit('h1_6', 'HSK 1: Người & gia đình', 'Người nhà, bạn học, xưng hô', '👪', '#14B8A6', [
      '家人|jiārén|Người nhà|👨‍👩‍👧‍👦', '男|nán|Nam|👨', '女|nǚ|Nữ|👩', '男朋友|nánpéngyou|Bạn trai|👦',
      '女朋友|nǚpéngyou|Bạn gái|👧', '先生|xiānsheng|Ông / Anh / Chồng|🤵', '女士|nǚshì|Bà / Cô (lịch sự)|👩‍💼', '小朋友|xiǎopéngyǒu|Bạn nhỏ / Trẻ em|🧒',
      '同学|tóngxué|Bạn học|🧑‍🤝‍🧑', '大学生|dàxuéshēng|Sinh viên|🧑‍🎓', '中学生|zhōngxuéshēng|Học sinh trung học|🎒', '小学生|xiǎoxuéshēng|Học sinh tiểu học|✏️'
    ], [
      '我的家人都在越南。|Wǒ de jiārén dōu zài Yuènán.|Người nhà tôi đều ở Việt Nam.|我的 家人 都 在 越南',
      '她是我的女朋友。|Tā shì wǒ de nǚpéngyou.|Cô ấy là bạn gái của tôi.|她 是 我的 女朋友',
      '先生，请坐。|Xiānsheng, qǐng zuò.|Thưa ông, mời ngồi.|先生 请 坐',
      '小朋友，你几岁？|Xiǎopéngyǒu, nǐ jǐ suì?|Bạn nhỏ, cháu mấy tuổi?|小朋友 你 几 岁',
      '你的同学是大学生吗？|Nǐ de tóngxué shì dàxuéshēng ma?|Bạn học của bạn là sinh viên à?|你的 同学 是 大学生 吗'
    ]),
    unit('h1_7', 'HSK 1: Trường học & học tập', 'Trường lớp, đọc viết, chữ Hán', '🏫', '#6366F1', [
      '学校|xuéxiào|Trường học|🏫', '大学|dàxué|Đại học|🎓', '中学|zhōngxué|Trường trung học|🏤', '小学|xiǎoxué|Trường tiểu học|🏠',
      '学|xué|Học|🧠', '学习|xuéxí|Học tập|📖', '上学|shàngxué|Đi học|🚸', '上课|shàngkè|Lên lớp / Vào học|🔔',
      '下课|xiàkè|Tan học (hết tiết)|🛎️', '课|kè|Bài học / Tiết học|📝', '书|shū|Sách|📕', '读|dú|Đọc|👓',
      '读书|dúshū|Đọc sách / Đi học|📚', '写|xiě|Viết|🖊️', '汉语|Hànyǔ|Tiếng Hán / Tiếng Trung|🀄', '汉字|Hànzì|Chữ Hán|🈶',
      '问|wèn|Hỏi|🙋', '问题|wèntí|Câu hỏi / Vấn đề|❓'
    ], [
      '我在学校学习汉语。|Wǒ zài xuéxiào xuéxí Hànyǔ.|Tôi học tiếng Trung ở trường.|我 在 学校 学习 汉语',
      '你会写汉字吗？|Nǐ huì xiě Hànzì ma?|Bạn biết viết chữ Hán không?|你 会 写 汉字 吗',
      '我想问一个问题。|Wǒ xiǎng wèn yí gè wèntí.|Tôi muốn hỏi một câu.|我 想 问 一 个 问题',
      '他喜欢读书。|Tā xǐhuan dúshū.|Anh ấy thích đọc sách.|他 喜欢 读书',
      '我们几点上课？|Wǒmen jǐ diǎn shàngkè?|Mấy giờ chúng ta vào học?|我们 几 点 上课'
    ]),
    unit('h1_8', 'HSK 1: Ăn uống & đồ vật', 'Bữa ăn, trái cây, bàn ghế', '🍽️', '#F97316', [
      '饭|fàn|Cơm / Bữa ăn|🍚', '菜|cài|Món ăn / Rau|🥬', '早饭|zǎofàn|Bữa sáng|🌅', '午饭|wǔfàn|Bữa trưa|🍱',
      '晚饭|wǎnfàn|Bữa tối|🌃', '做饭|zuòfàn|Nấu cơm|🍳', '包子|bāozi|Bánh bao|🥟', '饺子|jiǎozi|Sủi cảo|🥠',
      '面包|miànbāo|Bánh mì|🍞', '水果|shuǐguǒ|Trái cây|🍇', '杯子|bēizi|Cái cốc|🥤', '桌子|zhuōzi|Cái bàn|🪵',
      '椅子|yǐzi|Cái ghế|🪑', '东西|dōngxi|Đồ vật / Đồ đạc|🛍️', '电视|diànshì|Ti vi|📺', '电影|diànyǐng|Phim|🎬'
    ], [
      '你想吃什么菜？|Nǐ xiǎng chī shénme cài?|Bạn muốn ăn món gì?|你 想 吃 什么 菜',
      '早饭我吃包子。|Zǎofàn wǒ chī bāozi.|Bữa sáng tôi ăn bánh bao.|早饭 我 吃 包子',
      '我喜欢吃水果。|Wǒ xǐhuan chī shuǐguǒ.|Tôi thích ăn trái cây.|我 喜欢 吃 水果',
      '妈妈在家做饭。|Māma zài jiā zuòfàn.|Mẹ nấu cơm ở nhà.|妈妈 在 家 做饭',
      '这是谁的东西？|Zhè shì shéi de dōngxi?|Đây là đồ của ai?|这 是 谁 的 东西'
    ]),
    unit('h1_9', 'HSK 1: Hành động hằng ngày', 'Xem, tìm, mặc, chơi, biết', '🏃', '#EF4444', [
      '做|zuò|Làm|🛠️', '看|kàn|Nhìn / Xem|👀', '看见|kànjiàn|Nhìn thấy|👁️', '听见|tīngjiàn|Nghe thấy|👂',
      '说话|shuōhuà|Nói chuyện|🗣️', '打电话|dǎ diànhuà|Gọi điện thoại|📞', '喂|wéi|A lô (nghe điện thoại)|☎️', '找|zhǎo|Tìm|🔍',
      '住|zhù|Ở / Sống tại|🏡', '穿|chuān|Mặc|👔', '玩|wán|Chơi|🎮', '唱|chàng|Hát|🎤',
      '歌|gē|Bài hát|🎵', '睡|shuì|Ngủ|😴', '起床|qǐchuáng|Thức dậy|⏰', '知道|zhīdào|Biết|💡',
      '觉得|juéde|Cảm thấy / Cho rằng|🤔', '能|néng|Có thể|💪', '没有|méiyǒu|Không có / Chưa|🈚', '不要|búyào|Đừng / Không cần|🙅'
    ], [
      '你住在哪儿？|Nǐ zhù zài nǎr?|Bạn sống ở đâu?|你 住 在 哪儿',
      '我在看电视。|Wǒ zài kàn diànshì.|Tôi đang xem ti vi.|我 在 看 电视',
      '你在找什么？|Nǐ zài zhǎo shénme?|Bạn đang tìm gì vậy?|你 在 找 什么',
      '我没有时间。|Wǒ méiyǒu shíjiān.|Tôi không có thời gian.|我 没有 时间',
      '我不知道。|Wǒ bù zhīdào.|Tôi không biết.|我 不 知道',
      '我早上六点起床。|Wǒ zǎoshang liù diǎn qǐchuáng.|Tôi dậy lúc 6 giờ sáng.|我 早上 六 点 起床'
    ]),
    unit('h1_10', 'HSK 1: Đi lại & sức khỏe', 'Xe cộ, máy bay, đi khám', '🚆', '#3B82F6', [
      '车|chē|Xe|🚙', '开|kāi|Mở / Lái|🔓', '开车|kāichē|Lái xe|🚗', '火车|huǒchē|Tàu hỏa|🚆',
      '飞机|fēijī|Máy bay|✈️', '到|dào|Đến|🏁', '回|huí|Về / Quay lại|↩️', '病|bìng|Bệnh / Bị ốm|🤒',
      '生病|shēngbìng|Bị ốm|🤧', '看病|kànbìng|Đi khám bệnh|🏥'
    ], [
      '你会开车吗？|Nǐ huì kāichē ma?|Bạn biết lái xe không?|你 会 开车 吗',
      '我坐飞机去中国。|Wǒ zuò fēijī qù Zhōngguó.|Tôi đi máy bay sang Trung Quốc.|我 坐 飞机 去 中国',
      '你几点到公司？|Nǐ jǐ diǎn dào gōngsī?|Mấy giờ bạn đến công ty?|你 几 点 到 公司',
      '他生病了。|Tā shēngbìng le.|Anh ấy bị ốm rồi.|他 生病 了',
      '我要去医院看病。|Wǒ yào qù yīyuàn kànbìng.|Tôi phải đi bệnh viện khám bệnh.|我 要 去 医院 看病'
    ]),
    unit('h1_11', 'HSK 1: Miêu tả & thiên nhiên', 'To nhỏ, đẹp, mèo chó, mưa tuyết', '🎨', '#1FA99A', [
      '大|dà|To / Lớn|🐘', '小|xiǎo|Nhỏ|🐁', '新|xīn|Mới|🆕', '对|duì|Đúng|✅',
      '好看|hǎokàn|Đẹp / Hay (phim, sách)|🌸', '好听|hǎotīng|Nghe hay|🎶', '好玩儿|hǎowánr|Vui / Thú vị|🎢', '事|shì|Việc / Chuyện|📌',
      '猫|māo|Con mèo|🐱', '狗|gǒu|Con chó|🐶', '雨|yǔ|Mưa|🌧️', '雪|xuě|Tuyết|❄️'
    ], [
      '这个房间很大。|Zhège fángjiān hěn dà.|Căn phòng này rất to.|这个 房间 很 大',
      '这个电影很好看。|Zhège diànyǐng hěn hǎokàn.|Bộ phim này rất hay.|这个 电影 很 好看',
      '我家有猫和狗。|Wǒ jiā yǒu māo hé gǒu.|Nhà tôi có mèo và chó.|我 家 有 猫 和 狗',
      '我今天有事。|Wǒ jīntiān yǒu shì.|Hôm nay tôi có việc.|我 今天 有 事',
      '昨天下雪了。|Zuótiān xià xuě le.|Hôm qua có tuyết rơi.|昨天 下 雪 了'
    ])
  ];
  L.forEach(u => { u.rel = REL; u.until = 0; u.isNew = false; u.extra = true; });
  UNITS.splice(UNITS.findIndex(u => u.id === 'u6') + 1, 0, ...L);
})();

/* ===== HSK 2 TRỞ LÊN: cùng định dạng, chỉ gồm từ app chưa có. Mỗi cấp chèn sau chặng ghi ở add(…). ===== */
(function () {
  const REL = new Date(2026, 11, 27).getTime();
  const add = (after, L) => { L.forEach(u => { u.rel = REL; u.until = 0; u.isNew = false; u.extra = true; }); UNITS.splice(UNITS.findIndex(u => u.id === after) + 1, 0, ...L); };
  Object.assign(EXTRA_PY, { '我家': 'wǒ jiā', '杯': 'bēi', '一下': 'yíxià', '吃饭': 'chīfàn', '回国': 'huíguó', '想法': 'xiǎngfǎ', '谢': 'xiè' });
  /* HSK 2: 166 từ, 42 câu */
  add('u13', [
    unit('h2_1', 'HSK 2: Phương hướng & vị trí', 'Trái phải, trước sau, bên cạnh', '🧭', '#F59E0B', [
      '左|zuǒ|Trái|⬅️', '左边|zuǒbian|Bên trái|👈', '右|yòu|Phải (hướng)|➡️', '右边|yòubian|Bên phải|👉',
      '前面|qiánmiàn|Phía trước|⏩', '后面|hòumiàn|Phía sau|⏪', '里面|lǐmiàn|Bên trong|📥', '外面|wàimiàn|Bên ngoài|📤',
      '上面|shàngmiàn|Phía trên|⬆️', '下面|xiàmiàn|Phía dưới|⬇️', '旁边|pángbiān|Bên cạnh|↔️', '门口|ménkǒu|Cửa ra vào|🚪',
      '离|lí|Cách (khoảng cách)|📏', '往|wǎng|Về phía / Hướng tới|🧭', '从|cóng|Từ (nơi, lúc)|🏁', '路上|lùshang|Trên đường|🛣️'
    ], [
      '洗手间在左边。|Xǐshǒujiān zài zuǒbian.|Nhà vệ sinh ở bên trái.|洗手间 在 左边',
      '超市在公司旁边。|Chāoshì zài gōngsī pángbiān.|Siêu thị ở bên cạnh công ty.|超市 在 公司 旁边',
      '我家离公司很远。|Wǒ jiā lí gōngsī hěn yuǎn.|Nhà tôi cách công ty rất xa.|我家 离 公司 很 远',
      '我在门口等你。|Wǒ zài ménkǒu děng nǐ.|Tôi đợi bạn ở cửa.|我 在 门口 等 你'
    ]),
    unit('h2_2', 'HSK 2: Ra vào & đi lại', 'Đi, chạy, ra, vào, quay về', '🚶', '#10B981', [
      '走|zǒu|Đi (bộ) / Rời đi|🚶', '走路|zǒulù|Đi bộ|👣', '跑|pǎo|Chạy|🏃', '跑步|pǎobù|Chạy bộ|🏃‍♀️',
      '出|chū|Ra|📤', '出来|chūlái|Đi ra (về phía người nói)|🙋', '出去|chūqù|Đi ra ngoài|🚪', '出门|chūmén|Ra khỏi nhà|🏠',
      '进|jìn|Vào|📥', '进来|jìnlái|Đi vào (về phía người nói)|🫴', '进去|jìnqù|Đi vào trong|⤵️', '过|guò|Qua / Trải qua|🌉',
      '过来|guòlái|Lại đây|👋', '过去|guòqù|Đi qua đó / Quá khứ|🔙', '回来|huílái|Trở về đây|↩️', '回去|huíqù|Quay về đó|🔁'
    ], [
      '我每天早上跑步。|Wǒ měi tiān zǎoshang pǎobù.|Sáng nào tôi cũng chạy bộ.|我 每 天 早上 跑步',
      '请进来坐。|Qǐng jìnlái zuò.|Mời vào ngồi.|请 进来 坐',
      '我走路去上班。|Wǒ zǒulù qù shàngbān.|Tôi đi bộ đi làm.|我 走路 去 上班',
      '你几点回来？|Nǐ jǐ diǎn huílái?|Mấy giờ bạn về?|你 几 点 回来'
    ]),
    unit('h2_3', 'HSK 2: Du lịch & vé', 'Mua vé, gọi xe, ra nước ngoài', '🧳', '#EC4899', [
      '上来|shànglái|Đi lên đây|🔼', '上去|shàngqù|Đi lên đó|🧗', '下来|xiàlái|Đi xuống đây|🔽', '下去|xiàqù|Đi xuống đó|🛝',
      '起来|qǐlái|Đứng dậy / Dậy|🙆', '车站|chēzhàn|Bến xe / Nhà ga|🚏', '打车|dǎchē|Bắt taxi / Gọi xe|🚕', '飞|fēi|Bay|🕊️',
      '机票|jīpiào|Vé máy bay|🛫', '票|piào|Vé|🎫', '门票|ménpiào|Vé vào cửa|🎟️', '旅游|lǚyóu|Du lịch|🧳',
      '出国|chūguó|Ra nước ngoài|🌍', '外国|wàiguó|Nước ngoài|🗺️', '路|lù|Đường|🛤️', '条|tiáo|Con, cái, chiếc (vật dài)|〰️'
    ], [
      '我们打车去车站。|Wǒmen dǎchē qù chēzhàn.|Chúng tôi gọi xe ra bến.|我们 打车 去 车站',
      '我想去中国旅游。|Wǒ xiǎng qù Zhōngguó lǚyóu.|Tôi muốn đi du lịch Trung Quốc.|我 想 去 中国 旅游',
      '机票多少钱？|Jīpiào duōshao qián?|Vé máy bay bao nhiêu tiền?|机票 多少 钱',
      '你出国工作吗？|Nǐ chūguó gōngzuò ma?|Bạn ra nước ngoài làm việc à?|你 出国 工作 吗'
    ]),
    unit('h2_4', 'HSK 2: Nơi chốn & đồ dùng', 'Tòa nhà, lớp học, cặp sách, trà', '🏬', '#14B8A6', [
      '楼|lóu|Tòa nhà / Tầng|🏢', '门|mén|Cửa|🚪', '间|jiān|Gian, phòng (lượng từ)|🛏️', '教室|jiàoshì|Phòng học|🏫',
      '商场|shāngchǎng|Trung tâm thương mại|🏬', '饭馆|fànguǎn|Quán ăn|🍜', '洗手间|xǐshǒujiān|Nhà vệ sinh / Phòng rửa tay|🚻', '本子|běnzi|Quyển vở|📓',
      '笔|bǐ|Bút|🖊️', '书包|shūbāo|Cặp sách|🎒', '包|bāo|Túi / Bọc / Gói|👜', '裤子|kùzi|Quần|👖',
      '手表|shǒubiǎo|Đồng hồ đeo tay|⌚', '面|miàn|Mì / Mặt|🍝', '红茶|hóngchá|Hồng trà / Trà đen|🫖', '绿茶|lǜchá|Trà xanh|🍵',
      '奶茶|nǎichá|Trà sữa|🧋'
    ], [
      '我要一杯奶茶。|Wǒ yào yì bēi nǎichá.|Tôi muốn một ly trà sữa.|我 要 一 杯 奶茶',
      '他们在教室里。|Tāmen zài jiàoshì lǐ.|Họ ở trong phòng học.|他们 在 教室 里',
      '这条裤子太长了。|Zhè tiáo kùzi tài cháng le.|Cái quần này dài quá.|这 条 裤子 太 长 了',
      '我的书包里有两本书。|Wǒ de shūbāo lǐ yǒu liǎng běn shū.|Trong cặp của tôi có hai quyển sách.|我 的 书包 里 有 两 本 书'
    ]),
    unit('h2_5', 'HSK 2: Màu sắc, thời tiết & con người', 'Đỏ, đen, trời nắng, vợ chồng', '🎨', '#6366F1', [
      '颜色|yánsè|Màu sắc|🎨', '白色|báisè|Màu trắng|⚪', '黑色|hēisè|Màu đen|⚫', '红色|hóngsè|Màu đỏ|🔴',
      '绿色|lǜsè|Màu xanh lá|🟢', '花|huā|Hoa / Tiêu (tiền)|🌺', '鸟|niǎo|Con chim|🐦', '晴|qíng|Trời nắng, quang|☀️',
      '阴|yīn|Trời âm u|☁️', '男孩儿|nánháir|Bé trai|👦', '女孩儿|nǚháir|Bé gái|👧', '小孩儿|xiǎoháir|Trẻ con|🧒',
      '丈夫|zhàngfu|Chồng|🤵', '妻子|qīzi|Vợ|👰', '个子|gèzi|Vóc dáng / Chiều cao|📏', '身体|shēntǐ|Cơ thể / Sức khỏe|🧍',
      '姓|xìng|Họ (trong tên)|🏷️', '姓名|xìngmíng|Họ và tên|📛'
    ], [
      '你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|Bạn thích màu gì?|你 喜欢 什么 颜色',
      '他的妻子是老师。|Tā de qīzi shì lǎoshī.|Vợ của anh ấy là giáo viên.|他 的 妻子 是 老师',
      '爸爸身体很好。|Bàba shēntǐ hěn hǎo.|Bố tôi rất khỏe.|爸爸 身体 很 好',
      '他个子很高。|Tā gèzi hěn gāo.|Anh ấy rất cao.|他 个子 很 高'
    ]),
    unit('h2_6', 'HSK 2: Học hành & thi cử', 'Khai giảng, thi, nhớ, quên', '✍️', '#F97316', [
      '高中|gāozhōng|Cấp ba / Trung học phổ thông|🏫', '班|bān|Lớp / Ca làm|👥', '开学|kāixué|Khai giảng|🎒', '考|kǎo|Thi / Kiểm tra|📝',
      '考试|kǎoshì|Kỳ thi / Thi cử|📄', '题|tí|Đề / Câu hỏi thi|❔', '词|cí|Từ (từ ngữ)|🔤', '教|jiāo|Dạy|👩‍🏫',
      '介绍|jièshào|Giới thiệu|🤝', '告诉|gàosu|Nói cho biết|🗣️', '准备|zhǔnbèi|Chuẩn bị|🧰', '记得|jìde|Nhớ (còn nhớ)|🧠',
      '忘|wàng|Quên|🤦', '画|huà|Vẽ / Bức tranh|🖼️', '错|cuò|Sai|❌', '意思|yìsi|Ý nghĩa|💡'
    ], [
      '这个词是什么意思？|Zhège cí shì shénme yìsi?|Từ này nghĩa là gì?|这个 词 是 什么 意思',
      '明天我们有考试。|Míngtiān wǒmen yǒu kǎoshì.|Ngày mai chúng tôi có bài thi.|明天 我们 有 考试',
      '她教我中文。|Tā jiāo wǒ Zhōngwén.|Cô ấy dạy tôi tiếng Trung.|她 教 我 中文',
      '请告诉我你的名字。|Qǐng gàosu wǒ nǐ de míngzi.|Làm ơn cho tôi biết tên bạn.|请 告诉 我 你 的 名字'
    ]),
    unit('h2_7', 'HSK 2: Thể thao & giải trí', 'Bóng đá, bơi, nhảy, lên mạng', '⚽', '#EF4444', [
      '运动|yùndòng|Vận động / Thể thao|🏋️', '球|qiú|Quả bóng|🏐', '篮球|lánqiú|Bóng rổ|🏀', '足球|zúqiú|Bóng đá|⚽',
      '踢|tī|Đá (bằng chân)|🦵', '打|dǎ|Đánh / Chơi (bóng)|👊', '游|yóu|Bơi / Dạo chơi|🌊', '游泳|yóuyǒng|Bơi lội|🏊',
      '跳舞|tiàowǔ|Nhảy múa|💃', '上网|shàngwǎng|Lên mạng|🌐', '网上|wǎngshàng|Trên mạng|💻', '有意思|yǒuyìsi|Thú vị|🤩',
      '没意思|méiyìsi|Chán / Không thú vị|🥱', '舒服|shūfu|Thoải mái / Dễ chịu|😌', '不错|búcuò|Không tệ / Khá tốt|👌', '希望|xīwàng|Hy vọng|🌠'
    ], [
      '你会游泳吗？|Nǐ huì yóuyǒng ma?|Bạn biết bơi không?|你 会 游泳 吗',
      '周末我们去踢足球吧。|Zhōumò wǒmen qù tī zúqiú ba.|Cuối tuần chúng ta đi đá bóng nhé.|周末 我们 去 踢 足球 吧',
      '这个电影很有意思。|Zhège diànyǐng hěn yǒuyìsi.|Bộ phim này rất thú vị.|这个 电影 很 有意思',
      '我喜欢在网上买东西。|Wǒ xǐhuan zài wǎngshàng mǎi dōngxi.|Tôi thích mua đồ trên mạng.|我 喜欢 在 网上 买 东西'
    ]),
    unit('h2_8', 'HSK 2: Hành động & trợ từ', 'Giúp, cầm, đợi, rửa, đừng', '✋', '#3B82F6', [
      '帮|bāng|Giúp|🤝', '拿|ná|Cầm / Lấy|🤲', '送|sòng|Tặng / Tiễn / Giao|🎁', '洗|xǐ|Rửa / Giặt|🧼',
      '等|děng|Đợi / Chờ|⏳', '站|zhàn|Đứng / Trạm|🧍', '动|dòng|Động đậy / Di chuyển|🫨', '打开|dǎkāi|Mở ra / Bật lên|📂',
      '坏|huài|Hỏng / Xấu|💔', '让|ràng|Để cho / Bảo (ai làm gì)|👐', '完|wán|Xong / Hết|🏁', '长|cháng|Dài|📏',
      '别|bié|Đừng|🚫', '得|de|(trợ từ nối động từ với mức độ)|🔗', '地|de|(trợ từ đứng trước động từ)|🧩', '着|zhe|(trợ từ chỉ trạng thái đang kéo dài)|➿'
    ], [
      '请帮我拿一下。|Qǐng bāng wǒ ná yíxià.|Làm ơn cầm giúp tôi một chút.|请 帮 我 拿 一下',
      '请等一下。|Qǐng děng yíxià.|Xin đợi một chút.|请 等 一下',
      '别动！|Bié dòng!|Đừng động đậy!|别 动',
      '我的手机坏了。|Wǒ de shǒujī huài le.|Điện thoại của tôi hỏng rồi.|我 的 手机 坏 了',
      '你说得很好。|Nǐ shuō de hěn hǎo.|Bạn nói rất tốt.|你 说 得 很 好'
    ]),
    unit('h2_9', 'HSK 2: Thời gian & số lần', 'Lần, mỗi, đã, thường xuyên', '⏱️', '#1FA99A', [
      '时|shí|Giờ / Lúc|🕐', '次|cì|Lần|🔂', '每|měi|Mỗi|📆', '周|zhōu|Tuần|🗓️',
      '万|wàn|Mười nghìn / Vạn|💴', '名|míng|Người (lượng từ chỉ người)|🧑', '位|wèi|Vị (lượng từ lịch sự)|🎩', '一会儿|yíhuìr|Một lát / Lát nữa|⏲️',
      '小时候|xiǎoshíhou|Hồi nhỏ|👶', '从小|cóngxiǎo|Từ nhỏ|🌱', '有时|yǒushí|Có khi / Thỉnh thoảng|🌦️', '已经|yǐjīng|Đã (rồi)|✅',
      '经常|jīngcháng|Thường xuyên|🔄', '正|zhèng|Đang / Đúng lúc|🎯', '快|kuài|Nhanh / Sắp|⚡', '快要|kuàiyào|Sắp sửa|🔜',
      '就|jiù|Thì / Ngay / Chính là|👉', '最|zuì|Nhất|🏆'
    ], [
      '他已经下班了。|Tā yǐjīng xiàbān le.|Anh ấy đã tan làm rồi.|他 已经 下班 了',
      '我经常在食堂吃饭。|Wǒ jīngcháng zài shítáng chīfàn.|Tôi thường ăn ở nhà ăn.|我 经常 在 食堂 吃饭',
      '我去过两次。|Wǒ qù guò liǎng cì.|Tôi đã đi hai lần.|我 去 过 两 次',
      '一会儿见！|Yíhuìr jiàn!|Lát nữa gặp!|一会儿 见'
    ]),
    unit('h2_10', 'HSK 2: Nối câu & lý do', 'Vì sao, cho nên, tuy nhiên', '🔗', '#0EA5E9', [
      '因为|yīnwèi|Bởi vì|🧐', '所以|suǒyǐ|Cho nên / Vì vậy|➡️', '虽然|suīrán|Tuy rằng / Mặc dù|🌓', '但|dàn|Nhưng (viết gọn)|✳️',
      '但是|dànshì|Nhưng mà|🔀', '还是|háishi|Hay là / Vẫn là|⚖️', '可能|kěnéng|Có lẽ / Khả năng|🎲', '为什么|wèishénme|Tại sao|❓',
      '这么|zhème|Như thế này / Đến thế|🤏', '那么|nàme|Như thế kia / Vậy thì|👐', '这样|zhèyàng|Thế này / Như vậy|👇', '那样|nàyàng|Thế kia / Như thế|👆',
      '跟|gēn|Cùng với / Theo|👣', '比|bǐ|So với|📊', '自己|zìjǐ|Bản thân / Tự mình|🙋', '事情|shìqing|Sự việc / Công chuyện|📌',
      '啊|a|(trợ từ cảm thán) à, nhé|😮'
    ], [
      '你为什么没来？|Nǐ wèishénme méi lái?|Tại sao bạn không đến?|你 为什么 没 来',
      '因为下雨，所以我没去。|Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.|Vì trời mưa nên tôi không đi.|因为 下雨 所以 我 没 去',
      '虽然很累，但是我很开心。|Suīrán hěn lèi, dànshì wǒ hěn kāixīn.|Tuy rất mệt nhưng tôi rất vui.|虽然 很 累 但是 我 很 开心',
      '今天比昨天冷。|Jīntiān bǐ zuótiān lěng.|Hôm nay lạnh hơn hôm qua.|今天 比 昨天 冷',
      '你喝茶还是咖啡？|Nǐ hē chá háishi kāfēi?|Bạn uống trà hay cà phê?|你 喝 茶 还是 咖啡'
    ])
  ]);
  /* HSK 3: 422 từ, 88 câu */
  add('n8', [
    unit('h3_1', 'HSK 3: Phương hướng & địa lý', 'Đông tây nam bắc, núi, sông', '🗺️', '#10B981', [
      '东|dōng|Đông (hướng)|🌅', '西|xī|Tây (hướng)|🌇', '南|nán|Nam (hướng)|🧭', '北|běi|Bắc (hướng)|❄️',
      '东北|dōngběi|Đông Bắc|↗️', '东南|dōngnán|Đông Nam|↘️', '西北|xīběi|Tây Bắc|↖️', '西南|xīnán|Tây Nam|↙️',
      '东方|dōngfāng|Phương Đông|🏯', '西方|xīfāng|Phương Tây|🗽', '南方|nánfāng|Miền Nam|🌴', '北方|běifāng|Miền Bắc|🏔️',
      '方向|fāngxiàng|Phương hướng|🧭', '山|shān|Núi|⛰️', '河|hé|Sông|🏞️', '海|hǎi|Biển|🌊',
      '世界|shìjiè|Thế giới|🌍', '太阳|tàiyang|Mặt trời|☀️', '月亮|yuèliang|Mặt trăng|🌙'
    ], [
      '我是北方人。|Wǒ shì běifāng rén.|Tôi là người miền Bắc.|我 是 北方 人',
      '你走错方向了。|Nǐ zǒu cuò fāngxiàng le.|Bạn đi sai hướng rồi.|你 走 错 方向 了',
      '我想去看海。|Wǒ xiǎng qù kàn hǎi.|Tôi muốn đi ngắm biển.|我 想 去 看 海',
      '今天太阳很大。|Jīntiān tàiyang hěn dà.|Hôm nay nắng to.|今天 太阳 很 大'
    ]),
    unit('h3_2', 'HSK 3: Mùa & thiên nhiên', 'Xuân hạ thu đông, cây cỏ', '🌸', '#EC4899', [
      '春天|chūntiān|Mùa xuân|🌸', '夏天|xiàtiān|Mùa hè|🏖️', '秋天|qiūtiān|Mùa thu|🍁', '冬天|dōngtiān|Mùa đông|⛄',
      '季|jì|Mùa / Quý|🍂', '季节|jìjié|Mùa trong năm|🗓️', '四季|sìjì|Bốn mùa|🔄', '树|shù|Cây|🌳',
      '草|cǎo|Cỏ|🌿', '草地|cǎodì|Bãi cỏ|🏕️', '开花|kāihuā|Nở hoa|🌼', '冰|bīng|Băng / Đá lạnh|🧊',
      '刮|guā|Thổi (gió) / Cạo|🌬️', '变|biàn|Thay đổi / Trở nên|🦎', '变成|biànchéng|Biến thành|🦋', '变化|biànhuà|Sự thay đổi|📉',
      '环境|huánjìng|Môi trường|♻️'
    ], [
      '你喜欢什么季节？|Nǐ xǐhuan shénme jìjié?|Bạn thích mùa nào?|你 喜欢 什么 季节',
      '春天花园里很漂亮。|Chūntiān huāyuán lǐ hěn piàoliang.|Mùa xuân trong vườn hoa rất đẹp.|春天 花园 里 很 漂亮',
      '冬天这里很冷。|Dōngtiān zhèlǐ hěn lěng.|Mùa đông ở đây rất lạnh.|冬天 这里 很 冷',
      '这里的环境很好。|Zhèlǐ de huánjìng hěn hǎo.|Môi trường ở đây rất tốt.|这里 的 环境 很 好'
    ]),
    unit('h3_3', 'HSK 3: Động vật & công viên', 'Gấu trúc, ngựa, sở thú', '🐼', '#14B8A6', [
      '动物|dòngwù|Động vật|🐾', '动物园|dòngwùyuán|Sở thú|🦁', '大熊猫|dàxióngmāo|Gấu trúc lớn|🐼', '马|mǎ|Con ngựa|🐎',
      '牛|niú|Con bò / Trâu|🐂', '羊|yáng|Con dê / Cừu|🐑', '鸡|jī|Con gà|🐔', '养|yǎng|Nuôi|🐕',
      '公园|gōngyuán|Công viên|🎡', '花园|huāyuán|Vườn hoa|🌷', '园|yuán|Vườn|🪴', '可爱|kě\'ài|Đáng yêu|🥰',
      '爬|pá|Bò / Leo trèo|🧗', '跳|tiào|Nhảy|🦘', '骑|qí|Cưỡi / Đi (xe đạp, xe máy)|🚴'
    ], [
      '大熊猫真可爱！|Dàxióngmāo zhēn kě\'ài!|Gấu trúc đáng yêu thật!|大熊猫 真 可爱',
      '我们去动物园吧。|Wǒmen qù dòngwùyuán ba.|Chúng ta đi sở thú đi.|我们 去 动物园 吧',
      '他家养了猫和狗。|Tā jiā yǎng le māo hé gǒu.|Nhà anh ấy nuôi mèo và chó.|他 家 养 了 猫 和 狗',
      '我每天骑自行车上班。|Wǒ měi tiān qí zìxíngchē shàngbān.|Ngày nào tôi cũng đi xe đạp đi làm.|我 每 天 骑 自行车 上班'
    ]),
    unit('h3_4', 'HSK 3: Gia đình & con người', 'Chú, dì, hàng xóm, người già', '👪', '#6366F1', [
      '阿姨|āyí|Dì / Cô|👩‍🦰', '叔叔|shūshu|Chú|👨‍🦰', '爱人|àiren|Vợ / Chồng (bạn đời)|💑', '夫妻|fūqī|Vợ chồng|👫',
      '姐妹|jiěmèi|Chị em gái|👭', '大人|dàren|Người lớn|🧑', '老人|lǎorén|Người già|👴', '男人|nánrén|Đàn ông|👨',
      '女人|nǚrén|Phụ nữ|👩', '男生|nánshēng|Nam sinh / Con trai|👦', '女生|nǚshēng|Nữ sinh / Con gái|👧', '别人|biéren|Người khác|🧍',
      '客人|kèrén|Khách|🛎️', '邻居|línjū|Hàng xóm|🏘️', '名人|míngrén|Người nổi tiếng|🌟', '咱们|zánmen|Chúng ta|🫂',
      '结婚|jiéhūn|Kết hôn|💍'
    ], [
      '他们结婚了。|Tāmen jiéhūn le.|Họ kết hôn rồi.|他们 结婚 了',
      '我的邻居是一位老人。|Wǒ de línjū shì yí wèi lǎorén.|Hàng xóm của tôi là một cụ già.|我 的 邻居 是 一 位 老人',
      '别人都走了。|Biéren dōu zǒu le.|Người khác đều đi rồi.|别人 都 走 了',
      '咱们走吧！|Zánmen zǒu ba!|Chúng ta đi thôi!|咱们 走 吧'
    ]),
    unit('h3_5', 'HSK 3: Cơ thể & ngoại hình', 'Tai, chân, cao thấp, béo gầy', '🧍', '#F97316', [
      '脸|liǎn|Mặt|😊', '耳朵|ěrduo|Tai|👂', '嘴|zuǐ|Miệng|👄', '腿|tuǐ|Chân (đùi)|🦵',
      '头发|tóufa|Tóc|💇', '身高|shēngāo|Chiều cao|📏', '矮|ǎi|Thấp (người)|🔻', '胖|pàng|Béo / Mập|🐷',
      '瘦|shòu|Gầy / Ốm|🥢', '年轻|niánqīng|Trẻ|🧑', '老|lǎo|Già / Cũ|👵', '哭|kū|Khóc|😭',
      '难看|nánkàn|Khó coi / Xấu|🙈', '难听|nántīng|Khó nghe|🙉', '短|duǎn|Ngắn|📐', '病人|bìngrén|Bệnh nhân|🤒',
      '住院|zhùyuàn|Nằm viện|🏥', '出院|chūyuàn|Xuất viện|🎈'
    ], [
      '她的头发很长。|Tā de tóufa hěn cháng.|Tóc cô ấy rất dài.|她 的 头发 很 长',
      '他比我矮一点。|Tā bǐ wǒ ǎi yìdiǎn.|Anh ấy thấp hơn tôi một chút.|他 比 我 矮 一点',
      '你瘦了！|Nǐ shòu le!|Bạn gầy đi rồi!|你 瘦 了',
      '爸爸明天出院。|Bàba míngtiān chūyuàn.|Ngày mai bố xuất viện.|爸爸 明天 出院'
    ]),
    unit('h3_6', 'HSK 3: Quần áo & đồ dùng', 'Áo sơ mi, váy, ô, bàn chải', '👗', '#EF4444', [
      '衬衫|chènshān|Áo sơ mi|👔', '上衣|shàngyī|Áo (mặc phần trên)|👚', '大衣|dàyī|Áo khoác dài|🧥', '裙子|qúnzi|Váy|👗',
      '短裤|duǎnkù|Quần đùi|🩳', '伞|sǎn|Cái ô / Dù|☂️', '双|shuāng|Đôi (lượng từ)|👟', '牙刷|yáshuā|Bàn chải đánh răng|🪥',
      '刷|shuā|Chải / Quẹt (thẻ)|🖌️', '箱子|xiāngzi|Cái hộp / Vali|🧳', '耳机|ěrjī|Tai nghe|🎧', '灯|dēng|Đèn|💡',
      '沙发|shāfā|Ghế sofa|🛋️', '冰箱|bīngxiāng|Tủ lạnh|🧊', '相机|xiàngjī|Máy ảnh|📷', '旧|jiù|Cũ (đồ vật)|🏚️',
      '脏|zāng|Bẩn|💩', '干净|gānjìng|Sạch sẽ|✨'
    ], [
      '这条裙子很漂亮。|Zhè tiáo qúnzi hěn piàoliang.|Chiếc váy này rất đẹp.|这 条 裙子 很 漂亮',
      '别忘了带伞。|Bié wàng le dài sǎn.|Đừng quên mang ô.|别 忘 了 带 伞',
      '衣服脏了，要洗。|Yīfu zāng le, yào xǐ.|Quần áo bẩn rồi, phải giặt.|衣服 脏 了 要 洗',
      '牛奶在冰箱里。|Niúnǎi zài bīngxiāng lǐ.|Sữa ở trong tủ lạnh.|牛奶 在 冰箱 里'
    ]),
    unit('h3_7', 'HSK 3: Ăn uống', 'Thực đơn, bát đũa, bia, bánh kem', '🍰', '#3B82F6', [
      '菜单|càidān|Thực đơn|📋', '饮料|yǐnliào|Đồ uống|🥤', '酒|jiǔ|Rượu|🍶', '啤酒|píjiǔ|Bia|🍺',
      '蛋糕|dàngāo|Bánh kem|🍰', '糖|táng|Đường / Kẹo|🍬', '西瓜|xīguā|Dưa hấu|🍉', '方便面|fāngbiànmiàn|Mì ăn liền|🍜',
      '碗|wǎn|Cái bát / Chén|🥣', '盘子|pánzi|Cái đĩa|🍽️', '勺子|sháozi|Cái thìa / Muỗng|🥄', '瓶子|píngzi|Cái chai / Lọ|🍾',
      '甜|tián|Ngọt|🍯', '饱|bǎo|No|😋', '尝|cháng|Nếm thử|👅', '新鲜|xīnxiān|Tươi|🥬',
      '米|mǐ|Gạo / Mét|🌾', '斤|jīn|Cân Trung Quốc (0,5 kg)|⚖️', '公斤|gōngjīn|Kilôgam|🏋️'
    ], [
      '请给我菜单。|Qǐng gěi wǒ càidān.|Làm ơn cho tôi xem thực đơn.|请 给 我 菜单',
      '我吃饱了。|Wǒ chī bǎo le.|Tôi ăn no rồi.|我 吃 饱 了',
      '这个西瓜很甜。|Zhège xīguā hěn tián.|Quả dưa hấu này rất ngọt.|这个 西瓜 很 甜',
      '你想喝什么饮料？|Nǐ xiǎng hē shénme yǐnliào?|Bạn muốn uống gì?|你 想 喝 什么 饮料'
    ]),
    unit('h3_8', 'HSK 3: Nhà cửa & khu phố', 'Khu dân cư, cầu thang, phố xá', '🏘️', '#1FA99A', [
      '房子|fángzi|Ngôi nhà|🏠', '屋子|wūzi|Căn phòng / Gian nhà|🛖', '室|shì|Phòng (室内, 教室)|🚪', '小区|xiǎoqū|Khu dân cư|🏘️',
      '楼梯|lóutī|Cầu thang|🪜', '层|céng|Tầng / Lớp|🏢', '卫生间|wèishēngjiān|Nhà vệ sinh / Nhà tắm|🚽', '宾馆|bīnguǎn|Khách sạn / Nhà khách|🏨',
      '街|jiē|Phố|🏙️', '马路|mǎlù|Đường cái|🛣️', '路口|lùkǒu|Ngã rẽ / Giao lộ|🚦', '路边|lùbiān|Ven đường|🌳',
      '城市|chéngshì|Thành phố|🌆', '市|shì|Thành phố / Chợ|🏛️', '地方|dìfang|Nơi / Chỗ|📍', '地点|dìdiǎn|Địa điểm|📌',
      '附近|fùjìn|Gần đây / Lân cận|📡', '外地|wàidì|Nơi khác / Tỉnh ngoài|🗾', '到处|dàochù|Khắp nơi|🌐', '国家|guójiā|Quốc gia / Đất nước|🏳️'
    ], [
      '附近有超市吗？|Fùjìn yǒu chāoshì ma?|Gần đây có siêu thị không?|附近 有 超市 吗',
      '这个地方很安静。|Zhège dìfang hěn ānjìng.|Chỗ này rất yên tĩnh.|这个 地方 很 安静',
      '我住在三层。|Wǒ zhù zài sān céng.|Tôi ở tầng ba.|我 住 在 三 层',
      '你喜欢这个城市吗？|Nǐ xǐhuan zhège chéngshì ma?|Bạn có thích thành phố này không?|你 喜欢 这个 城市 吗'
    ]),
    unit('h3_9', 'HSK 3: Giao thông & chuyến đi', 'Tàu cao tốc, hành lý, cất cánh', '🚄', '#0EA5E9', [
      '汽车|qìchē|Ô tô|🚘', '自行车|zìxíngchē|Xe đạp|🚲', '高铁|gāotiě|Tàu cao tốc|🚄', '船|chuán|Thuyền / Tàu thủy|🚢',
      '辆|liàng|Chiếc (lượng từ xe cộ)|🚙', '司机|sījī|Tài xế|🧑‍✈️', '行李|xíngli|Hành lý|🧳', '地图|dìtú|Bản đồ|🗺️',
      '出发|chūfā|Xuất phát|🚦', '起飞|qǐfēi|Cất cánh|🛫', '离开|líkāi|Rời khỏi|👋', '经过|jīngguò|Đi qua / Trải qua|🚶',
      '游客|yóukè|Khách du lịch|📸', '拍照|pāizhào|Chụp ảnh|🤳', '照|zhào|Chụp / Chiếu / Soi|🔦', '照相|zhàoxiàng|Chụp hình|📷',
      '带|dài|Mang theo / Dẫn|🎒', '丢|diū|Mất / Vứt|🗑️'
    ], [
      '我们坐高铁去吧。|Wǒmen zuò gāotiě qù ba.|Chúng ta đi tàu cao tốc đi.|我们 坐 高铁 去 吧',
      '飞机几点起飞？|Fēijī jǐ diǎn qǐfēi?|Mấy giờ máy bay cất cánh?|飞机 几 点 起飞',
      '我的行李丢了。|Wǒ de xíngli diū le.|Hành lý của tôi bị mất rồi.|我 的 行李 丢 了',
      '请帮我们拍照。|Qǐng bāng wǒmen pāizhào.|Làm ơn chụp ảnh giúp chúng tôi.|请 帮 我们 拍照'
    ]),
    unit('h3_10', 'HSK 3: Trường học', 'Cấp hai, lớp, hiệu trưởng, bài tập', '🏫', '#8B5CF6', [
      '初中|chūzhōng|Cấp hai / Trung học cơ sở|🏫', '年级|niánjí|Khối lớp|🔢', '班级|bānjí|Lớp học (đơn vị lớp)|👥', '校园|xiàoyuán|Khuôn viên trường|🏞️',
      '校长|xiàozhǎng|Hiệu trưởng|👨‍💼', '学期|xuéqī|Học kỳ|📅', '放学|fàngxué|Tan trường|🔔', '课本|kèběn|Sách giáo khoa|📘',
      '课文|kèwén|Bài khóa|📄', '黑板|hēibǎn|Bảng đen|⬛', '铅笔|qiānbǐ|Bút chì|✏️', '字典|zìdiǎn|Tự điển|📕',
      '笔记|bǐjì|Ghi chép|📒', '作业|zuòyè|Bài tập về nhà|📝', '数学|shùxué|Môn toán|➗', '历史|lìshǐ|Lịch sử|🏺',
      '体育|tǐyù|Thể dục / Thể thao|🤸', '成绩|chéngjì|Thành tích / Điểm số|💯', '图书馆|túshūguǎn|Thư viện|📚'
    ], [
      '你的作业做完了吗？|Nǐ de zuòyè zuò wán le ma?|Bạn làm xong bài tập chưa?|你 的 作业 做 完 了 吗',
      '他的数学成绩很好。|Tā de shùxué chéngjì hěn hǎo.|Điểm toán của anh ấy rất tốt.|他 的 数学 成绩 很 好',
      '我在图书馆看书。|Wǒ zài túshūguǎn kàn shū.|Tôi đọc sách ở thư viện.|我 在 图书馆 看 书',
      '孩子几点放学？|Háizi jǐ diǎn fàngxué?|Mấy giờ con tan trường?|孩子 几 点 放学'
    ]),
    unit('h3_11', 'HSK 3: Ngôn ngữ & học hỏi', 'Câu, đoạn, trả lời, luyện', '💬', '#F59E0B', [
      '语言|yǔyán|Ngôn ngữ|🗣️', '外语|wàiyǔ|Ngoại ngữ|🌐', '句|jù|Câu (lượng từ)|💬', '句子|jùzi|Câu văn|✍️',
      '段|duàn|Đoạn|📃', '页|yè|Trang|📄', '遍|biàn|Lượt / Lần (từ đầu đến cuối)|🔁', '回答|huídá|Trả lời|🙋',
      '对话|duìhuà|Hội thoại|👥', '讲|jiǎng|Nói / Giảng|🧑‍🏫', '练|liàn|Luyện|💪', '懂得|dǒngde|Hiểu được|💡',
      '水平|shuǐpíng|Trình độ|📊', '提高|tígāo|Nâng cao|📈', '努力|nǔlì|Nỗ lực / Chăm chỉ|🔥', '认真|rènzhēn|Nghiêm túc / Chăm chú|🧐',
      '聪明|cōngming|Thông minh|🧠', '难|nán|Khó|🧩', '难题|nántí|Vấn đề khó|🤯', '容易|róngyì|Dễ|🍃',
      '简单|jiǎndān|Đơn giản|👌', '留学|liúxué|Du học|🎓', '留学生|liúxuéshēng|Du học sinh|🧑‍🎓'
    ], [
      '请再说一遍。|Qǐng zài shuō yí biàn.|Làm ơn nói lại một lần nữa.|请 再 说 一 遍',
      '中文不难。|Zhōngwén bù nán.|Tiếng Trung không khó.|中文 不 难',
      '我想提高中文水平。|Wǒ xiǎng tígāo Zhōngwén shuǐpíng.|Tôi muốn nâng cao trình độ tiếng Trung.|我 想 提高 中文 水平',
      '他学习很努力。|Tā xuéxí hěn nǔlì.|Anh ấy học rất chăm chỉ.|他 学习 很 努力'
    ]),
    unit('h3_12', 'HSK 3: Thể thao & văn hóa', 'Trận đấu, cầu lông, âm nhạc', '🏸', '#10B981', [
      '比赛|bǐsài|Trận đấu / Cuộc thi|🏆', '得分|défēn|Ghi điểm|🎯', '网球|wǎngqiú|Quần vợt|🎾', '羽毛球|yǔmáoqiú|Cầu lông|🏸',
      '球场|qiúchǎng|Sân bóng|🏟️', '体育馆|tǐyùguǎn|Nhà thi đấu|🏛️', '运动会|yùndònghuì|Hội thao|🏅', '运动员|yùndòngyuán|Vận động viên|⛹️',
      '锻炼|duànliàn|Rèn luyện / Tập thể dục|🏋️', '音乐|yīnyuè|Âm nhạc|🎵', '表演|biǎoyǎn|Biểu diễn|🎭', '节目|jiémù|Tiết mục / Chương trình|📺',
      '晚会|wǎnhuì|Dạ hội / Đêm văn nghệ|🎆', '画家|huàjiā|Họa sĩ|👨‍🎨', '故事|gùshi|Câu chuyện|📖', '游戏|yóuxì|Trò chơi|🎮',
      '文化|wénhuà|Văn hóa|🏮', '新闻|xīnwén|Tin tức|🗞️', '报纸|bàozhǐ|Báo giấy|📰'
    ], [
      '我喜欢听音乐。|Wǒ xǐhuan tīng yīnyuè.|Tôi thích nghe nhạc.|我 喜欢 听 音乐',
      '你看足球比赛吗？|Nǐ kàn zúqiú bǐsài ma?|Bạn có xem trận bóng đá không?|你 看 足球 比赛 吗',
      '爷爷每天看新闻。|Yéye měi tiān kàn xīnwén.|Ngày nào ông cũng xem tin tức.|爷爷 每 天 看 新闻',
      '我们打羽毛球吧。|Wǒmen dǎ yǔmáoqiú ba.|Chúng ta đánh cầu lông đi.|我们 打 羽毛球 吧'
    ]),
    unit('h3_13', 'HSK 3: Thời gian', 'Trước, sau, vừa nãy, gần đây', '🕰️', '#EC4899', [
      '以前|yǐqián|Trước đây|⏮️', '以后|yǐhòu|Sau này|⏭️', '后来|hòulái|Về sau / Sau đó|➡️', '最近|zuìjìn|Gần đây (thời gian)|📆',
      '最后|zuìhòu|Cuối cùng|🔚', '刚|gāng|Vừa mới|🆕', '刚才|gāngcái|Lúc nãy|⏪', '刚刚|gānggāng|Mới vừa xong|⏱️',
      '前天|qiántiān|Hôm kia|◀️', '后天|hòutiān|Ngày kia|▶️', '前年|qiánnián|Năm kia|⏮️', '后年|hòunián|Năm sau nữa|⏭️',
      '半天|bàntiān|Nửa ngày|🌗', '平时|píngshí|Ngày thường / Lúc bình thường|📅', '工作日|gōngzuòrì|Ngày làm việc|💼', '刻|kè|Khắc (15 phút)|🕒',
      '久|jiǔ|Lâu|⌛', '好久|hǎojiǔ|Rất lâu|🐢', '不久|bùjiǔ|Không lâu|⏳', '直到|zhídào|Cho đến khi|🔜'
    ], [
      '好久不见！|Hǎojiǔ bú jiàn!|Lâu rồi không gặp!|好久 不 见',
      '我最近很忙。|Wǒ zuìjìn hěn máng.|Dạo này tôi rất bận.|我 最近 很 忙',
      '他刚走。|Tā gāng zǒu.|Anh ấy vừa đi.|他 刚 走',
      '以后我想开一个饭馆。|Yǐhòu wǒ xiǎng kāi yí gè fànguǎn.|Sau này tôi muốn mở một quán ăn.|以后 我 想 开 一 个 饭馆'
    ]),
    unit('h3_14', 'HSK 3: Lễ tết & hẹn gặp', 'Ngày lễ, năm mới, làm khách', '🎊', '#14B8A6', [
      '节|jié|Ngày lễ / Tiết|🎏', '节日|jiérì|Ngày lễ hội|🎊', '过节|guòjié|Ăn lễ / Đón lễ|🥳', '新年|xīnnián|Năm mới|🎆',
      '假期|jiàqī|Kỳ nghỉ|🏖️', '休假|xiūjià|Nghỉ phép|🌴', '欢迎|huānyíng|Chào mừng / Hoan nghênh|🤗', '见面|jiànmiàn|Gặp mặt|🤝',
      '做客|zuòkè|Làm khách|🍵', '聊|liáo|Tán gẫu|💬', '聊天儿|liáotiānr|Trò chuyện|🗨️', '遇到|yùdào|Gặp phải|😯',
      '遇见|yùjiàn|Tình cờ gặp|👀', '信|xìn|Thư / Tin|✉️', '封|fēng|Bức (lượng từ thư)|💌', '邮箱|yóuxiāng|Hòm thư / Email|📮',
      '接|jiē|Đón / Nghe (điện thoại)|📞', '借|jiè|Mượn / Cho mượn|🤲', '换|huàn|Đổi / Thay|🔄', '收|shōu|Thu / Nhận|📥',
      '收到|shōudào|Nhận được|📬'
    ], [
      '欢迎你来我家做客。|Huānyíng nǐ lái wǒ jiā zuòkè.|Chào mừng bạn đến nhà tôi chơi.|欢迎 你 来 我 家 做客',
      '我们几点见面？|Wǒmen jǐ diǎn jiànmiàn?|Mấy giờ chúng ta gặp nhau?|我们 几 点 见面',
      '我可以借你的笔吗？|Wǒ kěyǐ jiè nǐ de bǐ ma?|Tôi mượn bút của bạn được không?|我 可以 借 你 的 笔 吗',
      '我收到你的邮件了。|Wǒ shōudào nǐ de yóujiàn le.|Tôi nhận được email của bạn rồi.|我 收到 你 的 邮件 了'
    ]),
    unit('h3_15', 'HSK 3: Công việc', 'Văn phòng, cuộc họp, cơ hội', '💼', '#6366F1', [
      '办公室|bàngōngshì|Văn phòng|🏢', '会议|huìyì|Cuộc họp|👥', '参加|cānjiā|Tham gia|🙋', '服务|fúwù|Phục vụ|🛎️',
      '要求|yāoqiú|Yêu cầu|📋', '机会|jīhuì|Cơ hội|🚪', '名单|míngdān|Danh sách tên|📃', '员|yuán|Nhân viên / Thành viên (hậu tố)|🪪',
      '办|bàn|Làm / Xử lý|🛠️', '办法|bànfǎ|Cách / Biện pháp|💡', '方法|fāngfǎ|Phương pháp|🧪', '解决|jiějué|Giải quyết|✅',
      '结束|jiéshù|Kết thúc|🏁', '发展|fāzhǎn|Phát triển|🌱', '发现|fāxiàn|Phát hiện|🔍', '发生|fāshēng|Xảy ra|💥',
      '信用卡|xìnyòngkǎ|Thẻ tín dụng|💳', '网站|wǎngzhàn|Trang web|🌐', '关注|guānzhù|Theo dõi / Quan tâm chú ý|🔔', '帮助|bāngzhù|Sự giúp đỡ / Giúp đỡ|🤝',
      '怎么办|zěnmebàn|Làm thế nào bây giờ|😰'
    ], [
      '经理在办公室开会。|Jīnglǐ zài bàngōngshì kāihuì.|Giám đốc đang họp trong văn phòng.|经理 在 办公室 开会',
      '这个问题怎么解决？|Zhège wèntí zěnme jiějué?|Vấn đề này giải quyết thế nào?|这个 问题 怎么 解决',
      '谢谢你的帮助。|Xièxie nǐ de bāngzhù.|Cảm ơn sự giúp đỡ của bạn.|谢谢 你 的 帮助',
      '会议已经结束了。|Huìyì yǐjīng jiéshù le.|Cuộc họp đã kết thúc rồi.|会议 已经 结束 了'
    ]),
    unit('h3_16', 'HSK 3: Suy nghĩ & quyết định', 'Cho rằng, tin, chọn, hiểu rõ', '🤔', '#F97316', [
      '认为|rènwéi|Cho rằng|🧐', '以为|yǐwéi|Cứ tưởng|😅', '相信|xiāngxìn|Tin tưởng|🤞', '决定|juédìng|Quyết định|⚖️',
      '打算|dǎsuàn|Dự định|📝', '选|xuǎn|Chọn|👆', '选择|xuǎnzé|Lựa chọn|🔀', '同意|tóngyì|Đồng ý|👍',
      '愿意|yuànyì|Sẵn lòng|🙂', '了解|liǎojiě|Hiểu rõ / Tìm hiểu|📖', '认得|rènde|Nhận ra|👤', '记|jì|Ghi / Nhớ|🖊️',
      '忘记|wàngjì|Quên mất|🫥', '清楚|qīngchu|Rõ ràng|🔎', '看来|kànlai|Xem ra|👀', '听说|tīngshuō|Nghe nói|👂',
      '试|shì|Thử|🧪', '查|chá|Tra / Kiểm tra|🔍', '影响|yǐngxiǎng|Ảnh hưởng|🌊'
    ], [
      '你打算什么时候回国？|Nǐ dǎsuàn shénme shíhou huíguó?|Bạn định khi nào về nước?|你 打算 什么 时候 回国',
      '我同意你的想法。|Wǒ tóngyì nǐ de xiǎngfǎ.|Tôi đồng ý với ý kiến của bạn.|我 同意 你 的 想法',
      '听说他要结婚了。|Tīngshuō tā yào jiéhūn le.|Nghe nói anh ấy sắp kết hôn.|听说 他 要 结婚 了',
      '对不起，我忘记了。|Duìbuqǐ, wǒ wàngjì le.|Xin lỗi, tôi quên mất rồi.|对不起 我 忘记 了'
    ]),
    unit('h3_17', 'HSK 3: Cảm xúc & tính cách', 'Lo lắng, yên tâm, nhiệt tình', '😊', '#EF4444', [
      '担心|dānxīn|Lo lắng|😟', '放心|fàngxīn|Yên tâm|😌', '着急|zháojí|Sốt ruột|😫', '急|jí|Gấp / Vội|🏃',
      '怕|pà|Sợ|😨', '满意|mǎnyì|Hài lòng|😊', '热情|rèqíng|Nhiệt tình|🔥', '关心|guānxīn|Quan tâm|💗',
      '感到|gǎndào|Cảm thấy|💭', '感兴趣|gǎnxìngqù|Có hứng thú|🤩', '兴趣|xìngqù|Sở thích / Hứng thú|🎯', '喜爱|xǐ\'ài|Yêu thích|💖',
      '奇怪|qíguài|Kỳ lạ|👽', '安静|ānjìng|Yên tĩnh|🤫', '心里|xīnli|Trong lòng|💓', '生活|shēnghuó|Cuộc sống|🏡',
      '声|shēng|Tiếng (lượng từ âm thanh)|🔈', '声音|shēngyīn|Âm thanh / Giọng nói|🔊', '突然|tūrán|Đột nhiên|💥'
    ], [
      '别担心，没问题。|Bié dānxīn, méi wèntí.|Đừng lo, không vấn đề gì.|别 担心 没 问题',
      '老板对我的工作很满意。|Lǎobǎn duì wǒ de gōngzuò hěn mǎnyì.|Sếp rất hài lòng với công việc của tôi.|老板 对 我 的 工作 很 满意',
      '请放心。|Qǐng fàngxīn.|Xin yên tâm.|请 放心',
      '这里的人很热情。|Zhèlǐ de rén hěn rèqíng.|Người ở đây rất nhiệt tình.|这里 的 人 很 热情'
    ]),
    unit('h3_18', 'HSK 3: Hành động & trạng thái', 'Đóng, tách, nhận, cộng', '⚙️', '#3B82F6', [
      '关|guān|Đóng / Tắt|🔒', '分开|fēnkāi|Tách ra|✂️', '扫|sǎo|Quét|🧹', '加|jiā|Thêm / Cộng|➕',
      '起|qǐ|Dậy / Lên / Bắt đầu|⬆️', '干|gàn|Làm (việc)|🛠️', '卡|kǎ|Thẻ|💳', '受|shòu|Chịu / Nhận|🫴',
      '受到|shòudào|Nhận được / Bị (tác động)|🎯', '得到|dédào|Đạt được / Có được|🏅', '出生|chūshēng|Sinh ra|👶', '来自|láizì|Đến từ|🌏',
      '不见|bújiàn|Không gặp / Biến mất|🫥', '像|xiàng|Giống như|🪞', '好像|hǎoxiàng|Hình như|🤔', '有关|yǒuguān|Có liên quan|🔗',
      '关系|guānxi|Quan hệ|🤝', '面前|miànqián|Trước mặt|👁️', '身边|shēnbiān|Bên cạnh mình|🧑‍🤝‍🧑', '电|diàn|Điện|⚡'
    ], [
      '请关门。|Qǐng guān mén.|Làm ơn đóng cửa.|请 关 门',
      '我来自越南。|Wǒ láizì Yuènán.|Tôi đến từ Việt Nam.|我 来自 越南',
      '你在干什么？|Nǐ zài gàn shénme?|Bạn đang làm gì đấy?|你 在 干 什么',
      '他好像不高兴。|Tā hǎoxiàng bù gāoxìng.|Hình như anh ấy không vui.|他 好像 不 高兴'
    ]),
    unit('h3_19', 'HSK 3: Tính chất & so sánh', 'Quan trọng, tiện lợi, khác nhau', '📊', '#1FA99A', [
      '重要|zhòngyào|Quan trọng|❗', '主要|zhǔyào|Chủ yếu|📌', '方便|fāngbiàn|Tiện lợi|👍', '有名|yǒumíng|Nổi tiếng|🌟',
      '有用|yǒuyòng|Có ích|🧰', '常见|chángjiàn|Thường gặp|👀', '常用|chángyòng|Thường dùng|🔧', '一般|yìbān|Bình thường / Nói chung|😐',
      '特别|tèbié|Đặc biệt|✨', '一样|yíyàng|Giống nhau|🟰', '不同|bùtóng|Khác nhau|🔀', '差不多|chàbuduō|Gần như / Xấp xỉ|≈',
      '差|chà|Kém / Thiếu|📉', '大小|dàxiǎo|Kích cỡ / To nhỏ|📐', '黄色|huángsè|Màu vàng|🟡', '蓝|lán|Xanh dương|🔵',
      '其他|qítā|Những cái khác|📦', '别的|biéde|Cái khác|🔁', '好多|hǎoduō|Rất nhiều|📚', '比如|bǐrú|Ví dụ như|💬'
    ], [
      '安全最重要。|Ānquán zuì zhòngyào.|An toàn là quan trọng nhất.|安全 最 重要',
      '坐地铁很方便。|Zuò dìtiě hěn fāngbiàn.|Đi tàu điện ngầm rất tiện.|坐 地铁 很 方便',
      '我们的想法一样。|Wǒmen de xiǎngfǎ yíyàng.|Suy nghĩ của chúng tôi giống nhau.|我们 的 想法 一样',
      '你还要别的吗？|Nǐ hái yào biéde ma?|Bạn còn cần gì khác không?|你 还 要 别的 吗'
    ]),
    unit('h3_20', 'HSK 3: Phó từ hay gặp', 'Càng, lại, luôn, nhất định', '📈', '#0EA5E9', [
      '更|gèng|Càng / Hơn nữa|📈', '越|yuè|Càng… càng…|📶', '挺|tǐng|Khá là|👌', '极|jí|Cực kỳ|🔝',
      '又|yòu|Lại (đã lặp lại)|🔁', '才|cái|Mới / Chỉ mới|⏰', '总|zǒng|Luôn / Tổng|♾️', '总是|zǒngshì|Luôn luôn|🔄',
      '常|cháng|Thường|📆', '常常|chángcháng|Thường hay|🗓️', '一直|yìzhí|Suốt / Thẳng một mạch|➡️', '马上|mǎshàng|Ngay lập tức|⚡',
      '终于|zhōngyú|Cuối cùng cũng|🎉', '几乎|jīhū|Hầu như|🔸', '大概|dàgài|Khoảng / Đại khái|🌫️', '当然|dāngrán|Đương nhiên|💁',
      '其实|qíshí|Thật ra|🤓', '一定|yídìng|Nhất định / Chắc chắn|💯', '最好|zuìhǎo|Tốt nhất là|🥇', '比较|bǐjiào|Tương đối / So sánh|⚖️',
      '一块儿|yíkuàir|Cùng nhau|👫', '一边|yìbiān|Vừa… vừa… / Một bên|🔂'
    ], [
      '我马上到。|Wǒ mǎshàng dào.|Tôi đến ngay.|我 马上 到',
      '他总是迟到。|Tā zǒngshì chídào.|Anh ấy luôn đi muộn.|他 总是 迟到',
      '我们一定会做好。|Wǒmen yídìng huì zuò hǎo.|Chúng tôi nhất định sẽ làm tốt.|我们 一定 会 做 好',
      '我一直在这里工作。|Wǒ yìzhí zài zhèlǐ gōngzuò.|Tôi vẫn luôn làm việc ở đây.|我 一直 在 这里 工作'
    ]),
    unit('h3_21', 'HSK 3: Câu ghép & giới từ', 'Nếu, hoặc, ngoài ra, vì', '🧩', '#8B5CF6', [
      '如果|rúguǒ|Nếu|🔀', '的话|dehuà|Nếu như (đứng cuối vế)|💭', '或|huò|Hoặc (viết gọn)|🔘', '或者|huòzhě|Hoặc là|🔄',
      '而且|érqiě|Hơn nữa|➕', '不但|búdàn|Không những|⏫', '可|kě|Có thể / Nhưng|🆗', '可是|kěshì|Thế nhưng|↩️',
      '只要|zhǐyào|Chỉ cần|☝️', '只有|zhǐyǒu|Chỉ có|1️⃣', '只能|zhǐnéng|Chỉ có thể|🚧', '只是|zhǐshì|Chỉ là|🤷',
      '除了|chúle|Ngoài… ra|➖', '关于|guānyú|Về (chủ đề)|📚', '根据|gēnjù|Căn cứ theo|📑', '为|wèi|Vì / Cho|🎁',
      '为了|wèile|Để / Vì (mục đích)|🎯', '向|xiàng|Hướng về|🧭', '把|bǎ|(giới từ đưa tân ngữ lên trước)|🔧', '被|bèi|Bị / Được|🎯'
    ], [
      '如果下雨，我就不去。|Rúguǒ xiàyǔ, wǒ jiù bú qù.|Nếu trời mưa thì tôi không đi.|如果 下雨 我 就 不 去',
      '请把门关上。|Qǐng bǎ mén guān shàng.|Làm ơn đóng cửa lại.|请 把 门 关 上',
      '我的手机被他拿走了。|Wǒ de shǒujī bèi tā ná zǒu le.|Điện thoại của tôi bị anh ấy cầm đi rồi.|我 的 手机 被 他 拿 走 了',
      '他不但会说中文，而且会写。|Tā búdàn huì shuō Zhōngwén, érqiě huì xiě.|Anh ấy không những biết nói tiếng Trung mà còn biết viết.|他 不但 会 说 中文 而且 会 写'
    ]),
    unit('h3_22', 'HSK 3: Cần, nên & lượng từ', 'Phải, không cần, tờ, loại', '📏', '#F59E0B', [
      '必须|bìxū|Bắt buộc phải|❗', '应该|yīnggāi|Nên|👉', '该|gāi|Đến lúc / Nên|⏰', '不用|búyòng|Không cần|🙅',
      '不行|bùxíng|Không được|🚫', '行|xíng|Được / Ổn|✅', '张|zhāng|Tờ, tấm (lượng từ)|📄', '种|zhǒng|Loại|🗂️',
      '角|jiǎo|Hào (0,1 tệ) / Góc|📐', '毛|máo|Hào (khẩu ngữ) / Lông|🪙', '纸|zhǐ|Giấy|📃', '子|zi|(hậu tố danh từ)|🔤',
      '中|zhōng|Giữa / Trong|🎯', '中间|zhōngjiān|Ở giữa|⏺️', '以上|yǐshàng|Trở lên / Bên trên|⬆️', '以下|yǐxià|Trở xuống / Bên dưới|⬇️',
      '以外|yǐwài|Ngoài ra / Bên ngoài|↗️', '怎样|zěnyàng|Như thế nào (văn viết)|❔'
    ], [
      '你应该休息一下。|Nǐ yīnggāi xiūxi yíxià.|Bạn nên nghỉ một chút.|你 应该 休息 一下',
      '不用谢！|Búyòng xiè!|Không cần cảm ơn!|不用 谢',
      '我们必须戴安全帽。|Wǒmen bìxū dài ānquánmào.|Chúng ta bắt buộc phải đội mũ bảo hộ.|我们 必须 戴 安全帽',
      '你喜欢哪种？|Nǐ xǐhuan nǎ zhǒng?|Bạn thích loại nào?|你 喜欢 哪 种'
    ])
  ]);
})();
