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
