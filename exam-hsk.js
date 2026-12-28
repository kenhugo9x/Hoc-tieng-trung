/* ===== ĐỀ THI THỬ HSK (tự soạn theo khung đề, KHÔNG chép đề thật) =====
 * HSK 1 khung 3.0 (thi từ 13/12/2026): Nghe 20 câu (chọn hình theo cụm từ, chọn câu trả lời, hội thoại–hình, câu ngắn), Đọc 20 câu (câu–hình, hỏi–đáp, điền từ, câu hỏi ★). Không còn câu đúng/sai.
 * Khung lấy từ các trang luyện thi trích đề mẫu CTI, chưa đối chiếu được bản gốc. 5 câu mỗi phần và mức đạt 120/200 là theo các trang đó. Từ vựng: đề cương HSK 11/2025, cấp 1.
 * Chuỗi 'chữ Hán|pinyin|nghĩa'. Hình minh họa dùng emoji cho nhẹ. MP3: audio/ex/<mã đề>-<phần>.mp3 (mỗi câu đọc 2 lần). */
window.EXAMS = window.EXAMS || [];
EXAMS.push({
  id: 'hsk1', lang: 'zh', kind: 'hsk', title: 'HSK 1 (3.0) — Đề 1', sub: '40 câu • 35 phút • 200 điểm, đạt từ 120', max: 200, pass: 120,
  units: [{
    id: 'full', ico: '📝', name: 'Cả đề (Nghe + Đọc)', secs: [
      { name: 'Nghe', key: 'l', min: 15, max: 100, parts: [
        { h: 'Phần 1 (câu 1–5)', d: 'Nghe cụm từ, chọn hình đúng. Mỗi câu đọc 2 lần.', audio: 'hsk1-l1', type: 'pic', qs: [
          { say: '看书|kàn shū|đọc sách', o: ['📺', '📖', '🎵'], a: 1 },
          { say: '喝茶|hē chá|uống trà', o: ['🍵', '🍚', '🍎'], a: 0 },
          { say: '坐飞机|zuò fēijī|đi máy bay', o: ['🚲', '🚕', '✈️'], a: 2 },
          { say: '三个苹果|sān gè píngguǒ|ba quả táo', o: ['🍎', '🍎🍎🍎', '🍎🍎'], a: 1 },
          { say: '下雨|xià yǔ|trời mưa', o: ['☀️', '❄️', '🌧️'], a: 2 }] },
        { h: 'Phần 2 (câu 6–10)', d: 'Nghe câu hỏi, chọn câu trả lời đúng.', audio: 'hsk1-l2', type: 'mcq', qs: [
          { say: '你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?', o: ['我叫李月。|Wǒ jiào Lǐ Yuè.|Tôi tên Lý Nguyệt.', '我二十岁。|Wǒ èrshí suì.|Tôi 20 tuổi.', '我很好。|Wǒ hěn hǎo.|Tôi khỏe.'], a: 0 },
          { say: '现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?', o: ['星期三。|Xīngqīsān.|Thứ Tư.', '三块。|Sān kuài.|3 tệ.', '三点十分。|Sān diǎn shí fēn.|3 giờ 10 phút.'], a: 2 },
          { say: '你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Bạn làm việc ở đâu?', o: ['我坐车去。|Wǒ zuò chē qù.|Tôi đi xe.', '我在医院工作。|Wǒ zài yīyuàn gōngzuò.|Tôi làm việc ở bệnh viện.', '我喜欢工作。|Wǒ xǐhuan gōngzuò.|Tôi thích làm việc.'], a: 1 },
          { say: '你想喝什么？|Nǐ xiǎng hē shénme?|Bạn muốn uống gì?', o: ['我不吃。|Wǒ bù chī.|Tôi không ăn.', '我想喝水。|Wǒ xiǎng hē shuǐ.|Tôi muốn uống nước.', '在桌子上。|Zài zhuōzi shang.|Ở trên bàn.'], a: 1 },
          { say: '他是谁？|Tā shì shéi?|Anh ấy là ai?', o: ['他是我哥哥。|Tā shì wǒ gēge.|Anh ấy là anh trai tôi.', '他在家。|Tā zài jiā.|Anh ấy ở nhà.', '他很好。|Tā hěn hǎo.|Anh ấy khỏe.'], a: 0 }] },
        { h: 'Phần 3 (câu 11–15)', d: 'Nghe đoạn đối thoại, chọn hình A–F phù hợp. Có 1 hình thừa.', audio: 'hsk1-l3', type: 'match', big: true, opts: ['📺', '👗', '🐱', '☕', '🏥', '🍚'], qs: [
          { say: '女：你喜欢小猫吗？男：很喜欢，我家有小猫。|Nǚ: Nǐ xǐhuan xiǎo māo ma? Nán: Hěn xǐhuan, wǒ jiā yǒu xiǎo māo.|Nữ: Bạn thích mèo con không? Nam: Rất thích, nhà tôi có mèo con.', a: 2 },
          { say: '男：你想吃什么？女：我想吃米饭。|Nán: Nǐ xiǎng chī shénme? Nǚ: Wǒ xiǎng chī mǐfàn.|Nam: Bạn muốn ăn gì? Nữ: Tôi muốn ăn cơm.', a: 5 },
          { say: '女：你去哪儿？男：我去医院看医生。|Nǚ: Nǐ qù nǎr? Nán: Wǒ qù yīyuàn kàn yīshēng.|Nữ: Bạn đi đâu? Nam: Tôi đến bệnh viện khám bác sĩ.', a: 4 },
          { say: '男：他在做什么？女：他在看电视。|Nán: Tā zài zuò shénme? Nǚ: Tā zài kàn diànshì.|Nam: Anh ấy đang làm gì? Nữ: Anh ấy đang xem tivi.', a: 0 },
          { say: '男：这衣服很漂亮，新买的吗？女：是，我昨天买的。|Nán: Zhè yīfu hěn piàoliang, xīn mǎi de ma? Nǚ: Shì, wǒ zuótiān mǎi de.|Nam: Bộ đồ này đẹp quá, mới mua à? Nữ: Vâng, tôi mua hôm qua.', a: 1 }] },
        { h: 'Phần 4 (câu 16–20)', d: 'Nghe câu nói và câu hỏi, chọn đáp án đúng.', audio: 'hsk1-l4', type: 'mcq', qs: [
          { say: '我叫李月，今年二十岁，我是学生。问：李月今年多大？|Wǒ jiào Lǐ Yuè, jīnnián èrshí suì, wǒ shì xuéshēng. Wèn: Lǐ Yuè jīnnián duō dà?|Tôi tên Lý Nguyệt, năm nay 20 tuổi, tôi là học sinh. Hỏi: Lý Nguyệt năm nay bao nhiêu tuổi?', o: ['十二岁|shí’èr suì|12 tuổi', '二十岁|èrshí suì|20 tuổi', '二十二岁|èrshí’èr suì|22 tuổi'], a: 1 },
          { say: '昨天是星期三，我和同学去看电影了。问：他们什么时候去看电影的？|Zuótiān shì xīngqīsān, wǒ hé tóngxué qù kàn diànyǐng le. Wèn: Tāmen shénme shíhou qù kàn diànyǐng de?|Hôm qua là thứ Tư, tôi và bạn học đi xem phim. Hỏi: Họ đi xem phim khi nào?', o: ['昨天|zuótiān|hôm qua', '今天|jīntiān|hôm nay', '明天|míngtiān|ngày mai'], a: 0 },
          { say: '王老师不在学校，他在饭店吃饭。问：王老师在哪儿？|Wáng lǎoshī bú zài xuéxiào, tā zài fàndiàn chī fàn. Wèn: Wáng lǎoshī zài nǎr?|Thầy Vương không ở trường, thầy đang ăn ở nhà hàng. Hỏi: Thầy Vương ở đâu?', o: ['学校|xuéxiào|trường học', '医院|yīyuàn|bệnh viện', '饭店|fàndiàn|nhà hàng'], a: 2 },
          { say: '这些苹果很大，八块钱。问：苹果多少钱？|Zhèxiē píngguǒ hěn dà, bā kuài qián. Wèn: Píngguǒ duōshao qián?|Những quả táo này rất to, 8 tệ. Hỏi: Táo bao nhiêu tiền?', o: ['六块|liù kuài|6 tệ', '八块|bā kuài|8 tệ', '十块|shí kuài|10 tệ'], a: 1 },
          { say: '我会说汉语，不会写汉字。问：他会什么？|Wǒ huì shuō Hànyǔ, bú huì xiě Hànzì. Wèn: Tā huì shénme?|Tôi biết nói tiếng Trung, không biết viết chữ Hán. Hỏi: Anh ấy biết gì?', o: ['写汉字|xiě Hànzì|viết chữ Hán', '做菜|zuò cài|nấu ăn', '说汉语|shuō Hànyǔ|nói tiếng Trung'], a: 2 }] }] },
      { name: 'Đọc', key: 'r', min: 20, max: 100, parts: [
        { h: 'Phần 1 (câu 21–25)', d: 'Chọn hình A–F hợp với câu. Có 1 hình thừa.', type: 'match', big: true, opts: ['🍵', '👩‍🏫', '🛍️', '🐶', '☀️', '📞'], qs: [
          { z: '今天天气很好。|Jīntiān tiānqì hěn hǎo.|Hôm nay thời tiết rất đẹp.', a: 4 },
          { z: '她是我们的汉语老师。|Tā shì wǒmen de Hànyǔ lǎoshī.|Cô ấy là giáo viên tiếng Trung của chúng tôi.', a: 1 },
          { z: '请喝茶。|Qǐng hē chá.|Mời uống trà.', a: 0 },
          { z: '我在给爸爸打电话。|Wǒ zài gěi bàba dǎ diànhuà.|Tôi đang gọi điện cho bố.', a: 5 },
          { z: '妈妈去商店买东西。|Māma qù shāngdiàn mǎi dōngxi.|Mẹ đi cửa hàng mua đồ.', a: 2 }] },
        { h: 'Phần 2 (câu 26–30)', d: 'Chọn câu trả lời A–F cho mỗi câu hỏi. Có 1 câu thừa.', type: 'match', opts: ['不认识。|Bú rènshi.|Không quen.', '十点二十分。|Shí diǎn èrshí fēn.|10 giờ 20 phút.', '三十块。|Sānshí kuài.|30 tệ.', '中国人。|Zhōngguó rén.|Người Trung Quốc.', '李先生。|Lǐ xiānsheng.|Ông Lý.', '坐出租车。|Zuò chūzūchē.|Đi taxi.'], qs: [
          { z: '他是哪国人？|Tā shì nǎ guó rén?|Anh ấy là người nước nào?', a: 3 },
          { z: '你怎么去医院？|Nǐ zěnme qù yīyuàn?|Bạn đến bệnh viện bằng cách nào?', a: 5 },
          { z: '现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?', a: 1 },
          { z: '你认识那个人吗？|Nǐ rènshi nàge rén ma?|Bạn quen người kia không?', a: 0 },
          { z: '谁是你们的老师？|Shéi shì nǐmen de lǎoshī?|Ai là giáo viên của các bạn?', a: 4 }] },
        { h: 'Phần 3 (câu 31–35)', d: 'Chọn từ A–F điền vào chỗ trống. Có 1 từ thừa.', type: 'match', opts: ['名字|míngzi|tên', '外边|wàibian|bên ngoài', '高兴|gāoxìng|vui', '月|yuè|tháng', '写|xiě|viết', '一点儿|yìdiǎnr|một chút'], qs: [
          { z: '你叫什么（ ）？|Nǐ jiào shénme ( )?|Bạn tên là gì?', a: 0 },
          { z: '认识你很（ ）。|Rènshi nǐ hěn ( ).|Rất vui được quen bạn.', a: 2 },
          { z: '商店在学校（ ）。|Shāngdiàn zài xuéxiào ( ).|Cửa hàng ở bên ngoài trường học.', a: 1 },
          { z: '今天是八（ ）十九日。|Jīntiān shì bā ( ) shíjiǔ rì.|Hôm nay là ngày 19 tháng 8.', a: 3 },
          { z: '男：你想喝什么？女：我想喝（ ）水。|Nán: Nǐ xiǎng hē shénme? Nǚ: Wǒ xiǎng hē ( ) shuǐ.|Nam: Bạn muốn uống gì? Nữ: Tôi muốn uống một chút nước.', a: 5 }] },
        { h: 'Phần 4 (câu 36–40)', d: 'Đọc câu rồi chọn đáp án cho câu hỏi có dấu ★.', type: 'mcq', qs: [
          { z: '小月今天很忙，没有时间吃午饭。★ 小月今天怎么了？|Xiǎoyuè jīntiān hěn máng, méiyǒu shíjiān chī wǔfàn. ★ Xiǎoyuè jīntiān zěnme le?|Hôm nay Tiểu Nguyệt rất bận, không có thời gian ăn trưa. ★ Hôm nay Tiểu Nguyệt thế nào?', o: ['很高兴|hěn gāoxìng|rất vui', '没吃午饭|méi chī wǔfàn|chưa ăn trưa', '不工作|bù gōngzuò|không làm việc'], a: 1 },
          { z: '这是我家：爸爸、妈妈、哥哥和我。★ 他家有几个人？|Zhè shì wǒ jiā: bàba, māma, gēge hé wǒ. ★ Tā jiā yǒu jǐ gè rén?|Đây là gia đình tôi: bố, mẹ, anh trai và tôi. ★ Nhà bạn ấy có mấy người?', o: ['三个|sān gè|3 người', '四个|sì gè|4 người', '五个|wǔ gè|5 người'], a: 1 },
          { z: '这本书是我朋友的，不是我的。★ 书是谁的？|Zhè běn shū shì wǒ péngyou de, bú shì wǒ de. ★ Shū shì shéi de?|Quyển sách này của bạn tôi, không phải của tôi. ★ Sách của ai?', o: ['他的|tā de|của người nói', '老师的|lǎoshī de|của giáo viên', '朋友的|péngyou de|của người bạn'], a: 2 },
          { z: '昨天很冷，今天不冷。★ 今天天气怎么样？|Zuótiān hěn lěng, jīntiān bù lěng. ★ Jīntiān tiānqì zěnmeyàng?|Hôm qua rất lạnh, hôm nay không lạnh. ★ Thời tiết hôm nay thế nào?', o: ['不冷|bù lěng|không lạnh', '很冷|hěn lěng|rất lạnh', '下雨|xià yǔ|trời mưa'], a: 0 },
          { z: '我七点起床，八点去学校。★ 他几点去学校？|Wǒ qī diǎn qǐchuáng, bā diǎn qù xuéxiào. ★ Tā jǐ diǎn qù xuéxiào?|Tôi dậy lúc 7 giờ, 8 giờ đến trường. ★ Bạn ấy đến trường lúc mấy giờ?', o: ['七点|qī diǎn|7 giờ', '七点半|qī diǎn bàn|7 giờ rưỡi', '八点|bā diǎn|8 giờ'], a: 2 }] }] }]
  }]
});
