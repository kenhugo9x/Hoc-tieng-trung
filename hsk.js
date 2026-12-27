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
  Object.assign(EXTRA_PY, { '我家': 'wǒ jiā', '杯': 'bēi', '一下': 'yíxià', '吃饭': 'chīfàn', '回国': 'huíguó', '谢': 'xiè', '那个': 'nàge', '进门': 'jìnmén', '看到': 'kàndào', '上车': 'shàngchē', '河内': 'Hénèi', '车间': 'chējiān', '北京': 'Běijīng', '洗手': 'xǐshǒu', '按钮': 'ànniǔ' });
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
  /* HSK 4: 904 từ, 172 câu */
  add('n28', [
    unit('h4_1', 'HSK 4: Gia đình & tình thân', 'Bố mẹ, con cháu, họ hàng', '👨‍👩‍👧', '#EC4899', [
      '爱情|àiqíng|Tình yêu|💞', '爱心|àixīn|Lòng yêu thương|💝', '父母|fùmǔ|Bố mẹ|👫', '父亲|fùqīn|Cha|👨',
      '母亲|mǔqīn|Mẹ (trang trọng)|👩', '父子|fùzǐ|Cha và con trai|👨‍👦', '父女|fùnǚ|Cha và con gái|👨‍👧', '母子|mǔzǐ|Mẹ và con trai|👩‍👦',
      '母女|mǔnǚ|Mẹ và con gái|👩‍👧', '兄弟|xiōngdì|Anh em trai|👬', '孙子|sūnzi|Cháu trai (của ông bà)|👦', '孙女|sūnnǚ|Cháu gái (của ông bà)|👧',
      '亲戚|qīnqi|Họ hàng|🧑‍🤝‍🧑', '家庭|jiātíng|Gia đình (tổ ấm)|🏡', '家乡|jiāxiāng|Quê hương|🌾', '老家|lǎojiā|Quê nhà|🛖',
      '家长|jiāzhǎng|Phụ huynh|🧑‍🏫', '幸福|xìngfú|Hạnh phúc|🥰', '陪|péi|Ở bên / Đi cùng (ai đó)|🫂', '抱|bào|Ôm / Bế|🤗'
    ], [
      '我的父母都在老家。|Wǒ de fùmǔ dōu zài lǎojiā.|Bố mẹ tôi đều ở quê.|我 的 父母 都 在 老家',
      '周末我陪孩子去公园。|Zhōumò wǒ péi háizi qù gōngyuán.|Cuối tuần tôi đưa con đi công viên.|周末 我 陪 孩子 去 公园',
      '他们一家很幸福。|Tāmen yì jiā hěn xìngfú.|Gia đình họ rất hạnh phúc.|他们 一 家 很 幸福',
      '我的家乡很美丽。|Wǒ de jiāxiāng hěn měilì.|Quê hương tôi rất đẹp.|我 的 家乡 很 美丽'
    ]),
    unit('h4_2', 'HSK 4: Tuổi tác & con người', 'Trẻ em, thanh niên, đời người', '🧑', '#14B8A6', [
      '儿童|értóng|Nhi đồng / Trẻ em|🧒', '少年|shàonián|Thiếu niên|👦', '青年|qīngnián|Thanh niên|🧑', '中年|zhōngnián|Trung niên|👨‍💼',
      '老年|lǎonián|Tuổi già|👴', '童年|tóngnián|Tuổi thơ|🪁', '年龄|niánlíng|Tuổi tác|🎂', '姑娘|gūniang|Cô gái|👧',
      '小伙子|xiǎohuǒzi|Chàng trai|👱‍♂️', '帅|shuài|Đẹp trai|😎', '男士|nánshì|Quý ông / Nam giới|🚹', '男性|nánxìng|Nam (giới tính)|♂️',
      '女性|nǚxìng|Nữ (giới tính)|♀️', '性别|xìngbié|Giới tính|🚻', '性|xìng|Tính (tính chất, giới tính)|🏷️', '人生|rénshēng|Đời người|🛤️',
      '一生|yìshēng|Cả đời|♾️', '生命|shēngmìng|Sinh mệnh / Sự sống|🌱', '友情|yǒuqíng|Tình bạn|🤝', '友谊|yǒuyì|Tình hữu nghị|🕊️',
      '俩|liǎ|Hai người / Hai cái|👥'
    ], [
      '那个小伙子很帅。|Nàge xiǎohuǒzi hěn shuài.|Chàng trai kia rất đẹp trai.|那个 小伙子 很 帅',
      '我们俩是好朋友。|Wǒmen liǎ shì hǎo péngyou.|Hai chúng tôi là bạn thân.|我们 俩 是 好 朋友',
      '请写你的姓名和年龄。|Qǐng xiě nǐ de xìngmíng hé niánlíng.|Hãy viết họ tên và tuổi của bạn.|请 写 你 的 姓名 和 年龄',
      '我的童年很快乐。|Wǒ de tóngnián hěn kuàilè.|Tuổi thơ của tôi rất vui.|我 的 童年 很 快乐'
    ]),
    unit('h4_3', 'HSK 4: Cơ thể & sức khỏe', 'Mũi, da, mồ hôi, đau, buồn ngủ', '🩺', '#6366F1', [
      '鼻子|bízi|Mũi|👃', '胳膊|gēbo|Cánh tay|💪', '皮肤|pífū|Da|🧴', '血|xuè|Máu|🩸',
      '汗|hàn|Mồ hôi|💦', '咳|ké|Ho|😷', '气|qì|Hơi / Khí / Tức giận|💨', '体温|tǐwēn|Nhiệt độ cơ thể|🌡️',
      '体重|tǐzhòng|Cân nặng|⚖️', '全身|quánshēn|Toàn thân|🧍', '力气|lìqi|Sức lực|🏋️', '眼镜|yǎnjìng|Kính mắt|👓',
      '痛|tòng|Đau|🤕', '难受|nánshòu|Khó chịu|🤢', '困|kùn|Buồn ngủ|🥱', '躺|tǎng|Nằm|🛌',
      '醒|xǐng|Tỉnh dậy|👀', '大夫|dàifu|Bác sĩ (khẩu ngữ)|👨‍⚕️', '护士|hùshi|Y tá|👩‍⚕️', '牙膏|yágāo|Kem đánh răng|🪥'
    ], [
      '我全身都难受。|Wǒ quánshēn dōu nánshòu.|Tôi khó chịu khắp người.|我 全身 都 难受',
      '大夫说你要多休息。|Dàifu shuō nǐ yào duō xiūxi.|Bác sĩ nói bạn cần nghỉ ngơi nhiều.|大夫 说 你 要 多 休息',
      '我太困了，想睡觉。|Wǒ tài kùn le, xiǎng shuìjiào.|Tôi buồn ngủ quá, muốn đi ngủ.|我 太 困 了 想 睡觉',
      '护士，我的胳膊很痛。|Hùshi, wǒ de gēbo hěn tòng.|Y tá ơi, cánh tay tôi rất đau.|护士 我 的 胳膊 很 痛'
    ]),
    unit('h4_4', 'HSK 4: Tính cách', 'Thật thà, chăm lười, ưu nhược điểm', '🎭', '#F97316', [
      '性格|xìnggé|Tính cách|🎭', '脾气|píqi|Tính khí|😤', '态度|tàidu|Thái độ|🙂', '优点|yōudiǎn|Ưu điểm|➕',
      '缺点|quēdiǎn|Khuyết điểm|➖', '优秀|yōuxiù|Xuất sắc|🏅', '诚实|chéngshí|Thành thật|🤞', '细心|xìxīn|Cẩn thận / Tỉ mỉ|🔍',
      '粗心|cūxīn|Cẩu thả|🫠', '耐心|nàixīn|Kiên nhẫn|⏳', '积极|jījí|Tích cực|🙋', '活泼|huópo|Hoạt bát|🤸',
      '幽默|yōumò|Hài hước|😄', '勇敢|yǒnggǎn|Dũng cảm|🦸', '骄傲|jiāo\'ào|Kiêu ngạo / Tự hào|🦚', '自信|zìxìn|Tự tin|😎',
      '害羞|hàixiū|Ngại ngùng|☺️', '懒|lǎn|Lười|🦥', '笨|bèn|Ngốc / Vụng|🐌', '礼貌|lǐmào|Lễ phép / Phép lịch sự|🙇',
      '友好|yǒuhǎo|Thân thiện|👋'
    ], [
      '她的性格很活泼。|Tā de xìnggé hěn huópo.|Tính cách cô ấy rất hoạt bát.|她 的 性格 很 活泼',
      '他工作很细心。|Tā gōngzuò hěn xìxīn.|Anh ấy làm việc rất cẩn thận.|他 工作 很 细心',
      '每个人都有优点和缺点。|Měi gè rén dōu yǒu yōudiǎn hé quēdiǎn.|Ai cũng có ưu điểm và khuyết điểm.|每 个 人 都 有 优点 和 缺点',
      '老师对学生很有耐心。|Lǎoshī duì xuésheng hěn yǒu nàixīn.|Giáo viên rất kiên nhẫn với học sinh.|老师 对 学生 很 有 耐心'
    ]),
    unit('h4_5', 'HSK 4: Cảm xúc', 'Hào hứng, buồn, căng thẳng, chán', '😊', '#EF4444', [
      '心|xīn|Trái tim / Tấm lòng|❤️', '心情|xīnqíng|Tâm trạng|🌈', '内心|nèixīn|Nội tâm|💗', '激动|jīdòng|Xúc động / Kích động|😆',
      '兴奋|xīngfèn|Hưng phấn / Phấn khích|🤩', '感动|gǎndòng|Cảm động|🥹', '伤心|shāngxīn|Đau lòng|💔', '失望|shīwàng|Thất vọng|😞',
      '后悔|hòuhuǐ|Hối hận|😣', '得意|déyì|Đắc ý|😏', '烦|fán|Phiền / Bực mình|😒', '烦恼|fánnǎo|Phiền muộn|😔',
      '无聊|wúliáo|Buồn chán|😑', '紧张|jǐnzhāng|Căng thẳng / Hồi hộp|😬', '压力|yālì|Áp lực|🏋️', '轻松|qīngsōng|Thoải mái / Nhẹ nhõm|😌',
      '愉快|yúkuài|Vui vẻ / Dễ chịu|😀', '讨厌|tǎoyàn|Ghét|🙄', '羡慕|xiànmù|Ngưỡng mộ / Ghen tị|😍', '吃惊|chījīng|Giật mình / Kinh ngạc|😲',
      '受不了|shòubuliǎo|Không chịu nổi|🤯'
    ], [
      '今天我的心情很好。|Jīntiān wǒ de xīnqíng hěn hǎo.|Hôm nay tâm trạng tôi rất tốt.|今天 我 的 心情 很 好',
      '考试的时候我很紧张。|Kǎoshì de shíhou wǒ hěn jǐnzhāng.|Lúc thi tôi rất hồi hộp.|考试 的 时候 我 很 紧张',
      '我的工作压力很大。|Wǒ de gōngzuò yālì hěn dà.|Áp lực công việc của tôi rất lớn.|我 的 工作 压力 很 大',
      '祝你周末愉快！|Zhù nǐ zhōumò yúkuài!|Chúc bạn cuối tuần vui vẻ!|祝 你 周末 愉快'
    ]),
    unit('h4_6', 'HSK 4: Cảm nhận & ước mơ', 'Cảm giác, kỷ niệm, giấc mơ', '💭', '#3B82F6', [
      '感|gǎn|Cảm thấy / Cảm giác (hậu tố)|💫', '感觉|gǎnjué|Cảm giác / Cảm thấy|🖐️', '感情|gǎnqíng|Tình cảm|💓', '感受|gǎnshòu|Cảm nhận|🌸',
      '感人|gǎnrén|Gây xúc động|🎬', '印象|yìnxiàng|Ấn tượng|📸', '回忆|huíyì|Hồi ức / Nhớ lại|🎞️', '难忘|nánwàng|Khó quên|🌟',
      '梦|mèng|Giấc mơ|💤', '做梦|zuòmèng|Nằm mơ|😴', '梦想|mèngxiǎng|Ước mơ|🌠', '理想|lǐxiǎng|Lý tưởng|🎯',
      '信心|xìnxīn|Niềm tin / Lòng tin|💪', '冷静|lěngjìng|Bình tĩnh|🧊', '怀疑|huáiyí|Nghi ngờ|🤨', '误会|wùhuì|Hiểu lầm|😕',
      '原谅|yuánliàng|Tha thứ|🕊️', '抱歉|bàoqiàn|Xin lỗi / Có lỗi|🙏', '尊重|zūnzhòng|Tôn trọng|🎩', '好笑|hǎoxiào|Buồn cười|😂'
    ], [
      '你的梦想是什么？|Nǐ de mèngxiǎng shì shénme?|Ước mơ của bạn là gì?|你 的 梦想 是 什么',
      '很抱歉，我来晚了。|Hěn bàoqiàn, wǒ lái wǎn le.|Rất xin lỗi, tôi đến muộn.|很 抱歉 我 来 晚 了',
      '我对他的印象很好。|Wǒ duì tā de yìnxiàng hěn hǎo.|Tôi có ấn tượng rất tốt về anh ấy.|我 对 他 的 印象 很 好',
      '请冷静一下。|Qǐng lěngjìng yíxià.|Xin hãy bình tĩnh một chút.|请 冷静 一下'
    ]),
    unit('h4_7', 'HSK 4: Đồ ăn thức uống', 'Bánh, trà, sữa chua, cà chua', '🍪', '#1FA99A', [
      '食物|shíwù|Thức ăn|🍱', '食品|shípǐn|Thực phẩm|🥫', '美食|měishí|Món ngon / Ẩm thực|😋', '小吃|xiǎochī|Món ăn vặt đường phố|🍢',
      '零食|língshí|Đồ ăn vặt|🍿', '快餐|kuàicān|Đồ ăn nhanh|🍔', '馒头|mántou|Bánh màn thầu|🥯', '饼干|bǐnggān|Bánh quy|🍪',
      '巧克力|qiǎokèlì|Sô-cô-la|🍫', '月饼|yuèbǐng|Bánh trung thu|🥮', '葡萄|pútao|Quả nho|🍇', '西红柿|xīhóngshì|Cà chua|🍅',
      '果汁|guǒzhī|Nước ép trái cây|🧃', '汽水|qìshuǐ|Nước ngọt có ga|🥤', '酸奶|suānnǎi|Sữa chua|🥛', '茶叶|cháyè|Lá trà / Chè khô|🍃',
      '白酒|báijiǔ|Rượu trắng|🍶', '葡萄酒|pútaojiǔ|Rượu vang|🍷', '汤|tāng|Canh|🍲', '盐|yán|Muối|🧂',
      '油|yóu|Dầu ăn / Dầu|🛢️'
    ], [
      '我想喝一碗汤。|Wǒ xiǎng hē yì wǎn tāng.|Tôi muốn uống một bát canh.|我 想 喝 一 碗 汤',
      '孩子喜欢吃巧克力。|Háizi xǐhuan chī qiǎokèlì.|Trẻ con thích ăn sô-cô-la.|孩子 喜欢 吃 巧克力',
      '请少放盐。|Qǐng shǎo fàng yán.|Làm ơn cho ít muối.|请 少 放 盐',
      '这里的小吃很有名。|Zhèlǐ de xiǎochī hěn yǒumíng.|Món ăn vặt ở đây rất nổi tiếng.|这里 的 小吃 很 有名'
    ]),
    unit('h4_8', 'HSK 4: Hương vị & nhà bếp', 'Chua cay mặn, bữa ăn, đầu bếp', '🌶️', '#0EA5E9', [
      '味道|wèidao|Mùi vị|👅', '酸|suān|Chua|🍋', '苦|kǔ|Đắng / Khổ|☕', '辣|là|Cay|🌶️',
      '咸|xián|Mặn|🧂', '香|xiāng|Thơm|🌼', '鲜|xiān|Tươi ngon|🦐', '熟|shú|Chín / Quen thuộc|🍗',
      '凉|liáng|Mát / Nguội|🧊', '闻|wén|Ngửi|👃', '烤|kǎo|Nướng|🍖', '火|huǒ|Lửa|🔥',
      '刀|dāo|Con dao|🔪', '桶|tǒng|Cái thùng / Xô|🪣', '餐厅|cāntīng|Nhà hàng|🍽️', '厨房|chúfáng|Nhà bếp|🍳',
      '厨师|chúshī|Đầu bếp|👨‍🍳', '中餐|zhōngcān|Món Trung / Bữa trưa|🥡', '午餐|wǔcān|Bữa trưa (trang trọng)|🍱', '晚餐|wǎncān|Bữa tối (trang trọng)|🕯️'
    ], [
      '这个菜味道怎么样？|Zhège cài wèidao zěnmeyàng?|Món này mùi vị thế nào?|这个 菜 味道 怎么样',
      '我不能吃辣。|Wǒ bù néng chī là.|Tôi không ăn được cay.|我 不 能 吃 辣',
      '妈妈在厨房做饭。|Māma zài chúfáng zuòfàn.|Mẹ đang nấu cơm trong bếp.|妈妈 在 厨房 做饭',
      '面包闻起来很香。|Miànbāo wén qǐlái hěn xiāng.|Bánh mì ngửi rất thơm.|面包 闻 起来 很 香'
    ]),
    unit('h4_9', 'HSK 4: Nhà cửa & dọn dẹp', 'Phòng khách, cửa sổ, lau, vứt', '🏠', '#8B5CF6', [
      '客厅|kètīng|Phòng khách|🛋️', '大厅|dàtīng|Đại sảnh|🏛️', '窗户|chuānghu|Cửa sổ|🪟', '院子|yuànzi|Sân nhà|🏡',
      '家具|jiājù|Đồ nội thất|🪑', '镜子|jìngzi|Cái gương|🪞', '毛巾|máojīn|Khăn mặt|🧖', '盒子|hézi|Cái hộp|📦',
      '塑料|sùliào|Nhựa|🧴', '垃圾|lājī|Rác|🗑️', '卫生|wèishēng|Vệ sinh|🧼', '擦|cā|Lau|🧽',
      '收拾|shōushi|Dọn dẹp|🧹', '乱|luàn|Lộn xộn|🌀', '破|pò|Rách / Vỡ / Hỏng|💥', '挂|guà|Treo|🖼️',
      '敲|qiāo|Gõ|🚪', '推|tuī|Đẩy|🫸', '拉|lā|Kéo|🫷', '抬|tái|Nhấc / Khiêng|🏗️',
      '扔|rēng|Ném / Vứt|🤾', '暖和|nuǎnhuo|Ấm áp|🌤️'
    ], [
      '你的房间太乱了。|Nǐ de fángjiān tài luàn le.|Phòng của bạn bừa bộn quá.|你 的 房间 太 乱 了',
      '我每天收拾房间。|Wǒ měi tiān shōushi fángjiān.|Ngày nào tôi cũng dọn phòng.|我 每 天 收拾 房间',
      '别把垃圾扔在这里。|Bié bǎ lājī rēng zài zhèlǐ.|Đừng vứt rác ở đây.|别 把 垃圾 扔 在 这里',
      '请打开窗户。|Qǐng dǎkāi chuānghu.|Làm ơn mở cửa sổ.|请 打开 窗户'
    ]),
    unit('h4_10', 'HSK 4: Quần áo & hình dáng', 'Mũ, áo khoác, dày mỏng, nặng nhẹ', '🧢', '#F59E0B', [
      '帽子|màozi|Cái mũ|🧢', '毛衣|máoyī|Áo len|🧶', '外套|wàitào|Áo khoác|🧥', '袜子|wàzi|Đôi tất / Vớ|🧦',
      '皮鞋|píxié|Giày da|👞', '背包|bēibāo|Ba lô|🎒', '背|bēi|Đeo (trên lưng) / Cõng|🧗', '脱|tuō|Cởi / Tháo|👕',
      '理发|lǐfà|Cắt tóc|💈', '牌子|páizi|Nhãn hiệu / Biển|🏷️', '牌|pái|Lá bài / Bảng hiệu|🃏', '样子|yàngzi|Dáng vẻ / Kiểu|🪆',
      '美|měi|Đẹp (mỹ)|🌹', '厚|hòu|Dày|📚', '粗|cū|Thô / To (đường kính)|🪵', '细|xì|Mảnh / Nhỏ / Kỹ|🧵',
      '深|shēn|Sâu / Đậm|🌊', '轻|qīng|Nhẹ|🪶', '重|zhòng|Nặng|🪨'
    ], [
      '外面冷，穿上外套吧。|Wàimiàn lěng, chuān shàng wàitào ba.|Bên ngoài lạnh, mặc áo khoác vào đi.|外面 冷 穿 上 外套 吧',
      '这个箱子很重。|Zhège xiāngzi hěn zhòng.|Cái vali này rất nặng.|这个 箱子 很 重',
      '这双皮鞋是什么牌子？|Zhè shuāng píxié shì shénme páizi?|Đôi giày da này nhãn hiệu gì?|这 双 皮鞋 是 什么 牌子',
      '进门请脱鞋。|Jìnmén qǐng tuō xié.|Vào nhà xin cởi giày.|进门 请 脱 鞋'
    ]),
    unit('h4_11', 'HSK 4: Mua sắm & tiền bạc', 'Giá cả, giảm giá, trả tiền', '🛍️', '#10B981', [
      '购买|gòumǎi|Mua (trang trọng)|🛒', '购物|gòuwù|Mua sắm|🛍️', '逛|guàng|Dạo phố / Đi dạo|🚶‍♀️', '商品|shāngpǐn|Hàng hóa / Sản phẩm|📦',
      '货|huò|Hàng (hóa)|🚚', '顾客|gùkè|Khách hàng|🧑‍💼', '价格|jiàgé|Giá cả|💲', '价钱|jiàqian|Giá tiền|💵',
      '降价|jiàngjià|Giảm giá|📉', '低价|dījià|Giá thấp|🔻', '高价|gāojià|Giá cao|🔺', '免费|miǎnfèi|Miễn phí|🆓',
      '付|fù|Trả (tiền)|💸', '支付|zhīfù|Thanh toán|💳', '费|fèi|Phí / Tốn|🧾', '费用|fèiyòng|Chi phí|📊',
      '收费|shōufèi|Thu phí|🪙', '零钱|língqián|Tiền lẻ|👛', '零花钱|línghuāqián|Tiền tiêu vặt|🐷', '质量|zhìliàng|Chất lượng|🔎',
      '赚|zhuàn|Kiếm (tiền) / Lãi|🤑'
    ], [
      '这个商品质量很好。|Zhège shāngpǐn zhìliàng hěn hǎo.|Sản phẩm này chất lượng rất tốt.|这个 商品 质量 很 好',
      '我可以用手机支付吗？|Wǒ kěyǐ yòng shǒujī zhīfù ma?|Tôi thanh toán bằng điện thoại được không?|我 可以 用 手机 支付 吗',
      '对不起，我没有零钱。|Duìbuqǐ, wǒ méiyǒu língqián.|Xin lỗi, tôi không có tiền lẻ.|对不起 我 没有 零钱',
      '这里停车免费。|Zhèlǐ tíngchē miǎnfèi.|Đỗ xe ở đây miễn phí.|这里 停车 免费'
    ]),
    unit('h4_12', 'HSK 4: Thiên nhiên & môi trường', 'Rừng, sông, mây, ô nhiễm', '🌳', '#EC4899', [
      '大自然|dàzìrán|Thiên nhiên|🏞️', '自然|zìrán|Tự nhiên|🍃', '地球|dìqiú|Trái Đất|🌍', '全球|quánqiú|Toàn cầu|🌐',
      '森林|sēnlín|Rừng|🌲', '树林|shùlín|Rừng cây / Lùm cây|🌳', '植物|zhíwù|Thực vật|🪴', '叶子|yèzi|Lá cây|🍂',
      '鲜花|xiānhuā|Hoa tươi|💐', '棵|kē|Cây (lượng từ)|🎄', '土|tǔ|Đất|🟤', '江|jiāng|Sông lớn|🛶',
      '海洋|hǎiyáng|Đại dương|🌊', '阳光|yángguāng|Ánh nắng|🌞', '云|yún|Mây|☁️', '星星|xīngxing|Ngôi sao|⭐',
      '老虎|lǎohǔ|Con hổ|🐯', '熊|xióng|Con gấu|🐻', '空气|kōngqì|Không khí|🌬️', '环保|huánbǎo|Bảo vệ môi trường / Thân thiện môi trường|♻️',
      '污染|wūrǎn|Ô nhiễm|🏭', '保护|bǎohù|Bảo vệ|🛡️'
    ], [
      '我们要保护环境。|Wǒmen yào bǎohù huánjìng.|Chúng ta phải bảo vệ môi trường.|我们 要 保护 环境',
      '早上的空气很新鲜。|Zǎoshang de kōngqì hěn xīnxiān.|Không khí buổi sáng rất trong lành.|早上 的 空气 很 新鲜',
      '院子里有一棵树。|Yuànzi lǐ yǒu yì kē shù.|Trong sân có một cái cây.|院子 里 有 一 棵 树',
      '晚上能看到很多星星。|Wǎnshang néng kàndào hěn duō xīngxing.|Buổi tối có thể thấy rất nhiều sao.|晚上 能 看到 很 多 星星'
    ]),
    unit('h4_13', 'HSK 4: Thời tiết & lịch', 'Nhiệt độ, kỳ nghỉ, ngày tháng', '🌡️', '#14B8A6', [
      '气候|qìhòu|Khí hậu|🌦️', '气温|qìwēn|Nhiệt độ không khí|🌡️', '高温|gāowēn|Nhiệt độ cao|🥵', '低温|dīwēn|Nhiệt độ thấp|🥶',
      '降温|jiàngwēn|Hạ nhiệt|📉', '下降|xiàjiàng|Giảm xuống|⬇️', '寒冷|hánlěng|Giá lạnh|❄️', '摄氏度|shèshìdù|Độ C|🌡️',
      '零下|língxià|Dưới 0 độ|🧊', '吹|chuī|Thổi|💨', '寒假|hánjià|Nghỉ đông|⛄', '暑假|shǔjià|Nghỉ hè|🏖️',
      '早晨|zǎochén|Sáng sớm|🌅', '夜|yè|Đêm|🌃', '夜晚|yèwǎn|Ban đêm|🌙', '日子|rìzi|Ngày / Cuộc sống|📆',
      '日期|rìqī|Ngày tháng|📅', '月份|yuèfèn|Tháng|🗓️', '世纪|shìjì|Thế kỷ|🏛️', '秒|miǎo|Giây|⏱️'
    ], [
      '今天的气温是三十摄氏度。|Jīntiān de qìwēn shì sān shí shèshìdù.|Nhiệt độ hôm nay là 30 độ C.|今天 的 气温 是 三 十 摄氏度',
      '暑假你打算做什么？|Shǔjià nǐ dǎsuàn zuò shénme?|Nghỉ hè bạn định làm gì?|暑假 你 打算 做 什么',
      '明天要降温，多穿衣服。|Míngtiān yào jiàngwēn, duō chuān yīfu.|Mai trời trở lạnh, mặc nhiều áo vào.|明天 要 降温 多 穿 衣服',
      '早晨我喜欢跑步。|Zǎochén wǒ xǐhuan pǎobù.|Sáng sớm tôi thích chạy bộ.|早晨 我 喜欢 跑步'
    ]),
    unit('h4_14', 'HSK 4: Du lịch & tham quan', 'Cảnh đẹp, visa, lối vào', '🏝️', '#6366F1', [
      '旅行|lǚxíng|Đi du lịch|🧳', '旅馆|lǚguǎn|Nhà nghỉ|🏨', '旅客|lǚkè|Hành khách / Lữ khách|🧍', '导游|dǎoyóu|Hướng dẫn viên du lịch|🚩',
      '度假|dùjià|Đi nghỉ dưỡng|🏝️', '景点|jǐngdiǎn|Điểm tham quan|📍', '景区|jǐngqū|Khu du lịch|🎡', '景色|jǐngsè|Cảnh sắc|🌄',
      '风景|fēngjǐng|Phong cảnh|🏞️', '美景|měijǐng|Cảnh đẹp|🌅', '参观|cānguān|Tham quan|👀', '游玩|yóuwán|Vui chơi (đi chơi)|🎠',
      '签证|qiānzhèng|Visa / Thị thực|🛂', '国籍|guójí|Quốc tịch|🏳️', '证件|zhèngjiàn|Giấy tờ tùy thân|🪪', '身份证|shēnfènzhèng|Căn cước / Chứng minh thư|🆔',
      '入口|rùkǒu|Lối vào|⤵️', '出口|chūkǒu|Lối ra / Xuất khẩu|⤴️', '假日|jiàrì|Ngày nghỉ|🎈', '节假日|jiéjiàrì|Ngày lễ và ngày nghỉ|🎊'
    ], [
      '这里的风景真美！|Zhèlǐ de fēngjǐng zhēn měi!|Phong cảnh ở đây đẹp thật!|这里 的 风景 真 美',
      '请问，出口在哪里？|Qǐngwèn, chūkǒu zài nǎlǐ?|Xin hỏi, lối ra ở đâu?|请问 出口 在 哪里',
      '我想办理签证。|Wǒ xiǎng bànlǐ qiānzhèng.|Tôi muốn làm visa.|我 想 办理 签证',
      '请带上你的身份证。|Qǐng dài shàng nǐ de shēnfènzhèng.|Xin mang theo căn cước của bạn.|请 带 上 你 的 身份证'
    ]),
    unit('h4_15', 'HSK 4: Giao thông', 'Đường bộ, tốc độ, đỗ xe', '🚦', '#F97316', [
      '交通|jiāotōng|Giao thông|🚦', '交警|jiāojǐng|Cảnh sát giao thông|👮', '道路|dàolù|Con đường|🛤️', '公路|gōnglù|Đường quốc lộ|🛣️',
      '街道|jiēdào|Đường phố|🏙️', '公里|gōnglǐ|Ki-lô-mét|📏', '高速|gāosù|Cao tốc / Tốc độ cao|🏎️', '速度|sùdù|Tốc độ|⚡',
      '车速|chēsù|Tốc độ xe|🚘', '停车|tíngchē|Đỗ xe|🅿️', '停车场|tíngchēchǎng|Bãi đỗ xe|🚗', '车位|chēwèi|Chỗ đỗ xe|🚙',
      '大巴|dàbā|Xe khách lớn|🚌', '乘|chéng|Đi (xe) / Nhân (toán)|🚋', '乘坐|chéngzuò|Đi bằng (phương tiện)|🚇', '乘客|chéngkè|Hành khách (trên xe)|💺',
      '桥|qiáo|Cây cầu|🌉', '距离|jùlí|Khoảng cách|↔️', '路过|lùguò|Đi ngang qua|🚶', '转|zhuǎn|Rẽ / Chuyển|↪️'
    ], [
      '停车场在超市后面。|Tíngchēchǎng zài chāoshì hòumiàn.|Bãi đỗ xe ở phía sau siêu thị.|停车场 在 超市 后面',
      '车速太快了，慢一点！|Chēsù tài kuài le, màn yìdiǎn!|Xe chạy nhanh quá, chậm lại!|车速 太 快 了 慢 一点',
      '前面路口向左转。|Qiánmiàn lùkǒu xiàng zuǒ zhuǎn.|Đến ngã tư phía trước thì rẽ trái.|前面 路口 向 左 转',
      '我每天路过这家店。|Wǒ měi tiān lùguò zhè jiā diàn.|Ngày nào tôi cũng đi ngang qua cửa hàng này.|我 每 天 路过 这 家 店'
    ]),
    unit('h4_16', 'HSK 4: Sân bay & đúng giờ', 'Chuyến bay, xếp hàng, kịp giờ', '🛫', '#EF4444', [
      '航班|hángbān|Chuyến bay|🛩️', '登机|dēngjī|Lên máy bay|🛫', '降落|jiàngluò|Hạ cánh|🛬', '转机|zhuǎnjī|Quá cảnh / Đổi chuyến bay|🔄',
      '安检|ānjiǎn|Kiểm tra an ninh|🛃', '出行|chūxíng|Đi lại / Ra ngoài|🚶', '外出|wàichū|Đi ra ngoài (vắng nhà)|🚪', '目的地|mùdìdì|Điểm đến|📍',
      '座|zuò|Tòa, ngọn (lượng từ) / Chỗ ngồi|🏔️', '座位|zuòwèi|Chỗ ngồi|💺', '排|pái|Xếp / Hàng|📋', '排队|páiduì|Xếp hàng|🧍‍♂️',
      '准时|zhǔnshí|Đúng giờ|⏰', '按时|ànshí|Đúng hạn|📅', '提前|tíqián|Trước thời hạn|⏪', '推迟|tuīchí|Hoãn lại|⏩',
      '迟|chí|Muộn / Trễ|🐌', '赶|gǎn|Vội / Đuổi kịp|🏃', '赶上|gǎnshàng|Đuổi kịp / Bắt kịp|🏃‍♂️', '来得及|láidejí|Còn kịp|✅',
      '来不及|láibují|Không kịp|❌', '错过|cuòguò|Bỏ lỡ|🚏'
    ], [
      '请大家排队上车。|Qǐng dàjiā páiduì shàngchē.|Mời mọi người xếp hàng lên xe.|请 大家 排队 上车',
      '快走，来不及了！|Kuài zǒu, láibují le!|Đi nhanh lên, không kịp rồi!|快 走 来不及 了',
      '我们的航班推迟了。|Wǒmen de hángbān tuīchí le.|Chuyến bay của chúng tôi bị hoãn.|我们 的 航班 推迟 了',
      '请准时上班。|Qǐng zhǔnshí shàngbān.|Hãy đi làm đúng giờ.|请 准时 上班'
    ]),
    unit('h4_17', 'HSK 4: Thành thị & vùng miền', 'Tỉnh, thủ đô, nông thôn, châu Á', '🏙️', '#3B82F6', [
      '首都|shǒudū|Thủ đô|🏛️', '省|shěng|Tỉnh / Tiết kiệm|🗺️', '城|chéng|Thành / Thành phố|🏯', '区|qū|Khu / Quận|🏘️',
      '市区|shìqū|Nội thành|🌆', '郊区|jiāoqū|Ngoại ô|🌳', '农村|nóngcūn|Nông thôn|🌾', '村|cūn|Làng|🛖',
      '东部|dōngbù|Miền Đông / Phía đông|🌅', '西部|xībù|Miền Tây / Phía tây|🌇', '南部|nánbù|Vùng phía nam|🌴', '北部|běibù|Vùng phía bắc|🏔️',
      '亚洲|yàzhōu|Châu Á|🌏', '国际|guójì|Quốc tế|🌐', '民族|mínzú|Dân tộc|👘', '各地|gèdì|Các nơi|📌',
      '地址|dìzhǐ|Địa chỉ|📮', '周围|zhōuwéi|Xung quanh|⭕', '前方|qiánfāng|Phía trước (đằng trước)|⏩', '底|dǐ|Đáy|🔽',
      '底下|dǐxia|Bên dưới / Dưới đáy|⤵️'
    ], [
      '河内是越南的首都。|Hénèi shì Yuènán de shǒudū.|Hà Nội là thủ đô của Việt Nam.|河内 是 越南 的 首都',
      '请写上你的地址。|Qǐng xiě shàng nǐ de dìzhǐ.|Hãy ghi địa chỉ của bạn vào.|请 写 上 你 的 地址',
      '我家在农村。|Wǒ jiā zài nóngcūn.|Nhà tôi ở nông thôn.|我 家 在 农村',
      '公司周围有很多饭馆。|Gōngsī zhōuwéi yǒu hěn duō fànguǎn.|Xung quanh công ty có nhiều quán ăn.|公司 周围 有 很 多 饭馆'
    ]),
    unit('h4_18', 'HSK 4: Đại học & giảng dạy', 'Cử nhân, thạc sĩ, học bổng', '🎓', '#1FA99A', [
      '本科|běnkē|Đại học (hệ cử nhân)|🎓', '硕士|shuòshì|Thạc sĩ|📜', '博士|bóshì|Tiến sĩ|🧑‍🔬', '研究生|yánjiūshēng|Học viên cao học|🔬',
      '毕业|bìyè|Tốt nghiệp|🎉', '毕业生|bìyèshēng|Sinh viên tốt nghiệp|👩‍🎓', '入学|rùxué|Nhập học|🏫', '高考|gāokǎo|Kỳ thi đại học|📝',
      '学费|xuéfèi|Học phí|💵', '奖学金|jiǎngxuéjīn|Học bổng|🏆', '学院|xuéyuàn|Học viện / Khoa|🏛️', '院长|yuànzhǎng|Viện trưởng / Giám đốc bệnh viện|👔',
      '专业|zhuānyè|Chuyên ngành / Chuyên nghiệp|📐', '教授|jiàoshòu|Giáo sư|👨‍🏫', '教师|jiàoshī|Giáo viên (nghề)|👩‍🏫', '师生|shīshēng|Thầy trò|👥',
      '课程|kèchéng|Khóa học / Chương trình học|📚', '课堂|kètáng|Lớp học (giờ học)|🪑', '操场|cāochǎng|Sân trường / Sân tập|🏃', '自学|zìxué|Tự học|📖'
    ], [
      '你学什么专业？|Nǐ xué shénme zhuānyè?|Bạn học chuyên ngành gì?|你 学 什么 专业',
      '他去年大学毕业了。|Tā qùnián dàxué bìyè le.|Năm ngoái anh ấy tốt nghiệp đại học.|他 去年 大学 毕业 了',
      '我在家自学中文。|Wǒ zài jiā zìxué Zhōngwén.|Tôi tự học tiếng Trung ở nhà.|我 在 家 自学 中文',
      '她得到了奖学金。|Tā dédào le jiǎngxuéjīn.|Cô ấy nhận được học bổng.|她 得到 了 奖学金'
    ]),
    unit('h4_19', 'HSK 4: Thi cử & bài vở', 'Đăng ký, đề thi, điểm, ngữ pháp', '📝', '#0EA5E9', [
      '报名|bàomíng|Đăng ký (tham gia)|✍️', '报考|bàokǎo|Đăng ký dự thi|🗳️', '考生|kǎoshēng|Thí sinh|🧑‍🎓', '笔试|bǐshì|Thi viết|🖊️',
      '试题|shìtí|Đề thi|📄', '分数|fēnshù|Điểm số|💯', '答|dá|Trả lời (đáp)|💬', '答案|dá\'àn|Đáp án|🔑',
      '期|qī|Kỳ / Giai đoạn|📆', '期中|qīzhōng|Giữa kỳ|🌓', '期末|qīmò|Cuối kỳ|🌕', '功课|gōngkè|Bài vở|📚',
      '作文|zuòwén|Bài văn|📃', '预习|yùxí|Chuẩn bị bài trước|👓', '语法|yǔfǎ|Ngữ pháp|🧩', '词语|cíyǔ|Từ ngữ|🔤',
      '普通话|pǔtōnghuà|Tiếng phổ thông|🗣️', '流利|liúlì|Lưu loát|🌊', '错误|cuòwù|Lỗi sai|❌', '点名|diǎnmíng|Điểm danh|📋',
      '举例|jǔlì|Nêu ví dụ|💡', '合格|hégé|Đạt tiêu chuẩn|✅'
    ], [
      '你的普通话很流利。|Nǐ de pǔtōnghuà hěn liúlì.|Tiếng phổ thông của bạn rất lưu loát.|你 的 普通话 很 流利',
      '这个答案不对。|Zhège dá\'àn bú duì.|Đáp án này không đúng.|这个 答案 不 对',
      '我想报名参加考试。|Wǒ xiǎng bàomíng cānjiā kǎoshì.|Tôi muốn đăng ký dự thi.|我 想 报名 参加 考试',
      '中文语法不太难。|Zhōngwén yǔfǎ bú tài nán.|Ngữ pháp tiếng Trung không khó lắm.|中文 语法 不 太 难'
    ]),
    unit('h4_20', 'HSK 4: Sách báo & đọc viết', 'Bài văn, tác giả, tiểu thuyết', '📖', '#8B5CF6', [
      '阅读|yuèdú|Đọc (hiểu)|📖', '读者|dúzhě|Độc giả|🤓', '文章|wénzhāng|Bài viết|📰', '作者|zuòzhě|Tác giả|✒️',
      '作家|zuòjiā|Nhà văn|👩‍💻', '作品|zuòpǐn|Tác phẩm|🖼️', '小说|xiǎoshuō|Tiểu thuyết|📕', '杂志|zázhì|Tạp chí|📔',
      '日记|rìjì|Nhật ký|📓', '记者|jìzhě|Phóng viên|🎙️', '文字|wénzì|Chữ viết / Văn tự|🔠', '篇|piān|Bài (lượng từ bài viết)|📄',
      '内容|nèiróng|Nội dung|📑', '笑话|xiàohua|Truyện cười|🤣', '说明|shuōmíng|Giải thích rõ / Thuyết minh|💁', '说明书|shuōmíngshū|Sách hướng dẫn sử dụng|📘',
      '图|tú|Hình / Tranh|🗾', '图片|túpiàn|Hình ảnh|🖼️', '例子|lìzi|Ví dụ|💡', '例如|lìrú|Ví dụ như / Chẳng hạn|👉'
    ], [
      '我每天写日记。|Wǒ měi tiān xiě rìjì.|Ngày nào tôi cũng viết nhật ký.|我 每 天 写 日记',
      '这篇文章很有意思。|Zhè piān wénzhāng hěn yǒu yìsi.|Bài viết này rất thú vị.|这 篇 文章 很 有 意思',
      '请先看说明书。|Qǐng xiān kàn shuōmíngshū.|Hãy xem sách hướng dẫn trước.|请 先 看 说明书',
      '他是有名的作家。|Tā shì yǒumíng de zuòjiā.|Ông ấy là nhà văn nổi tiếng.|他 是 有名 的 作家'
    ]),
    unit('h4_21', 'HSK 4: Nghệ thuật & biểu diễn', 'Kinh kịch, ca sĩ, đàn, phát sóng', '🎭', '#F59E0B', [
      '艺术|yìshù|Nghệ thuật|🎨', '京剧|jīngjù|Kinh kịch|👺', '话剧|huàjù|Kịch nói|🎭', '电视剧|diànshìjù|Phim truyền hình|📺',
      '剧院|jùyuàn|Nhà hát|🏛️', '演|yǎn|Diễn|🎬', '演出|yǎnchū|Buổi diễn / Biểu diễn|🎪', '演员|yǎnyuán|Diễn viên|🌟',
      '演唱|yǎnchàng|Trình diễn ca hát|🎤', '歌声|gēshēng|Tiếng hát|🎶', '歌手|gēshǒu|Ca sĩ|👩‍🎤', '首|shǒu|Bài (lượng từ bài hát, thơ)|🎵',
      '琴|qín|Đàn|🎻', '钢琴|gāngqín|Đàn piano|🎹', '弹|tán|Đánh (đàn)|🎼', '观众|guānzhòng|Khán giả|👥',
      '观看|guānkàn|Xem (trang trọng)|👀', '听众|tīngzhòng|Thính giả|👂', '收听|shōutīng|Nghe đài|📻', '广播|guǎngbō|Phát thanh|📢',
      '播放|bōfàng|Phát (nhạc, video)|▶️', '精彩|jīngcǎi|Đặc sắc / Hay|🎆'
    ], [
      '她会弹钢琴。|Tā huì tán gāngqín.|Cô ấy biết đánh piano.|她 会 弹 钢琴',
      '我很喜欢这首歌。|Wǒ hěn xǐhuan zhè shǒu gē.|Tôi rất thích bài hát này.|我 很 喜欢 这 首 歌',
      '昨天的演出很精彩。|Zuótiān de yǎnchū hěn jīngcǎi.|Buổi diễn hôm qua rất đặc sắc.|昨天 的 演出 很 精彩',
      '妈妈每天看电视剧。|Māma měi tiān kàn diànshìjù.|Ngày nào mẹ cũng xem phim truyền hình.|妈妈 每 天 看 电视剧'
    ]),
    unit('h4_22', 'HSK 4: Thể thao & thi đấu', 'Đội bóng, thắng thua, tập gym', '🏓', '#10B981', [
      '乒乓球|pīngpāngqiú|Bóng bàn|🏓', '排球|páiqiú|Bóng chuyền|🏐', '球队|qiúduì|Đội bóng|👕', '球迷|qiúmí|Người hâm mộ bóng đá|📣',
      '队|duì|Đội|🚩', '队员|duìyuán|Thành viên đội|🧑‍🤝‍🧑', '队长|duìzhǎng|Đội trưởng|🎖️', '教练|jiàoliàn|Huấn luyện viên|🧢',
      '场|chǎng|Trận, buổi (lượng từ) / Sân|🏟️', '参赛|cānsài|Tham gia thi đấu|🏁', '大赛|dàsài|Cuộc thi lớn|🏆', '赢|yíng|Thắng|✌️',
      '赢得|yíngdé|Giành được|🥇', '输|shū|Thua|👎', '打败|dǎbài|Đánh bại|🥊', '奖|jiǎng|Giải thưởng|🏅',
      '获奖|huòjiǎng|Đoạt giải|🎖️', '加油|jiāyóu|Cố lên / Đổ xăng|⛽', '健身|jiànshēn|Tập thể hình|🏋️', '健身房|jiànshēnfáng|Phòng gym|💪',
      '功夫|gōngfu|Võ công / Công phu|🥋'
    ], [
      '我们队赢了！|Wǒmen duì yíng le!|Đội chúng ta thắng rồi!|我们 队 赢 了',
      '大家加油！|Dàjiā jiāyóu!|Mọi người cố lên!|大家 加油',
      '下班以后我去健身房。|Xiàbān yǐhòu wǒ qù jiànshēnfáng.|Tan làm tôi đi phòng gym.|下班 以后 我 去 健身房',
      '我看了一场足球比赛。|Wǒ kàn le yì chǎng zúqiú bǐsài.|Tôi đã xem một trận bóng đá.|我 看 了 一 场 足球 比赛'
    ]),
    unit('h4_23', 'HSK 4: Nghề nghiệp & tuyển dụng', 'Phỏng vấn, công nhân, thu nhập', '👷', '#EC4899', [
      '职业|zhíyè|Nghề nghiệp|🧑‍🔧', '招聘|zhāopìn|Tuyển dụng|📢', '应聘|yìngpìn|Ứng tuyển|📨', '面试|miànshì|Phỏng vấn|🎤',
      '经验|jīngyàn|Kinh nghiệm|🧠', '能力|nénglì|Năng lực|💪', '收入|shōurù|Thu nhập|💰', '工人|gōngrén|Công nhân|👷',
      '师傅|shīfu|Thợ cả / Bác tài / Sư phụ|🧑‍🏭', '律师|lǜshī|Luật sư|⚖️', '打工|dǎgōng|Đi làm thuê|🛠️', '干活儿|gànhuór|Làm việc (lao động)|🔨',
      '办公|bàngōng|Làm việc văn phòng|💻', '办事|bànshì|Làm việc / Giải quyết việc|🗂️', '办理|bànlǐ|Làm (thủ tục)|📑', '负责|fùzé|Phụ trách|🫡',
      '负责人|fùzérén|Người phụ trách|👔', '单位|dānwèi|Đơn vị / Cơ quan|🏢', '厂|chǎng|Nhà máy|🏭', '生意|shēngyi|Việc buôn bán|🏪',
      '辛苦|xīnkǔ|Vất vả|😓'
    ], [
      '明天我有一个面试。|Míngtiān wǒ yǒu yí gè miànshì.|Ngày mai tôi có một buổi phỏng vấn.|明天 我 有 一 个 面试',
      '你有工作经验吗？|Nǐ yǒu gōngzuò jīngyàn ma?|Bạn có kinh nghiệm làm việc không?|你 有 工作 经验 吗',
      '谁负责这个工作？|Shéi fùzé zhège gōngzuò?|Ai phụ trách việc này?|谁 负责 这个 工作',
      '大家辛苦了！|Dàjiā xīnkǔ le!|Mọi người vất vả rồi!|大家 辛苦 了'
    ]),
    unit('h4_24', 'HSK 4: Giấy tờ & mạng', 'Bảng biểu, tài liệu, tin nhắn', '📄', '#14B8A6', [
      '表|biǎo|Bảng biểu / Đồng hồ|📊', '表格|biǎogé|Biểu mẫu|📋', '填写|tiánxiě|Điền vào|✍️', '申请|shēnqǐng|Xin / Nộp đơn|📨',
      '材料|cáiliào|Tài liệu / Vật liệu|🗃️', '文件|wénjiàn|Văn bản / Tập tin|📁', '份|fèn|Bản, phần (lượng từ)|🗒️', '复印|fùyìn|Phô tô|🖨️',
      '打印机|dǎyìnjī|Máy in|🖨️', '证|zhèng|Thẻ / Giấy chứng nhận|🪪', '证明|zhèngmíng|Chứng minh|📜', '会员|huìyuán|Hội viên|🎫',
      '信息|xìnxī|Thông tin|ℹ️', '消息|xiāoxi|Tin tức / Tin nhắn|🔔', '短信|duǎnxìn|Tin nhắn SMS|📱', '回信|huíxìn|Hồi âm / Trả lời thư|📩',
      '寄|jì|Gửi (bưu điện)|📮', '发送|fāsòng|Gửi đi|📤', '互联网|hùliánwǎng|Internet|🌐', '网页|wǎngyè|Trang web (một trang)|🖥️',
      '网址|wǎngzhǐ|Địa chỉ web|🔗', '网友|wǎngyǒu|Bạn trên mạng|🧑‍💻'
    ], [
      '请填写这张表格。|Qǐng tiánxiě zhè zhāng biǎogé.|Hãy điền vào biểu mẫu này.|请 填写 这 张 表格',
      '请帮我复印一份文件。|Qǐng bāng wǒ fùyìn yí fèn wénjiàn.|Làm ơn phô tô giúp tôi một bản tài liệu.|请 帮 我 复印 一 份 文件',
      '打印机坏了。|Dǎyìnjī huài le.|Máy in hỏng rồi.|打印机 坏 了',
      '我给你发送了短信。|Wǒ gěi nǐ fāsòng le duǎnxìn.|Tôi đã gửi tin nhắn cho bạn.|我 给 你 发送 了 短信'
    ]),
    unit('h4_25', 'HSK 4: Khoa học & xã hội', 'Kỹ thuật, kinh tế, pháp luật', '🔬', '#6366F1', [
      '科学|kēxué|Khoa học|🔬', '科技|kējì|Khoa học công nghệ|🤖', '技术|jìshù|Kỹ thuật|⚙️', '研究|yánjiū|Nghiên cứu|🧪',
      '调查|diàochá|Điều tra / Khảo sát|🕵️', '知识|zhīshi|Kiến thức|📚', '教育|jiàoyù|Giáo dục|🎓', '教学|jiàoxué|Việc giảng dạy|👩‍🏫',
      '社会|shèhuì|Xã hội|🏙️', '经济|jīngjì|Kinh tế|📈', '市场|shìchǎng|Thị trường / Chợ|🏬', '竞争|jìngzhēng|Cạnh tranh|🥊',
      '广告|guǎnggào|Quảng cáo|📺', '法律|fǎlǜ|Pháp luật|⚖️', '法|fǎ|Luật / Phép|📜', '规定|guīdìng|Quy định|📏',
      '禁止|jìnzhǐ|Cấm|🚫', '管|guǎn|Quản / Lo việc|🧑‍💼', '管理|guǎnlǐ|Quản lý|🗂️', '公共|gōnggòng|Công cộng|🚻',
      '著名|zhùmíng|Trứ danh / Nổi tiếng|🌟'
    ], [
      '这里禁止停车。|Zhèlǐ jìnzhǐ tíngchē.|Ở đây cấm đỗ xe.|这里 禁止 停车',
      '这是公司的规定。|Zhè shì gōngsī de guīdìng.|Đây là quy định của công ty.|这 是 公司 的 规定',
      '他懂技术，也会管理。|Tā dǒng jìshù, yě huì guǎnlǐ.|Anh ấy hiểu kỹ thuật, cũng biết quản lý.|他 懂 技术 也 会 管理',
      '现在市场竞争很大。|Xiànzài shìchǎng jìngzhēng hěn dà.|Bây giờ cạnh tranh thị trường rất lớn.|现在 市场 竞争 很 大'
    ]),
    unit('h4_26', 'HSK 4: Số lượng', 'Con số, đa số, toàn bộ, lượng từ', '🔢', '#F97316', [
      '数|shǔ|Đếm|🧮', '数字|shùzì|Chữ số / Con số|🔢', '数量|shùliàng|Số lượng|📊', '量|liàng|Lượng|📐',
      '人数|rénshù|Số người|👥', '大量|dàliàng|Số lượng lớn|📚', '少量|shǎoliàng|Số lượng nhỏ|🤏', '多数|duōshù|Đa số|🧑‍🤝‍🧑',
      '少数|shǎoshù|Thiểu số|👤', '许多|xǔduō|Rất nhiều (văn viết)|🌾', '所有|suǒyǒu|Tất cả (mọi)|♾️', '全部|quánbù|Toàn bộ|💯',
      '一切|yíqiè|Mọi thứ|🌍', '倍|bèi|Lần (gấp)|✖️', '克|kè|Gam|⚖️', '千克|qiānkè|Ki-lô-gam (văn viết)|🏋️',
      '道|dào|Đường / Đạo / Món, câu (lượng từ)|🍲', '顿|dùn|Bữa, trận (lượng từ)|🍚', '趟|tàng|Chuyến (lượng từ)|🚌', '幅|fú|Bức (lượng từ tranh)|🖼️',
      '片|piàn|Miếng, viên (lượng từ)|💊', '步|bù|Bước|👣', '部|bù|Bộ (phim) / Bộ phận|🎞️', '列|liè|Đoàn (tàu) / Xếp thành hàng|🚂'
    ], [
      '请数一下数量。|Qǐng shǔ yíxià shùliàng.|Hãy đếm số lượng.|请 数 一下 数量',
      '所有的人都来了。|Suǒyǒu de rén dōu lái le.|Tất cả mọi người đều đến rồi.|所有 的 人 都 来 了',
      '这个药一次吃两片。|Zhège yào yí cì chī liǎng piàn.|Thuốc này mỗi lần uống hai viên.|这个 药 一 次 吃 两 片',
      '我要去一趟银行。|Wǒ yào qù yí tàng yínháng.|Tôi phải đi ngân hàng một chuyến.|我 要 去 一 趟 银行'
    ]),
    unit('h4_27', 'HSK 4: Kế hoạch & thành công', 'Mục tiêu, tiếp tục, kết quả', '🎯', '#EF4444', [
      '计划|jìhuà|Kế hoạch|🗓️', '目标|mùbiāo|Mục tiêu|🎯', '目的|mùdì|Mục đích|🧭', '活动|huódòng|Hoạt động|🎪',
      '举办|jǔbàn|Tổ chức (sự kiện)|🎟️', '举行|jǔxíng|Cử hành / Diễn ra|🎤', '进行|jìnxíng|Tiến hành|▶️', '继续|jìxù|Tiếp tục|⏩',
      '放弃|fàngqì|Từ bỏ|🏳️', '过程|guòchéng|Quá trình|🔄', '经历|jīnglì|Trải nghiệm / Trải qua|🛤️', '结果|jiéguǒ|Kết quả|📋',
      '效果|xiàoguǒ|Hiệu quả|✨', '成功|chénggōng|Thành công|🏆', '失败|shībài|Thất bại|💔', '取得|qǔdé|Đạt được|🥇',
      '获得|huòdé|Giành được / Nhận được|🎁', '获取|huòqǔ|Thu được|📥', '达到|dádào|Đạt đến|📶', '起到|qǐdào|Phát huy (tác dụng)|⚡'
    ], [
      '不要放弃，继续努力！|Bú yào fàngqì, jìxù nǔlì!|Đừng bỏ cuộc, tiếp tục cố gắng!|不 要 放弃 继续 努力',
      '你明年有什么计划？|Nǐ míngnián yǒu shénme jìhuà?|Năm sau bạn có kế hoạch gì?|你 明年 有 什么 计划',
      '我们达到了目标。|Wǒmen dádào le mùbiāo.|Chúng tôi đã đạt mục tiêu.|我们 达到 了 目标',
      '祝你成功！|Zhù nǐ chénggōng!|Chúc bạn thành công!|祝 你 成功'
    ]),
    unit('h4_28', 'HSK 4: Trao đổi & ứng xử', 'Góp ý, khen chê, đồng ý, từ chối', '💬', '#3B82F6', [
      '交流|jiāoliú|Trao đổi / Giao lưu|💬', '谈|tán|Nói chuyện / Bàn|🗣️', '讨论|tǎolùn|Thảo luận|👥', '建议|jiànyì|Đề nghị / Kiến nghị|💡',
      '意见|yìjiàn|Ý kiến|📝', '批评|pīpíng|Phê bình|👎', '表扬|biǎoyáng|Khen ngợi|👏', '鼓励|gǔlì|Khích lệ|📣',
      '支持|zhīchí|Ủng hộ|🙌', '反对|fǎnduì|Phản đối|✋', '拒绝|jùjué|Từ chối|🙅', '接受|jiēshòu|Chấp nhận|🤲',
      '答应|dāying|Đồng ý / Hứa|👌', '允许|yǔnxǔ|Cho phép|🆗', '打招呼|dǎzhāohu|Chào hỏi|👋', '打扰|dǎrǎo|Làm phiền|🚪',
      '麻烦|máfan|Phiền phức / Làm phiền|😵', '开玩笑|kāiwánxiào|Nói đùa|😜', '祝贺|zhùhè|Chúc mừng|🎉', '庆祝|qìngzhù|Ăn mừng|🥂',
      '约会|yuēhuì|Hẹn hò|💑'
    ], [
      '对不起，打扰一下。|Duìbuqǐ, dǎrǎo yíxià.|Xin lỗi, làm phiền một chút.|对不起 打扰 一下',
      '你有什么意见吗？|Nǐ yǒu shénme yìjiàn ma?|Bạn có ý kiến gì không?|你 有 什么 意见 吗',
      '老板表扬了他。|Lǎobǎn biǎoyáng le tā.|Sếp đã khen anh ấy.|老板 表扬 了 他',
      '我只是开玩笑。|Wǒ zhǐshì kāiwánxiào.|Tôi chỉ đùa thôi.|我 只是 开玩笑'
    ]),
    unit('h4_29', 'HSK 4: Nói năng & diễn đạt', 'Đưa ra, nhắc đến, giải thích', '🗣️', '#1FA99A', [
      '说法|shuōfǎ|Cách nói|🗨️', '叫作|jiàozuò|Gọi là|🏷️', '提|tí|Nhấc / Nêu ra|👜', '提出|tíchū|Đưa ra (ý kiến)|🙋',
      '提到|tídào|Nhắc đến|💬', '提供|tígōng|Cung cấp|🤲', '指|zhǐ|Chỉ (vào)|👉', '指出|zhǐchū|Chỉ ra|☝️',
      '解释|jiěshì|Giải thích|🧑‍🏫', '表示|biǎoshì|Biểu thị / Bày tỏ|🪧', '表现|biǎoxiàn|Thể hiện / Biểu hiện|🎭', '保证|bǎozhèng|Bảo đảm|🤝',
      '喊|hǎn|Hét / Gọi to|📢', '响|xiǎng|Vang / Reo|🔔', '嗯|èn|Ừ|🙂', '点头|diǎntóu|Gật đầu|🙆',
      '抬头|táitóu|Ngẩng đầu|🙄', '对方|duìfāng|Đối phương|🧑', '互相|hùxiāng|Lẫn nhau|🔄', '相互|xiānghù|Qua lại lẫn nhau|🔁'
    ], [
      '请你解释一下。|Qǐng nǐ jiěshì yíxià.|Xin bạn giải thích một chút.|请 你 解释 一下',
      '同事要互相帮助。|Tóngshì yào hùxiāng bāngzhù.|Đồng nghiệp phải giúp đỡ lẫn nhau.|同事 要 互相 帮助',
      '公司提供午餐。|Gōngsī tígōng wǔcān.|Công ty cung cấp bữa trưa.|公司 提供 午餐',
      '你的手机响了。|Nǐ de shǒujī xiǎng le.|Điện thoại của bạn reo kìa.|你 的 手机 响 了'
    ]),
    unit('h4_30', 'HSK 4: Suy nghĩ & so sánh', 'Cân nhắc, đoán, khác nhau', '🤔', '#0EA5E9', [
      '看法|kànfǎ|Quan điểm|👓', '想法|xiǎngfǎ|Suy nghĩ / Ý tưởng|💭', '主意|zhǔyi|Ý hay / Chủ ý|💡', '考虑|kǎolǜ|Cân nhắc|🤔',
      '估计|gūjì|Ước tính|📐', '判断|pànduàn|Phán đoán|⚖️', '猜|cāi|Đoán|🎲', '理解|lǐjiě|Hiểu / Thông cảm|🫶',
      '熟悉|shúxī|Quen thuộc / Thạo|🗝️', '肯定|kěndìng|Khẳng định / Chắc chắn|✔️', '确实|quèshí|Quả thực|☑️', '重视|zhòngshì|Coi trọng|📌',
      '故意|gùyì|Cố ý|😈', '算|suàn|Tính / Coi như|🧮', '相比|xiāngbǐ|So với nhau|🆚', '相同|xiāngtóng|Tương đồng / Như nhau|🟰',
      '同样|tóngyàng|Tương tự / Cũng vậy|👯', '相反|xiāngfǎn|Trái ngược|🔃', '区别|qūbié|Sự khác biệt|🔀', '方式|fāngshì|Phương thức|🛠️',
      '方面|fāngmiàn|Phương diện / Mặt|🧊', '做法|zuòfǎ|Cách làm|📋'
    ], [
      '这是一个好主意。|Zhè shì yí gè hǎo zhǔyi.|Đây là một ý hay.|这 是 一 个 好 主意',
      '让我考虑一下。|Ràng wǒ kǎolǜ yíxià.|Để tôi cân nhắc một chút.|让 我 考虑 一下',
      '你猜他是谁？|Nǐ cāi tā shì shéi?|Bạn đoán xem anh ấy là ai?|你 猜 他 是 谁',
      '这两个词有什么区别？|Zhè liǎng gè cí yǒu shénme qūbié?|Hai từ này khác nhau thế nào?|这 两 个 词 有 什么 区别'
    ]),
    unit('h4_31', 'HSK 4: Thay đổi & phát sinh', 'Tăng, giảm, xuất hiện, dừng lại', '📈', '#8B5CF6', [
      '改|gǎi|Sửa / Đổi|✏️', '改变|gǎibiàn|Thay đổi (làm khác đi)|🦋', '增加|zēngjiā|Tăng thêm|➕', '增长|zēngzhǎng|Tăng trưởng|📈',
      '加快|jiākuài|Đẩy nhanh|⏩', '加强|jiāqiáng|Tăng cường|💪', '加入|jiārù|Gia nhập|🙋', '加上|jiāshàng|Cộng thêm|🧮',
      '减|jiǎn|Trừ / Bớt|➖', '减少|jiǎnshǎo|Giảm bớt|📉', '降|jiàng|Hạ / Giảm|⬇️', '降低|jiàngdī|Hạ thấp|🔻',
      '出现|chūxiàn|Xuất hiện|👻', '产生|chǎnshēng|Nảy sinh|🌱', '引起|yǐnqǐ|Gây ra|💥', '发出|fāchū|Phát ra|📡',
      '成为|chéngwéi|Trở thành|🐣', '分为|fēnwéi|Chia thành|🍕', '养成|yǎngchéng|Hình thành (thói quen)|🔁', '积累|jīlěi|Tích lũy|🏦',
      '停止|tíngzhǐ|Dừng lại|🛑', '暂停|zàntíng|Tạm dừng|⏸️', '取消|qǔxiāo|Hủy bỏ|❌'
    ], [
      '今天的会议取消了。|Jīntiān de huìyì qǔxiāo le.|Cuộc họp hôm nay bị hủy rồi.|今天 的 会议 取消 了',
      '机器停止工作了。|Jīqì tíngzhǐ gōngzuò le.|Máy ngừng hoạt động rồi.|机器 停止 工作 了',
      '他想成为一名医生。|Tā xiǎng chéngwéi yì míng yīshēng.|Anh ấy muốn trở thành bác sĩ.|他 想 成为 一 名 医生',
      '我们要减少错误。|Wǒmen yào jiǎnshǎo cuòwù.|Chúng ta phải giảm bớt lỗi sai.|我们 要 减少 错误'
    ]),
    unit('h4_32', 'HSK 4: Thao tác thường ngày', 'Lấy, giữ, đặt, thuê, giao nộp', '🤲', '#F59E0B', [
      '拍|pāi|Vỗ / Chụp|📸', '掉|diào|Rơi / Mất|🍂', '落|luò|Rơi xuống|🍁', '倒|dào|Đổ / Rót / Ngược|🫗',
      '取|qǔ|Lấy (rút tiền, nhận đồ)|🏧', '存|cún|Gửi (tiền) / Lưu|💾', '交|jiāo|Nộp / Giao|📤', '留|liú|Ở lại / Để lại|📌',
      '留下|liúxià|Lưu lại|👣', '剩|shèng|Còn thừa|🥡', '装|zhuāng|Đựng / Lắp đặt|📦', '弄|nòng|Làm / Nghịch|🔧',
      '流|liú|Chảy|💧', '压|yā|Ép / Đè|🗜️', '使|shǐ|Khiến cho|👉', '使用|shǐyòng|Sử dụng|🔌',
      '用来|yònglái|Dùng để|🧰', '用于|yòngyú|Dùng cho|🏷️', '订|dìng|Đặt trước|📞', '定|dìng|Định / Quyết|📅',
      '租|zū|Thuê|🔑', '出租|chūzū|Cho thuê|🏠'
    ], [
      '我想租一个房间。|Wǒ xiǎng zū yí gè fángjiān.|Tôi muốn thuê một căn phòng.|我 想 租 一 个 房间',
      '你的东西掉了。|Nǐ de dōngxi diào le.|Bạn đánh rơi đồ kìa.|你 的 东西 掉 了',
      '我去银行取钱。|Wǒ qù yínháng qǔ qián.|Tôi đi ngân hàng rút tiền.|我 去 银行 取 钱',
      '我订了两张机票。|Wǒ dìng le liǎng zhāng jīpiào.|Tôi đã đặt hai vé máy bay.|我 订 了 两 张 机票'
    ]),
    unit('h4_33', 'HSK 4: Hành động & sự sống', 'Tra cứu, tiết kiệm, lãng phí', '🔎', '#10B981', [
      '查看|chákàn|Xem / Kiểm tra|🔎', '查找|cházhǎo|Tìm kiếm / Tra tìm|🔍', '动作|dòngzuò|Động tác|🤸', '举|jǔ|Giơ lên / Nâng|🙋',
      '吸|xī|Hít / Hút|🌬️', '烟|yān|Khói / Thuốc lá|🚬', '吸引|xīyǐn|Thu hút|🧲', '节约|jiéyuē|Tiết kiệm|🐖',
      '浪费|làngfèi|Lãng phí|🚰', '缺|quē|Thiếu|🕳️', '缺少|quēshǎo|Thiếu hụt|📭', '失去|shīqù|Mất đi|🥀',
      '活|huó|Sống|🌿', '生|shēng|Sinh / Sống / Chưa chín|🐣', '死|sǐ|Chết|💀', '着火|zháohuǒ|Bốc cháy|🔥',
      '入|rù|Vào (văn viết)|📥', '进入|jìnrù|Tiến vào|🚪', '远离|yuǎnlí|Tránh xa|🏃', '聚|jù|Tụ họp|🎉',
      '上门|shàngmén|Đến tận nhà|🛎️', '推出|tuīchū|Tung ra / Cho ra mắt|🚀'
    ], [
      '不要浪费食物。|Bú yào làngfèi shíwù.|Đừng lãng phí thức ăn.|不 要 浪费 食物',
      '我们要节约用水。|Wǒmen yào jiéyuē yòng shuǐ.|Chúng ta phải tiết kiệm nước.|我们 要 节约 用 水',
      '那边着火了，快走！|Nàbiān zháohuǒ le, kuài zǒu!|Bên kia cháy rồi, chạy mau!|那边 着火 了 快 走',
      '进入车间要戴安全帽。|Jìnrù chējiān yào dài ānquánmào.|Vào xưởng phải đội mũ bảo hộ.|进入 车间 要 戴 安全帽'
    ]),
    unit('h4_34', 'HSK 4: Tính chất (1)', 'Chi tiết, chính xác, nghiêm ngặt', '✅', '#EC4899', [
      '丰富|fēngfù|Phong phú|🌈', '复杂|fùzá|Phức tạp|🕸️', '详细|xiángxì|Chi tiết|📑', '仔细|zǐxì|Kỹ lưỡng|🔬',
      '正常|zhèngcháng|Bình thường (không lỗi)|🟢', '正确|zhèngquè|Đúng đắn|✅', '准确|zhǔnquè|Chính xác|🎯', '准|zhǔn|Chuẩn / Đúng|📏',
      '正式|zhèngshì|Chính thức|👔', '直接|zhíjiē|Trực tiếp|➡️', '顺利|shùnlì|Thuận lợi|⛵', '严格|yángé|Nghiêm khắc|📐',
      '严重|yánzhòng|Nghiêm trọng|🚨', '普通|pǔtōng|Phổ thông / Bình thường|⚪', '普遍|pǔbiàn|Phổ biến (rộng khắp)|🌐', '平常|píngcháng|Thường ngày|🏠',
      '日常|rìcháng|Hằng ngày|📆', '流行|liúxíng|Thịnh hành|🔥', '有趣|yǒuqù|Thú vị (hay ho)|🎈', '有效|yǒuxiào|Có hiệu lực|💊',
      '少见|shǎojiàn|Hiếm gặp|💎'
    ], [
      '请仔细检查。|Qǐng zǐxì jiǎnchá.|Hãy kiểm tra kỹ.|请 仔细 检查',
      '机器现在很正常。|Jīqì xiànzài hěn zhèngcháng.|Máy bây giờ rất bình thường.|机器 现在 很 正常',
      '祝你工作顺利！|Zhù nǐ gōngzuò shùnlì!|Chúc bạn công việc thuận lợi!|祝 你 工作 顺利',
      '这个问题很严重。|Zhège wèntí hěn yánzhòng.|Vấn đề này rất nghiêm trọng.|这个 问题 很 严重'
    ]),
    unit('h4_35', 'HSK 4: Tính chất (2)', 'Đẹp, sáng, đầy, đủ, giả', '✨', '#14B8A6', [
      '棒|bàng|Giỏi / Tuyệt|👍', '美丽|měilì|Mỹ lệ / Xinh đẹp|🌷', '美好|měihǎo|Tốt đẹp|🌅', '浪漫|làngmàn|Lãng mạn|🌹',
      '热闹|rènao|Náo nhiệt|🎊', '厉害|lìhai|Lợi hại / Giỏi|💥', '快速|kuàisù|Nhanh chóng|🚄', '亮|liàng|Sáng|💡',
      '光|guāng|Ánh sáng / Hết sạch|🔦', '强|qiáng|Mạnh|🦾', '空|kōng|Trống rỗng|📭', '满|mǎn|Đầy|🈵',
      '不满|bùmǎn|Bất mãn|😠', '够|gòu|Đủ|🙆', '不够|búgòu|Không đủ|🤏', '巧|qiǎo|Khéo / Trùng hợp|🧶',
      '假|jiǎ|Giả|🎭', '多样|duōyàng|Đa dạng|🌈', '适合|shìhé|Phù hợp (với)|🧩', '符合|fúhé|Khớp với / Đúng (yêu cầu)|☑️'
    ], [
      '你的中文真棒！|Nǐ de Zhōngwén zhēn bàng!|Tiếng Trung của bạn giỏi thật!|你 的 中文 真 棒',
      '这件衣服很适合你。|Zhè jiàn yīfu hěn shìhé nǐ.|Bộ này rất hợp với bạn.|这 件 衣服 很 适合 你',
      '钱不够了。|Qián búgòu le.|Không đủ tiền rồi.|钱 不够 了',
      '春节的时候很热闹。|Chūnjié de shíhou hěn rènao.|Dịp Tết rất náo nhiệt.|春节 的 时候 很 热闹'
    ]),
    unit('h4_36', 'HSK 4: Tình hình & nguyên nhân', 'Lợi hại, điều kiện, then chốt', '🧭', '#6366F1', [
      '情况|qíngkuàng|Tình hình|📋', '条件|tiáojiàn|Điều kiện|📜', '原因|yuányīn|Nguyên nhân|🔍', '困难|kùnnan|Khó khăn|🧗',
      '关键|guānjiàn|Then chốt|🔑', '重点|zhòngdiǎn|Trọng điểm|📍', '特点|tèdiǎn|Đặc điểm|⭐', '作用|zuòyòng|Tác dụng|⚙️',
      '好处|hǎochu|Lợi ích|👍', '坏处|huàichu|Tác hại|👎', '标准|biāozhǔn|Tiêu chuẩn|📏', '基础|jīchǔ|Nền tảng|🧱',
      '基本|jīběn|Cơ bản|🔤', '基本上|jīběnshang|Về cơ bản|📊', '顺序|shùnxù|Thứ tự|🔢', '部分|bùfen|Bộ phận / Phần|🧩',
      '项|xiàng|Hạng mục (lượng từ)|☑️', '实际|shíjì|Thực tế|🌍', '实际上|shíjìshàng|Trên thực tế|🧐', '真正|zhēnzhèng|Chân chính / Thật sự|💎'
    ], [
      '现在情况怎么样？|Xiànzài qíngkuàng zěnmeyàng?|Bây giờ tình hình thế nào?|现在 情况 怎么样',
      '我们要找出原因。|Wǒmen yào zhǎo chū yuányīn.|Chúng ta phải tìm ra nguyên nhân.|我们 要 找 出 原因',
      '运动对身体有好处。|Yùndòng duì shēntǐ yǒu hǎochu.|Vận động có lợi cho sức khỏe.|运动 对 身体 有 好处',
      '如果有困难，请告诉我。|Rúguǒ yǒu kùnnan, qǐng gàosu wǒ.|Nếu có khó khăn, hãy nói với tôi.|如果 有 困难 请 告诉 我'
    ]),
    unit('h4_37', 'HSK 4: Thời gian (1)', 'Mãi mãi, hiện nay, trước sau', '🕰️', '#F97316', [
      '从来|cónglái|Từ trước đến nay|🛤️', '永远|yǒngyuǎn|Mãi mãi|♾️', '往往|wǎngwǎng|Thường thường|🔁', '偶尔|ǒu\'ěr|Thỉnh thoảng (hiếm)|🎲',
      '老是|lǎoshì|Cứ luôn / Suốt ngày|🔂', '目前|mùqián|Hiện nay|📍', '眼前|yǎnqián|Trước mắt|👀', '当时|dāngshí|Lúc đó|📼',
      '将来|jiānglái|Tương lai|🔮', '今后|jīnhòu|Từ nay về sau|⏭️', '将|jiāng|Sẽ (văn viết)|➡️', '将要|jiāngyào|Sắp sẽ|🔜',
      '到来|dàolái|Đến / Tới (thời điểm)|🎇', '从此|cóngcǐ|Từ đó|🚩', '之|zhī|(trợ từ văn viết) của|📜', '之前|zhīqián|Trước khi|⏮️',
      '之后|zhīhòu|Sau khi|⏩', '之间|zhījiān|Giữa (hai bên)|↔️', '之中|zhīzhōng|Trong số|🎯', '前后|qiánhòu|Trước và sau|🔄',
      '年底|niándǐ|Cuối năm|🎄', '末|mò|Cuối (kỳ, tuần)|🔚'
    ], [
      '我从来没去过北京。|Wǒ cónglái méi qù guò Běijīng.|Tôi chưa từng đến Bắc Kinh.|我 从来 没 去 过 北京',
      '吃饭之前要洗手。|Chīfàn zhīqián yào xǐshǒu.|Trước khi ăn phải rửa tay.|吃饭 之前 要 洗手',
      '年底我们很忙。|Niándǐ wǒmen hěn máng.|Cuối năm chúng tôi rất bận.|年底 我们 很 忙',
      '你将来想做什么工作？|Nǐ jiānglái xiǎng zuò shénme gōngzuò?|Tương lai bạn muốn làm nghề gì?|你 将来 想 做 什么 工作'
    ]),
    unit('h4_38', 'HSK 4: Thời gian (2)', 'Kịp thời, mau lên, vẫn còn', '⏳', '#EF4444', [
      '及时|jíshí|Kịp thời|🚑', '赶紧|gǎnjǐn|Mau chóng / Khẩn trương|💨', '赶快|gǎnkuài|Nhanh lên|🏃', '忽然|hūrán|Bỗng nhiên|⚡',
      '暂时|zànshí|Tạm thời|⏸️', '已|yǐ|Đã (văn viết)|✔️', '仍|réng|Vẫn (văn viết)|🔄', '仍然|réngrán|Vẫn còn|🔁',
      '再次|zàicì|Lần nữa|2️⃣', '重新|chóngxīn|Làm lại từ đầu|🔃', '首先|shǒuxiān|Trước tiên|🥇', '其次|qícì|Thứ hai là / Kế đến|🥈',
      '接着|jiēzhe|Tiếp theo|➡️', '最终|zuìzhōng|Cuối cùng / Rốt cuộc|🏁', '到底|dàodǐ|Rốt cuộc (thì sao)|❓', '究竟|jiūjìng|Suy cho cùng|🧐',
      '竟然|jìngrán|Thế mà lại / Không ngờ|😲', '同时|tóngshí|Đồng thời|👯', '等到|děngdào|Đợi đến khi|⌛', '时间表|shíjiānbiǎo|Thời gian biểu|🗓️'
    ], [
      '请重新做一遍。|Qǐng chóngxīn zuò yí biàn.|Hãy làm lại một lần nữa.|请 重新 做 一 遍',
      '发现问题要及时报告。|Fāxiàn wèntí yào jíshí bàogào.|Phát hiện vấn đề phải báo cáo kịp thời.|发现 问题 要 及时 报告',
      '你到底去不去？|Nǐ dàodǐ qù bú qù?|Rốt cuộc bạn có đi không?|你 到底 去 不 去',
      '赶快起床，要迟到了！|Gǎnkuài qǐchuáng, yào chídào le!|Dậy mau, sắp muộn rồi!|赶快 起床 要 迟到 了'
    ]),
    unit('h4_39', 'HSK 4: Mức độ & ước lượng', 'Hơi, càng, ít nhất, khoảng', '📏', '#3B82F6', [
      '十分|shífēn|Vô cùng|💯', '更加|gèngjiā|Càng thêm|📈', '稍|shāo|Hơi (văn viết)|🤏', '稍微|shāowēi|Một chút / Hơi hơi|🌗',
      '尤其|yóuqí|Đặc biệt là / Nhất là|⭐', '多么|duōme|Biết bao|😮', '完全|wánquán|Hoàn toàn|🌕', '大大|dàdà|Rất nhiều / Đáng kể|🐘',
      '仅|jǐn|Chỉ (văn viết)|☝️', '仅仅|jǐnjǐn|Vỏn vẹn / Chỉ có|1️⃣', '至少|zhìshǎo|Ít nhất|🔽', '大约|dàyuē|Khoảng chừng|🌫️',
      '左右|zuǒyòu|Khoảng (trên dưới) / Hai bên|↔️', '超过|chāoguò|Vượt quá|🚀', '高于|gāoyú|Cao hơn|🔼', '低于|dīyú|Thấp hơn|⬇️',
      '差点儿|chàdiǎnr|Suýt nữa|😅', '千万|qiānwàn|Nhất thiết / Mười triệu|❗', '也许|yěxǔ|Có lẽ|🤷', '恐怕|kǒngpà|E rằng|😟'
    ], [
      '请稍微等一下。|Qǐng shāowēi děng yíxià.|Xin đợi một chút.|请 稍微 等 一下',
      '我差点儿迟到。|Wǒ chàdiǎnr chídào.|Suýt nữa tôi đến muộn.|我 差点儿 迟到',
      '他三十岁左右。|Tā sān shí suì zuǒyòu.|Anh ấy khoảng 30 tuổi.|他 三 十 岁 左右',
      '千万别忘了！|Qiānwàn bié wàng le!|Nhất định đừng quên!|千万 别 忘 了'
    ]),
    unit('h4_40', 'HSK 4: Liên từ câu ghép', 'Không những, dù cho, vì thế', '🔗', '#1FA99A', [
      '不仅|bùjǐn|Không chỉ|➕', '不光|bùguāng|Không riêng gì|🔆', '不管|bùguǎn|Bất kể|🤷', '不论|búlùn|Cho dù / Bất luận|⚖️',
      '无论|wúlùn|Dù cho / Bất cứ|🌀', '不过|búguò|Tuy nhiên / Có điều|↩️', '并|bìng|Và / Hoàn toàn (không)|🔗', '并且|bìngqiě|Đồng thời / Và còn|➕',
      '而|ér|Mà / Còn|🔀', '然而|rán\'ér|Song / Thế nhưng (văn viết)|🌓', '却|què|Lại (trái ý)|🔄', '否则|fǒuzé|Nếu không thì|⚠️',
      '即使|jíshǐ|Dù cho (đi nữa)|☔', '尽管|jǐnguǎn|Mặc dù / Cứ việc|🌧️', '既|jì|Vừa… (vừa…) / Đã|2️⃣', '既然|jìrán|Đã… thì|👉',
      '要是|yàoshi|Nếu mà|❔', '因此|yīncǐ|Do đó|➡️', '由于|yóuyú|Do / Bởi vì (văn viết)|🧾', '于是|yúshì|Thế là|⏭️'
    ], [
      '要是下雨，我们就不去了。|Yàoshi xiàyǔ, wǒmen jiù bú qù le.|Nếu trời mưa thì chúng tôi không đi nữa.|要是 下雨 我们 就 不 去 了',
      '无论多忙，我都学习中文。|Wúlùn duō máng, wǒ dōu xuéxí Zhōngwén.|Dù bận thế nào tôi cũng học tiếng Trung.|无论 多 忙 我 都 学习 中文',
      '快走，否则会迟到。|Kuài zǒu, fǒuzé huì chídào.|Đi nhanh lên, nếu không sẽ muộn.|快 走 否则 会 迟到',
      '他不仅会说，并且会写。|Tā bùjǐn huì shuō, bìngqiě huì xiě.|Anh ấy không chỉ biết nói mà còn biết viết.|他 不仅 会 说 并且 会 写'
    ]),
    unit('h4_41', 'HSK 4: Giới từ & cách nối', 'Theo, đối với, thông qua, ngoài ra', '🧩', '#0EA5E9', [
      '按|àn|Ấn / Theo|👇', '按照|ànzhào|Dựa theo|📋', '对于|duìyú|Đối với|🎯', '随着|suízhe|Cùng với (sự thay đổi)|🌊',
      '通|tōng|Thông / Thông suốt|🛣️', '通过|tōngguò|Thông qua / Vượt qua|✅', '由|yóu|Do (ai làm)|👤', '连|lián|Ngay cả / Liền|🔗',
      '与|yǔ|Và / Với (văn viết)|🤝', '自|zì|Tự / Từ|🚩', '当|dāng|Khi / Làm (nghề)|👮', '作为|zuòwéi|Với tư cách là|🎩',
      '此|cǐ|Này (văn viết)|👇', '此次|cǐcì|Lần này|📅', '此外|cǐwài|Ngoài ra (thêm vào)|➕', '另|lìng|Khác / Riêng|↪️',
      '另外|lìngwài|Ngoài ra / Khác|🔀', '其中|qízhōng|Trong đó|🔎', '从中|cóngzhōng|Từ trong đó|🎣', '内|nèi|Trong / Nội|📥',
      '以内|yǐnèi|Trong vòng|⭕'
    ], [
      '请按这个按钮。|Qǐng àn zhège ànniǔ.|Hãy ấn nút này.|请 按 这个 按钮',
      '他通过了考试。|Tā tōngguò le kǎoshì.|Anh ấy đã thi đỗ.|他 通过 了 考试',
      '我想当老师。|Wǒ xiǎng dāng lǎoshī.|Tôi muốn làm giáo viên.|我 想 当 老师',
      '请按照顺序做。|Qǐng ànzhào shùnxù zuò.|Hãy làm theo thứ tự.|请 按照 顺序 做'
    ]),
    unit('h4_42', 'HSK 4: Phó từ & ngữ khí', 'Vốn dĩ, đành phải, lẽ nào', '🎙️', '#8B5CF6', [
      '本来|běnlái|Vốn dĩ|🌱', '原来|yuánlái|Hóa ra / Ban đầu|💡', '难道|nándào|Lẽ nào|😮', '只好|zhǐhǎo|Đành phải|😔',
      '不得不|bùdébù|Không thể không|😣', '不必|búbì|Không cần thiết|🙅', '不便|búbiàn|Bất tiện|🚷', '不断|búduàn|Không ngừng|🔄',
      '不如|bùrú|Không bằng|📉', '就是|jiùshì|Chính là / Đúng thế|👉', '再说|zàishuō|Vả lại / Để sau hãy nói|💬', '可惜|kěxī|Đáng tiếc|😿',
      '实在|shízài|Thật sự / Thực tế là|🙏', '甚至|shènzhì|Thậm chí|😯', '是否|shìfǒu|Có hay không|❔', '能否|néngfǒu|Có thể hay không|❓',
      '能够|nénggòu|Có khả năng|💪', '敢|gǎn|Dám|🦁', '好好|hǎohǎo|Cẩn thận / Cho tử tế|🌟', '随便|suíbiàn|Tùy ý|🎈',
      '专门|zhuānmén|Chuyên / Riêng cho|🛠️', '正好|zhènghǎo|Vừa đúng lúc|🎯'
    ], [
      '原来是你！|Yuánlái shì nǐ!|Hóa ra là bạn!|原来 是 你',
      '请随便坐。|Qǐng suíbiàn zuò.|Mời ngồi tự nhiên.|请 随便 坐',
      '你要好好休息。|Nǐ yào hǎohǎo xiūxi.|Bạn phải nghỉ ngơi cho tử tế.|你 要 好好 休息',
      '没有车，我只好走路。|Méiyǒu chē, wǒ zhǐhǎo zǒulù.|Không có xe, tôi đành phải đi bộ.|没有 车 我 只好 走路'
    ]),
    unit('h4_43', 'HSK 4: Tổng thể & thành phần', 'Các, bất kỳ, cả, nhóm, đáng giá', '🧮', '#F59E0B', [
      '各|gè|Các / Mỗi|🔹', '各个|gègè|Từng cái một|🔘', '各位|gèwèi|Các vị|🙇', '各种|gèzhǒng|Các loại|🌈',
      '任何|rènhé|Bất kỳ|🃏', '整|zhěng|Cả / Tròn / Chẵn|🌕', '整个|zhěnggè|Toàn bộ (cả cái)|🍎', '全|quán|Toàn / Đủ|💯',
      '全都|quándōu|Đều hết cả|👥', '共|gòng|Tổng cộng / Chung|➕', '共同|gòngtóng|Cùng chung|🤝', '组|zǔ|Tổ / Nhóm|👨‍👩‍👧‍👦',
      '小组|xiǎozǔ|Nhóm nhỏ|👥', '人员|rényuán|Nhân sự / Nhân viên|🧑‍💼', '者|zhě|Người (hậu tố)|🧑', '无|wú|Không có (văn viết)|⭕',
      '无法|wúfǎ|Không có cách nào|🚧', '值|zhí|Đáng (giá) / Trị giá|💎', '值得|zhíde|Xứng đáng|🏅', '便于|biànyú|Tiện cho việc|👌',
      '面对|miànduì|Đối mặt|🪞', '待|dài|Đối đãi / Chờ|⏲️', '现有|xiànyǒu|Hiện có|📦', '有着|yǒuzhe|Có (mang đặc điểm)|🏷️'
    ], [
      '各位同事，早上好！|Gèwèi tóngshì, zǎoshang hǎo!|Chào buổi sáng các đồng nghiệp!|各位 同事 早上 好',
      '如果有任何问题，请告诉我。|Rúguǒ yǒu rènhé wèntí, qǐng gàosu wǒ.|Nếu có bất kỳ vấn đề gì, hãy nói với tôi.|如果 有 任何 问题 请 告诉 我',
      '我们小组有五个人。|Wǒmen xiǎozǔ yǒu wǔ gè rén.|Nhóm chúng tôi có năm người.|我们 小组 有 五 个 人',
      '这本书很值得看。|Zhè běn shū hěn zhíde kàn.|Quyển sách này rất đáng đọc.|这 本 书 很 值得 看'
    ])
  ]);
})();
