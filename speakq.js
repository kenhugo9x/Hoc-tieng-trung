/* ===== LUYỆN NÓI THEO CHỦ ĐỀ: app hỏi, người dùng bật mic trả lời theo gợi ý, app chấm thanh điệu rồi giải thích trật tự câu =====
 * Thêm câu hỏi mới: thêm dòng sq('mã chặng', 'câu hỏi|pinyin|nghĩa', 'gợi ý tiếng Việt', 'câu trả lời|pinyin|nghĩa', 'chữ~pinyin~vai trò;…', 'mẹo ngữ pháp')
 * Câu hỏi của chặng nào chỉ hiện khi chặng đó đã được mở. */
(function () {
  'use strict';
  const { $, esc, shuffle, S } = H;
  const SQ = [];
  const sq = (u, q, hint, a, toks, tip) => {
    const [qz, qp, qv] = q.split('|'), [az, ap, av] = a.split('|');
    SQ.push({ u, qz, qp, qv, hint, az, ap, av, tip, toks: toks.split(';').map(t => { const [z, p, r] = t.split('~'); return { z, p, r }; }) });
  };
  /* u1 Chào hỏi */
  sq('u1', '你好吗？|Nǐ hǎo ma?|Bạn khỏe không?', 'Tôi rất khỏe, cảm ơn.', '我很好，谢谢。|Wǒ hěn hǎo, xièxie.|Tôi rất khỏe, cảm ơn.', '我~wǒ~Chủ ngữ;很~hěn~Phó từ mức độ;好~hǎo~Tính từ;谢谢~xièxie~Cảm ơn', 'Tính từ làm vị ngữ đứng sau 很, KHÔNG dùng 是. Nói 我很好, không nói 我是好.');
  sq('u1', '谢谢你！|Xièxie nǐ!|Cảm ơn bạn!', 'Không có gì, tạm biệt!', '不客气，再见！|Bú kèqi, zàijiàn!|Không có gì, tạm biệt!', '不客气~bú kèqi~Đáp lời cảm ơn;再见~zàijiàn~Tạm biệt', 'Đáp lại lời cảm ơn bằng 不客气 (không cần chủ ngữ). 不 trước thanh 4 đọc là bú.');
  sq('u1', '早上好！|Zǎoshang hǎo!|Chào buổi sáng!', 'Chào buổi sáng, bạn khỏe không?', '早上好，你好吗？|Zǎoshang hǎo, nǐ hǎo ma?|Chào buổi sáng, bạn khỏe không?', '早上好~zǎoshang hǎo~Lời chào;你~nǐ~Chủ ngữ;好~hǎo~Tính từ;吗~ma~Trợ từ nghi vấn', '吗 đứng CUỐI câu để biến câu kể thành câu hỏi, không cần đảo trật tự từ.');
  /* u2 Làm quen */
  sq('u2', '你叫什么名字？|Nǐ jiào shénme míngzi?|Bạn tên là gì?', 'Tôi tên là A Minh.', '我叫阿明。|Wǒ jiào Āmíng.|Tôi tên là A Minh.', '我~wǒ~Chủ ngữ;叫~jiào~Động từ (tên là);阿明~Āmíng~Tên', 'Câu hỏi có 什么 thì câu trả lời đặt thông tin vào đúng chỗ của 什么: 你叫什么 → 我叫阿明.');
  sq('u2', '你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?', 'Tôi là người Việt Nam.', '我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.', '我~wǒ~Chủ ngữ;是~shì~Động từ là;越南人~Yuènán rén~Danh từ', '是 nối hai danh từ: A 是 B. Quốc tịch = tên nước + 人.');
  sq('u2', '你做什么工作？|Nǐ zuò shénme gōngzuò?|Bạn làm nghề gì?', 'Tôi là công nhân.', '我是工人。|Wǒ shì gōngrén.|Tôi là công nhân.', '我~wǒ~Chủ ngữ;是~shì~Động từ là;工人~gōngrén~Danh từ nghề nghiệp', 'Nghề nghiệp cũng dùng 是: 我是工人.');
  /* u3 Số đếm */
  sq('u3', '你今年多大？|Nǐ jīnnián duō dà?|Bạn năm nay bao nhiêu tuổi?', 'Năm nay tôi 25 tuổi.', '我今年二十五岁。|Wǒ jīnnián èrshíwǔ suì.|Năm nay tôi 25 tuổi.', '我~wǒ~Chủ ngữ;今年~jīnnián~Thời gian;二十五~èrshíwǔ~Số;岁~suì~Lượng từ tuổi', 'Từ chỉ thời gian (今年) đứng TRƯỚC vị ngữ. Nói tuổi: số + 岁, không cần động từ 是.');
  sq('u3', '这个多少钱？|Zhège duōshao qián?|Cái này bao nhiêu tiền?', 'Cái này 50 tệ.', '这个五十块。|Zhège wǔshí kuài.|Cái này 50 tệ.', '这个~zhège~Chủ thể;五十~wǔshí~Số;块~kuài~Đơn vị tiền', 'Giá tiền: số + 块. Câu giá cả không cần động từ.');
  sq('u3', '一共多少人？|Yígòng duōshao rén?|Tổng cộng bao nhiêu người?', 'Tổng cộng mười người.', '一共十个人。|Yígòng shí ge rén.|Tổng cộng mười người.', '一共~yígòng~Phó từ tổng cộng;十~shí~Số;个~ge~Lượng từ;人~rén~Danh từ', 'Thứ tự: Số + Lượng từ + Danh từ (十个人). Phó từ 一共 đứng trước cụm số lượng.');
  /* u4 Ăn uống */
  sq('u4', '你想吃什么？|Nǐ xiǎng chī shénme?|Bạn muốn ăn gì?', 'Tôi muốn ăn mì.', '我想吃面条。|Wǒ xiǎng chī miàntiáo.|Tôi muốn ăn mì.', '我~wǒ~Chủ ngữ;想~xiǎng~Muốn;吃~chī~Động từ;面条~miàntiáo~Tân ngữ', '想 + động từ = muốn làm gì. Tân ngữ đứng SAU động từ: 吃面条.');
  sq('u4', '你喝什么？|Nǐ hē shénme?|Bạn uống gì?', 'Tôi uống một ly trà.', '我喝一杯茶。|Wǒ hē yì bēi chá.|Tôi uống một ly trà.', '我~wǒ~Chủ ngữ;喝~hē~Động từ;一~yì~Số;杯~bēi~Lượng từ;茶~chá~Tân ngữ', 'Số + Lượng từ đứng TRƯỚC danh từ: 一杯茶 (một ly trà).');
  sq('u4', '辣不辣？|Là bu là?|Có cay không?', 'Không cay lắm.', '不太辣。|Bú tài là.|Không cay lắm.', '不~bú~Phủ định;太~tài~Phó từ mức độ;辣~là~Tính từ', '不太 + tính từ = không … lắm. Phủ định 不 đứng trước 太.');
  /* u5 Gia đình */
  sq('u5', '你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?', 'Nhà tôi có năm người.', '我家有五口人。|Wǒ jiā yǒu wǔ kǒu rén.|Nhà tôi có năm người.', '我家~wǒ jiā~Chủ ngữ;有~yǒu~Động từ có;五~wǔ~Số;口~kǒu~Lượng từ;人~rén~Danh từ', 'Đếm người trong gia đình dùng lượng từ 口: 五口人. Thứ tự: 有 + Số + Lượng từ + Danh từ.');
  sq('u5', '你有兄弟姐妹吗？|Nǐ yǒu xiōngdì jiěmèi ma?|Bạn có anh chị em không?', 'Tôi có một người chị gái.', '我有一个姐姐。|Wǒ yǒu yí ge jiějie.|Tôi có một người chị gái.', '我~wǒ~Chủ ngữ;有~yǒu~Động từ có;一个~yí ge~Số + lượng từ;姐姐~jiějie~Tân ngữ', 'Thứ tự: 有 + Số + Lượng từ + Danh từ. 一 trước thanh 4 đọc yí.');
  sq('u5', '你爸爸做什么工作？|Nǐ bàba zuò shénme gōngzuò?|Bố bạn làm nghề gì?', 'Bố tôi là công nhân.', '我爸爸是工人。|Wǒ bàba shì gōngrén.|Bố tôi là công nhân.', '我爸爸~wǒ bàba~Chủ ngữ;是~shì~Động từ là;工人~gōngrén~Danh từ nghề nghiệp', 'Với người thân thường bỏ 的: 我爸爸 (không cần 我的爸爸).');
  /* u6 Thời gian */
  sq('u6', '现在几点？|Xiànzài jǐ diǎn?|Bây giờ mấy giờ?', 'Bây giờ là tám giờ rưỡi.', '现在八点半。|Xiànzài bā diǎn bàn.|Bây giờ là tám giờ rưỡi.', '现在~xiànzài~Thời gian;八点~bā diǎn~Giờ;半~bàn~Rưỡi', 'Giờ: số + 点; rưỡi: 半 đứng SAU 点.');
  sq('u6', '你几点上班？|Nǐ jǐ diǎn shàngbān?|Bạn mấy giờ đi làm?', 'Tôi đi làm lúc 8 giờ.', '我八点上班。|Wǒ bā diǎn shàngbān.|Tôi đi làm lúc 8 giờ.', '我~wǒ~Chủ ngữ;八点~bā diǎn~Thời gian;上班~shàngbān~Động từ', 'Từ chỉ thời gian đứng TRƯỚC động từ (người Việt hay đặt ở cuối câu). Nói 我八点上班, không nói 我上班八点.');
  sq('u6', '今天星期几？|Jīntiān xīngqī jǐ?|Hôm nay thứ mấy?', 'Hôm nay là thứ Sáu.', '今天星期五。|Jīntiān xīngqīwǔ.|Hôm nay là thứ Sáu.', '今天~jīntiān~Thời gian;星期五~xīngqīwǔ~Thứ Sáu', 'Thứ trong tuần = 星期 + số. Câu này không cần động từ 是.');
  /* u7 Công ty */
  sq('u7', '你在哪个部门？|Nǐ zài nǎge bùmén?|Bạn ở bộ phận nào?', 'Tôi ở bộ phận sản xuất.', '我在生产部门。|Wǒ zài shēngchǎn bùmén.|Tôi ở bộ phận sản xuất.', '我~wǒ~Chủ ngữ;在~zài~Ở;生产~shēngchǎn~Sản xuất;部门~bùmén~Bộ phận', '在 + nơi chốn/bộ phận = ở đâu.');
  sq('u7', '今天要加班吗？|Jīntiān yào jiābān ma?|Hôm nay có phải tăng ca không?', 'Hôm nay phải tăng ca.', '今天要加班。|Jīntiān yào jiābān.|Hôm nay phải tăng ca.', '今天~jīntiān~Thời gian;要~yào~Phải;加班~jiābān~Động từ', 'Trả lời câu có 吗 bằng cách lặp lại động từ, KHÔNG cần 是/对. Thời gian đứng đầu câu.');
  sq('u7', '经理在哪儿？|Jīnglǐ zài nǎr?|Quản lý ở đâu?', 'Quản lý ở văn phòng.', '经理在办公室。|Jīnglǐ zài bàngōngshì.|Quản lý ở văn phòng.', '经理~jīnglǐ~Chủ ngữ;在~zài~Ở;办公室~bàngōngshì~Nơi chốn', 'Thứ tự: Chủ thể + 在 + nơi chốn.');
  /* u8 Công xưởng 1 */
  sq('u8', '机器怎么了？|Jīqì zěnme le?|Máy bị sao vậy?', 'Máy hỏng rồi.', '机器坏了。|Jīqì huài le.|Máy hỏng rồi.', '机器~jīqì~Chủ ngữ;坏~huài~Hỏng;了~le~Trợ từ trạng thái mới', '了 ở cuối câu báo trạng thái mới đã xảy ra: máy đã hỏng.');
  sq('u8', '你有螺丝刀吗？|Nǐ yǒu luósīdāo ma?|Bạn có tua vít không?', 'Tôi không có tua vít.', '我没有螺丝刀。|Wǒ méi yǒu luósīdāo.|Tôi không có tua vít.', '我~wǒ~Chủ ngữ;没有~méi yǒu~Không có;螺丝刀~luósīdāo~Tân ngữ', 'Phủ định của 有 là 没有, KHÔNG nói 不有.');
  sq('u8', '谁来修？|Shéi lái xiū?|Ai đến sửa?', 'Để tôi sửa.', '我来修。|Wǒ lái xiū.|Để tôi sửa.', '我~wǒ~Chủ ngữ;来~lái~Để (chủ động);修~xiū~Sửa', '来 + động từ = để tôi làm (chủ động nhận việc).');
  /* u9 Công xưởng 2 */
  sq('u9', '你戴安全帽了吗？|Nǐ dài ānquánmào le ma?|Bạn đội mũ bảo hộ chưa?', 'Tôi đội rồi.', '我戴了。|Wǒ dài le.|Tôi đội rồi.', '我~wǒ~Chủ ngữ;戴~dài~Động từ đội;了~le~Đã xong', '了 sau động từ báo hành động đã hoàn thành. Trả lời ngắn bằng cách lặp lại động từ.');
  sq('u9', '可以碰这个开关吗？|Kěyǐ pèng zhège kāiguān ma?|Có được chạm vào công tắc này không?', 'Không được, rất nguy hiểm!', '不可以，很危险！|Bù kěyǐ, hěn wēixiǎn!|Không được, rất nguy hiểm!', '不~bù~Phủ định;可以~kěyǐ~Được phép;很~hěn~Phó từ mức độ;危险~wēixiǎn~Nguy hiểm', '不可以 = không được phép. Tính từ 危险 đứng sau 很.');
  sq('u9', '电源关了吗？|Diànyuán guān le ma?|Nguồn điện tắt chưa?', 'Nguồn điện tắt rồi.', '电源关了。|Diànyuán guān le.|Nguồn điện tắt rồi.', '电源~diànyuán~Chủ đề;关~guān~Tắt;了~le~Đã xong', 'Đối tượng (电源) đặt lên đầu làm chủ đề: 电源关了 = nguồn điện đã tắt. Rất tự nhiên trong tiếng Trung.');
  /* u10 Mua sắm */
  sq('u10', '你要买什么？|Nǐ yào mǎi shénme?|Bạn muốn mua gì?', 'Tôi muốn mua một cái áo.', '我要买一件衣服。|Wǒ yào mǎi yí jiàn yīfu.|Tôi muốn mua một cái áo.', '我~wǒ~Chủ ngữ;要~yào~Muốn;买~mǎi~Động từ;一件~yí jiàn~Số + lượng từ;衣服~yīfu~Tân ngữ', 'Lượng từ 件 dùng cho quần áo: 一件衣服. Thứ tự: Số + Lượng từ + Danh từ.');
  sq('u10', '可以便宜一点吗？|Kěyǐ piányi yìdiǎn ma?|Rẻ hơn một chút được không?', 'Được, 80 tệ.', '可以，八十块。|Kěyǐ, bāshí kuài.|Được, 80 tệ.', '可以~kěyǐ~Được;八十~bāshí~Số;块~kuài~Đơn vị tiền', '可以 = được. Rồi nêu giá: số + 块.');
  sq('u10', '怎么付款？|Zěnme fùkuǎn?|Thanh toán thế nào?', 'Tôi trả bằng WeChat.', '我用微信付款。|Wǒ yòng Wēixìn fùkuǎn.|Tôi trả bằng WeChat.', '我~wǒ~Chủ ngữ;用~yòng~Dùng;微信~Wēixìn~Phương tiện;付款~fùkuǎn~Động từ trả tiền', 'Phương tiện đứng TRƯỚC động từ: 用微信付款. Tiếng Việt nói ngược ("trả bằng WeChat"), đừng đảo theo.');
  /* u11 Đi lại */
  sq('u11', '地铁站在哪儿？|Dìtiězhàn zài nǎr?|Ga tàu điện ngầm ở đâu?', 'Ga tàu điện ngầm ở phía trước.', '地铁站在前面。|Dìtiězhàn zài qiánmiàn.|Ga tàu điện ngầm ở phía trước.', '地铁站~dìtiězhàn~Chủ ngữ;在~zài~Ở;前面~qiánmiàn~Phương vị', 'Thứ tự: Chủ thể + 在 + phương vị.');
  sq('u11', '你怎么去公司？|Nǐ zěnme qù gōngsī?|Bạn đến công ty bằng cách nào?', 'Tôi đi xe buýt.', '我坐公交车去。|Wǒ zuò gōngjiāochē qù.|Tôi đi xe buýt.', '我~wǒ~Chủ ngữ;坐~zuò~Đi (ngồi) bằng;公交车~gōngjiāochē~Phương tiện;去~qù~Đi', 'Phương tiện (坐 + xe) đứng TRƯỚC 去: 坐公交车去.');
  sq('u11', '到火车站要多长时间？|Dào huǒchēzhàn yào duō cháng shíjiān?|Đến ga tàu mất bao lâu?', 'Mất nửa tiếng.', '要半个小时。|Yào bàn ge xiǎoshí.|Mất nửa tiếng.', '要~yào~Cần, mất;半个~bàn ge~Nửa;小时~xiǎoshí~Giờ đồng hồ', 'Khoảng thời gian (bao lâu) đứng SAU động từ: 要半个小时. Khác với thời điểm (mấy giờ) đứng trước động từ.');
  /* u12 Cứu nguy */
  sq('u12', '你听得懂吗？|Nǐ tīng de dǒng ma?|Bạn nghe hiểu không?', 'Tôi nghe không hiểu, làm ơn nói lại một lần nữa.', '我听不懂，请再说一遍。|Wǒ tīng bu dǒng, qǐng zài shuō yí biàn.|Tôi nghe không hiểu, làm ơn nói lại một lần nữa.', '我~wǒ~Chủ ngữ;听不懂~tīng bu dǒng~Nghe không hiểu;请~qǐng~Làm ơn;再说一遍~zài shuō yí biàn~Nói lại một lần', '不 chen vào giữa 听 và 懂 thành 听不懂 (không thể nghe hiểu). 请 đứng đầu vế xin nhờ.');
  sq('u12', '你哪里不舒服？|Nǐ nǎlǐ bù shūfu?|Bạn khó chịu chỗ nào?', 'Tôi đau đầu.', '我头疼。|Wǒ tóu téng.|Tôi đau đầu.', '我~wǒ~Chủ ngữ;头~tóu~Bộ phận cơ thể;疼~téng~Đau', 'Thứ tự: Chủ ngữ + bộ phận + triệu chứng, KHÔNG cần 是.');
  sq('u12', '需要帮忙吗？|Xūyào bāngmáng ma?|Có cần giúp không?', 'Làm ơn giúp tôi với!', '请帮帮我！|Qǐng bāngbang wǒ!|Làm ơn giúp tôi với!', '请~qǐng~Làm ơn;帮帮~bāngbang~Động từ lặp (nhẹ nhàng);我~wǒ~Người được giúp', 'Người nhận đặt SAU động từ: 帮我. Lặp động từ (帮帮) làm lời nhờ nhẹ nhàng hơn.');
  /* u13 Thời tiết & cảm xúc */
  sq('u13', '今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Hôm nay thời tiết thế nào?', 'Hôm nay rất nóng.', '今天很热。|Jīntiān hěn rè.|Hôm nay rất nóng.', '今天~jīntiān~Thời gian;很~hěn~Phó từ mức độ;热~rè~Tính từ', 'Tính từ làm vị ngữ đi sau 很, không dùng 是.');
  sq('u13', '你喜欢什么？|Nǐ xǐhuan shénme?|Bạn thích gì?', 'Tôi thích nghe nhạc.', '我喜欢听音乐。|Wǒ xǐhuan tīng yīnyuè.|Tôi thích nghe nhạc.', '我~wǒ~Chủ ngữ;喜欢~xǐhuan~Thích;听~tīng~Động từ;音乐~yīnyuè~Tân ngữ', '喜欢 + động từ + tân ngữ = thích làm gì.');
  sq('u13', '你今天开心吗？|Nǐ jīntiān kāixīn ma?|Hôm nay bạn vui không?', 'Tôi rất vui.', '我很开心。|Wǒ hěn kāixīn.|Tôi rất vui.', '我~wǒ~Chủ ngữ;很~hěn~Phó từ mức độ;开心~kāixīn~Tính từ', '开心 là tính từ nên đi với 很, không đi với 是.');
  /* Đợt mới theo tuần: n1 → n8 */
  sq('n1', '你的手机怎么了？|Nǐ de shǒujī zěnme le?|Điện thoại của bạn sao vậy?', 'Điện thoại của tôi hết pin rồi.', '我的手机没电了。|Wǒ de shǒujī méi diàn le.|Điện thoại của tôi hết pin rồi.', '我的~wǒ de~Sở hữu;手机~shǒujī~Chủ ngữ;没电~méi diàn~Hết pin;了~le~Trạng thái mới', 'Sở hữu đứng TRƯỚC danh từ: 我的手机. 没电了 = hết pin rồi.');
  sq('n1', '这里有信号吗？|Zhèlǐ yǒu xìnhào ma?|Ở đây có sóng không?', 'Ở đây không có sóng.', '这里没有信号。|Zhèlǐ méi yǒu xìnhào.|Ở đây không có sóng.', '这里~zhèlǐ~Nơi chốn;没有~méi yǒu~Không có;信号~xìnhào~Tân ngữ', 'Nơi chốn đặt ĐẦU câu: 这里没有信号. Phủ định của 有 là 没有.');
  sq('n2', '宿舍有空调吗？|Sùshè yǒu kōngtiáo ma?|Ký túc xá có điều hòa không?', 'Ký túc xá có điều hòa.', '宿舍有空调。|Sùshè yǒu kōngtiáo.|Ký túc xá có điều hòa.', '宿舍~sùshè~Nơi chốn;有~yǒu~Có;空调~kōngtiáo~Tân ngữ', 'Trả lời câu có 吗 bằng 有 hoặc 没有 + tân ngữ.');
  sq('n2', '你住几楼？|Nǐ zhù jǐ lóu?|Bạn ở tầng mấy?', 'Tôi ở tầng ba.', '我住三楼。|Wǒ zhù sān lóu.|Tôi ở tầng ba.', '我~wǒ~Chủ ngữ;住~zhù~Ở;三楼~sān lóu~Tầng ba', 'Tầng = số + 楼, đứng SAU động từ 住.');
  sq('n3', '什么时候发工资？|Shénme shíhou fā gōngzī?|Khi nào phát lương?', 'Mỗi tháng ngày mười phát lương.', '每个月十号发工资。|Měi ge yuè shí hào fā gōngzī.|Mỗi tháng ngày mười phát lương.', '每个月~měi ge yuè~Thời gian;十号~shí hào~Ngày;发工资~fā gōngzī~Phát lương', 'Các từ chỉ thời gian (mỗi tháng, ngày 10) đều đứng TRƯỚC động từ.');
  sq('n3', '你有银行卡吗？|Nǐ yǒu yínhángkǎ ma?|Bạn có thẻ ngân hàng không?', 'Tôi có một thẻ ngân hàng.', '我有一张银行卡。|Wǒ yǒu yì zhāng yínhángkǎ.|Tôi có một thẻ ngân hàng.', '我~wǒ~Chủ ngữ;有~yǒu~Có;一张~yì zhāng~Số + lượng từ;银行卡~yínhángkǎ~Danh từ', 'Lượng từ 张 dùng cho thẻ, giấy. Thứ tự: 有 + Số + Lượng từ + Danh từ.');
  sq('n4', '你怎么了？|Nǐ zěnme le?|Bạn bị sao vậy?', 'Tôi bị sốt rồi.', '我发烧了。|Wǒ fāshāo le.|Tôi bị sốt rồi.', '我~wǒ~Chủ ngữ;发烧~fāshāo~Sốt;了~le~Trạng thái mới', '了 cuối câu báo tình trạng mới xuất hiện (vừa bị sốt).');
  sq('n4', '你要请假吗？|Nǐ yào qǐngjià ma?|Bạn muốn xin nghỉ à?', 'Tôi muốn xin nghỉ.', '我要请假。|Wǒ yào qǐngjià.|Tôi muốn xin nghỉ.', '我~wǒ~Chủ ngữ;要~yào~Muốn;请假~qǐngjià~Xin nghỉ', '要 + động từ = muốn/cần làm gì. Trả lời bằng cách lặp lại động từ.');
  sq('n5', '听懂了吗？|Tīngdǒng le ma?|Nghe hiểu chưa?', 'Tôi nghe hiểu rồi.', '我听懂了。|Wǒ tīngdǒng le.|Tôi nghe hiểu rồi.', '我~wǒ~Chủ ngữ;听懂~tīngdǒng~Nghe hiểu;了~le~Đã xong', '听懂 = nghe + hiểu (động từ kết quả). 了 báo đã xong.');
  sq('n5', '现在做什么？|Xiànzài zuò shénme?|Bây giờ làm gì?', 'Bây giờ bắt đầu kiểm tra.', '现在开始检查。|Xiànzài kāishǐ jiǎnchá.|Bây giờ bắt đầu kiểm tra.', '现在~xiànzài~Thời gian;开始~kāishǐ~Bắt đầu;检查~jiǎnchá~Kiểm tra', 'Thời gian đứng đầu; 开始 + động từ = bắt đầu làm gì.');
  sq('n6', '你的快递到了吗？|Nǐ de kuàidì dào le ma?|Bưu kiện của bạn đến chưa?', 'Bưu kiện đến rồi.', '快递到了。|Kuàidì dào le.|Bưu kiện đến rồi.', '快递~kuàidì~Chủ ngữ;到~dào~Đến;了~le~Đã xong', 'Vật đã xác định (快递) đặt lên đầu làm chủ ngữ. 到了 = đã đến.');
  sq('n6', '这双鞋合适吗？|Zhè shuāng xié héshì ma?|Đôi giày này vừa không?', 'Đôi giày này rất vừa.', '这双鞋很合适。|Zhè shuāng xié hěn héshì.|Đôi giày này rất vừa.', '这~zhè~Chỉ định;双~shuāng~Lượng từ;鞋~xié~Danh từ;很~hěn~Phó từ mức độ;合适~héshì~Tính từ', 'Thứ tự: Chỉ định + Lượng từ + Danh từ (这双鞋). Tính từ 合适 đứng sau 很.');
  sq('n7', '什么时候放假？|Shénme shíhou fàngjià?|Khi nào nghỉ lễ?', 'Tháng sau nghỉ lễ.', '下个月放假。|Xià ge yuè fàngjià.|Tháng sau nghỉ lễ.', '下个月~xià ge yuè~Thời gian;放假~fàngjià~Nghỉ lễ', 'Thời gian (下个月) đứng TRƯỚC động từ.');
  sq('n7', '你想回家吗？|Nǐ xiǎng huí jiā ma?|Bạn có muốn về nhà không?', 'Tôi rất muốn về nhà.', '我很想回家。|Wǒ hěn xiǎng huí jiā.|Tôi rất muốn về nhà.', '我~wǒ~Chủ ngữ;很~hěn~Phó từ mức độ;想~xiǎng~Muốn;回家~huí jiā~Về nhà', '很 đứng TRƯỚC 想: 很想 = rất muốn.');
  sq('n8', '周末你有空吗？|Zhōumò nǐ yǒu kòng ma?|Cuối tuần bạn rảnh không?', 'Cuối tuần tôi rảnh.', '周末我有空。|Zhōumò wǒ yǒu kòng.|Cuối tuần tôi rảnh.', '周末~zhōumò~Thời gian;我~wǒ~Chủ ngữ;有空~yǒu kòng~Rảnh', 'Từ chỉ thời gian có thể đứng ĐẦU câu, trước chủ ngữ.');
  sq('n8', '我们一起去看电影吧？|Wǒmen yìqǐ qù kàn diànyǐng ba?|Chúng ta cùng đi xem phim nhé?', 'Được chứ, chúng ta cùng đi.', '好啊，我们一起去。|Hǎo a, wǒmen yìqǐ qù.|Được chứ, chúng ta cùng đi.', '好啊~hǎo a~Đồng ý;我们~wǒmen~Chủ ngữ;一起~yìqǐ~Cùng nhau;去~qù~Đi', '一起 (cùng nhau) đứng TRƯỚC động từ 去.');

  /* cho phép chấm thanh điệu theo câu mẫu */
  H.TPY = H.TPY || {};
  SQ.forEach(q => { H.TPY[q.az] = q.ap; });

  let G = null;   // phiên hiện tại
  const unitsWith = () => UNITS.filter(u => SQ.some(q => q.u === u.id));
  const qEn = u => SQ.filter(q => q.u === u);

  H.A.sqMenu = () => {
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quitNow">✕</button><div class="ov-title">🗣️ Luyện nói theo chủ đề</div></div>
      <div class="ov-body"><p class="muted small">App hỏi bằng tiếng Trung, bạn bật mic trả lời theo gợi ý. Sau vài giây app chấm thanh điệu và giải thích trật tự câu đúng. Mỗi chặng mở bài mới thì có thêm câu hỏi.</p>
      ${unitsWith().map(u => `<button class="list-btn" data-act="sqUnit" data-u="${u.id}"><span class="lb-ico">${u.ico}</span><div><b>${esc(u.title)}</b><small>${qEn(u.id).length} câu hỏi${u.isNew ? ' • 🆕' : ''}</small></div></button>`).join('')}</div>`);
  };
  H.A.sqUnit = el => {
    const u = H.UMAP.get(el.dataset.u); if (!u) return;
    G = { u, qs: qEn(u.id), i: 0, xp: 0, ok: 0, got: {} };
    draw();
  };
  const hookDone = (html, g) => {
    const q = G && G.qs[G.i]; if (!q) return;
    const out = $('#micOut'); if (!out) return;
    out.innerHTML = html + '<br><button class="btn" data-act="recSay">🔊 Nghe mẫu</button> <button class="btn" data-act="playRec">▶️ Nghe lại bạn</button> <button class="btn" data-act="rec">🔁 Ghi lại</button>';
    if (!G.got[G.i]) {
      G.got[G.i] = 1; const good = g && g.ok && g.verdict !== 'retry'; if (good) G.ok++;
      const x = good ? 4 : 1; G.xp += x; H.addXp(x);
    }
    reveal();
  };
  const reveal = () => {
    const q = G.qs[G.i], box = $('#sqGram'); if (!box) return;
    box.innerHTML = `<div class="sq-gram"><h4>✅ Câu đúng</h4><div class="font-zh zh md">${esc(q.az)}</div><div class="py">${H.pyH(q.ap)}</div><div class="vi">${esc(q.av)}</div>
      <h4>🧩 Trật tự câu</h4><div class="sq-order">${q.toks.map(t => `<span class="sq-t"><b class="font-zh">${esc(t.z)}</b><small>${esc(t.r)}</small></span>`).join('<span class="sq-plus">+</span>')}</div>
      <p class="sq-tip">💡 ${esc(q.tip)}</p>
      <p class="muted small">App chấm thanh điệu theo câu mẫu. Nếu bạn nói câu khác, hãy so sánh với trật tự ở trên.</p></div>`;
    const n = $('#sqNext'); if (n) n.disabled = false;
    const s = $('#sqShow'); if (s) s.remove();
  };
  function draw() {
    const q = G.qs[G.i], n = G.qs.length;
    const chips = shuffle(q.toks.slice()); if (q.toks.length > 1 && chips.every((t, k) => t === q.toks[k])) chips.reverse();
    H.sqHook = { pad: 4500, done: hookDone };
    H.micT = q.az;
    H.showOv(`<div class="ov-head"><button class="btn btn-out btn-sm" data-act="quitNow">✕</button><div class="progress"><i style="width:${Math.round(G.i / n * 100)}%"></i></div><span class="muted small">${G.i + 1}/${n}</span></div>
      <div class="ov-body" id="sqCard">
        <div class="speak-card"><div class="font-zh zh md">${esc(q.qz)}</div><div class="py">${H.py(q.qp)}</div><div class="vi">${esc(q.qv)}</div>
          <button class="btn btn-out" data-act="say" data-t="${esc(q.qz)}">🔊 Nghe câu hỏi</button></div>
        <div class="sq-hint"><b>🗣️ Hãy trả lời:</b> ${esc(q.hint)}</div>
        <div class="muted small">Các từ cần dùng (đã xáo trộn). Hãy sắp xếp đúng ngữ pháp rồi nói:</div>
        <div class="sq-chips">${chips.map(t => `<span class="chip-w font-zh">${esc(t.z)}<small>${H.pyH(t.p)}</small></span>`).join('')}</div>
        <div class="center"><button class="btn btn-secondary mic" data-act="mic" data-t="${esc(q.az)}">🎤</button></div>
        <div id="micOut" class="muted center">Bấm 🎤 và nói câu trả lời. Sau khi ghi âm, đợi vài giây để app chấm.</div>
        <div id="sqGram"></div></div>
      <div class="ov-foot"><button id="sqShow" class="btn btn-out btn-full" data-act="sqShow">Xem đáp án (bỏ qua nói)</button><button id="sqNext" class="btn btn-primary btn-full" data-act="sqNext" disabled>${G.i + 1 < n ? 'CÂU TIẾP THEO' : 'HOÀN THÀNH'}</button></div>`);
    H.speak(q.qz);
  }
  H.A.sqShow = () => { if (G) reveal(); };
  H.A.sqNext = () => {
    if (!G) return;
    if (G.i + 1 < G.qs.length) { G.i++; return draw(); }
    H.sqHook = null; const g = G; G = null;
    H.sfx('win');
    H.showOv(`<div class="fin"><div class="fin-ico">🗣️</div><h2>Xong chặng “${esc(g.u.title)}”!</h2><p class="muted">Nói đạt ${g.ok}/${g.qs.length} câu • +${g.xp} XP</p>
      <button class="btn btn-primary btn-full" data-act="sqMenu">LUYỆN CHẶNG KHÁC</button><button class="btn btn-out btn-full" data-act="finClose">XONG</button></div>`);
  };
  /* dọn hook khi đóng màn hình luyện nói */
  const q0 = H.A.quitNow; H.A.quitNow = () => { H.sqHook = null; G = null; q0(); };
  const f0 = H.A.finClose; H.A.finClose = () => { H.sqHook = null; f0(); };
  H.SQ_COUNT = () => SQ.filter(q => H.UMAP.has(q.u)).length;
})();
