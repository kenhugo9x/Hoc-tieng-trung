/* ===== BẢN TIN 4 KỸ NĂNG (theo PDF chủ app gửi): từ và câu mới vào Lộ trình, bài tập Nghe/Nói/Đọc/Viết vào Ôn tập → "Bài 4 kỹ năng" (skills.js) =====
 * Thêm bản tin mới: 1) addHsk() các chặng h3_b2, h4_b2, h7_b2 (id h<cấp>_b<số>) sau chặng bản tin trước; 2) thêm một mục lên ĐẦU mảng BANTIN.
 * Loại bài: line = câu có chữ/pinyin/nghĩa, quiz = chọn đáp án (a = vị trí đúng), order = xếp câu, note = ghi chú, say = luyện nói (giây), write = viết (số chữ, từ cần dùng). */
addHsk('h3_22', [
  unit('h3_b1', 'Bản tin 28/12: Giờ giấc, mua sắm, sinh hoạt', '4 kỹ năng Sơ cấp (HSK 1–3)', '📰', '#0EA5E9', [
    '几点|jǐ diǎn|Mấy giờ|🕗', '多少钱|duōshao qián|Bao nhiêu tiền|💰', '每天|měitiān|Mỗi ngày|📆', '看书|kàn shū|Đọc sách|📖'
  ], [
    '请问，现在几点了？|Qǐngwèn, xiànzài jǐ diǎn le?|Xin hỏi, bây giờ mấy giờ rồi?|请问 现在 几点 了',
    '这杯咖啡多少钱？|Zhè bēi kāfēi duōshao qián?|Cốc cà phê này bao nhiêu tiền?|这 杯 咖啡 多少钱',
    '我每天早上六点起床，然后去上班。|Wǒ měitiān zǎoshang liù diǎn qǐchuáng, ránhòu qù shàngbān.|Mỗi ngày tôi dậy lúc sáu giờ sáng, sau đó đi làm.|我 每天 早上 六点 起床 然后 去 上班',
    '今天天气很好，我和朋友去公园散步。|Jīntiān tiānqì hěn hǎo, wǒ hé péngyou qù gōngyuán sànbù.|Hôm nay thời tiết rất đẹp, tôi và bạn đi dạo công viên.|今天 天气 很 好 我 和 朋友 去 公园 散步',
    '我昨天在图书馆看书。|Wǒ zuótiān zài túshūguǎn kàn shū.|Hôm qua tôi đọc sách ở thư viện.|我 昨天 在 图书馆 看书'
  ])
]);
addHsk('h4_43', [
  unit('h4_b1', 'Bản tin 28/12: Công sở, xưởng, câu 把/被', '4 kỹ năng Trung cấp (HSK 4–6)', '📰', '#8B5CF6', [
    '交通堵塞|jiāotōng dǔsè|Tắc nghẽn giao thông|🚦', '半个小时|bàn gè xiǎoshí|Nửa tiếng|⏳', '学到|xuédào|Học được|🎓', '发给|fāgěi|Gửi cho|📤'
  ], [
    '因为交通堵塞，早上的会议推迟了半个小时。|Yīnwèi jiāotōng dǔsè, zǎoshang de huìyì tuīchí le bàn gè xiǎoshí.|Vì tắc đường, cuộc họp buổi sáng bị lùi nửa tiếng.|因为 交通堵塞 早上 的 会议 推迟 了 半个小时',
    '虽然这批货数量很大，但是我们会按时完成检查。|Suīrán zhè pī huò shùliàng hěn dà, dànshì wǒmen huì ànshí wánchéng jiǎnchá.|Tuy số lượng lô hàng này rất lớn, nhưng chúng tôi sẽ hoàn thành kiểm tra đúng hạn.|虽然 这 批 货 数量 很 大 但是 我们 会 按时 完成 检查',
    '请把这份报告发给经理。|Qǐng bǎ zhè fèn bàogào fāgěi jīnglǐ.|Hãy gửi bản báo cáo này cho giám đốc.|请 把 这 份 报告 发给 经理',
    '问题已经被解决了。|Wèntí yǐjīng bèi jiějué le.|Vấn đề đã được giải quyết rồi.|问题 已经 被 解决 了',
    '这次培训使我学到了很多。|Zhè cì péixùn shǐ wǒ xuédào le hěn duō.|Đợt đào tạo này giúp tôi học được rất nhiều.|这 次 培训 使 我 学到 了 很多'
  ])
]);
addHsk('h7_154', [
  unit('h7_b1', 'Bản tin 28/12: Chuỗi cung ứng, tự động hóa', '4 kỹ năng Cao cấp (HSK 7–9)', '📰', '#EF4444', [
    '供应链|gōngyìngliàn|Chuỗi cung ứng|🔗', '重塑|chóngsù|Tái định hình|🏗️', '降本增效|jiàngběn zēngxiào|Giảm chi phí, tăng hiệu quả|📉', '踩坑|cǎi kēng|Vấp lỗi, mắc bẫy (tiếng lóng)|🕳️', '自动化|zìdònghuà|Tự động hóa|🤖',
    '质检|zhìjiǎn|Kiểm tra chất lượng (QC)|🔍', '替代|tìdài|Thay thế|🔄', '准确率|zhǔnquèlǜ|Tỷ lệ chính xác|🎯', '精确度|jīngquèdù|Độ chính xác|📏', '拟于|nǐyú|Dự kiến vào (văn viết)|🗓️'
  ], [
    '在供应链重塑的背景下，降本增效已成为制造企业生存的底线。|Zài gōngyìngliàn chóngsù de bèijǐng xià, jiàngběn zēngxiào yǐ chéngwéi zhìzào qǐyè shēngcún de dǐxiàn.|Trong bối cảnh chuỗi cung ứng được tái định hình, giảm chi phí tăng hiệu quả đã trở thành giới hạn sống còn của doanh nghiệp sản xuất.|在 供应链 重塑 的 背景 下 降本增效 已 成为 制造 企业 生存 的 底线',
    '自动化是否会完全取代人工质检？|Zìdònghuà shìfǒu huì wánquán qǔdài réngōng zhìjiǎn?|Tự động hóa có thay thế hoàn toàn kiểm tra chất lượng thủ công không?|自动化 是否 会 完全 取代 人工 质检',
    '鉴于原材料价格持续波动，本部门拟于下月调整采购策略，以降低运营风险。|Jiànyú yuáncáiliào jiàgé chíxù bōdòng, běn bùmén nǐyú xià yuè tiáozhěng cǎigòu cèlüè, yǐ jiàngdī yùnyíng fēngxiǎn.|Xét thấy giá nguyên vật liệu liên tục biến động, bộ phận chúng tôi dự kiến điều chỉnh chiến lược thu mua vào tháng sau nhằm giảm rủi ro vận hành.|鉴于 原材料 价格 持续 波动 本 部门 拟于 下月 调整 采购 策略 以 降低 运营 风险',
    '我们需在确保产品品质的前提下，进一步优化成本结构。|Wǒmen xū zài quèbǎo chǎnpǐn pǐnzhì de qiántí xià, jìnyíbù yōuhuà chéngběn jiégòu.|Chúng ta cần tối ưu thêm cơ cấu chi phí với điều kiện đảm bảo chất lượng sản phẩm.|我们 需 在 确保 产品 品质 的 前提 下 进一步 优化 成本 结构'
  ])
]);
/* Pinyin cho từ lẻ trong câu của các bản tin */
Object.assign(EXTRA_PY, { '六点': 'liù diǎn', '下月': 'xià yuè' });

const BANTIN = [
  { id: '281226', date: '28/12/2026', lv: [
    { t: 'Sơ cấp 1–3', u: 'h3_b1',
      nghe: [
        { k: 'line', hide: 1, who: 'A', s: '请问，现在几点了？|Qǐngwèn, xiànzài jǐ diǎn le?|Xin hỏi, bây giờ mấy giờ rồi?' },
        { k: 'line', hide: 1, who: 'B', s: '现在八点半。|Xiànzài bā diǎn bàn.|Bây giờ là tám giờ rưỡi.' },
        { k: 'line', hide: 1, who: 'A', s: '这杯咖啡多少钱？|Zhè bēi kāfēi duōshao qián?|Cốc cà phê này bao nhiêu tiền?' },
        { k: 'line', hide: 1, who: 'B', s: '二十块。|Èrshí kuài.|Hai mươi tệ.' },
        { k: 'quiz', q: 'Đúng hay sai? Bây giờ là 8:30.', o: ['Đúng', 'Sai'], a: 0, why: '八点半 = tám giờ rưỡi.' },
        { k: 'quiz', q: 'Đúng hay sai? Cốc cà phê giá 12 tệ.', o: ['Đúng', 'Sai'], a: 1, why: '二十块 = 20 tệ, không phải 12 tệ (十二块).' }
      ],
      noi: [
        { k: 'line', s: '我每天早上六点起床，然后去上班。|Wǒ měitiān zǎoshang liù diǎn qǐchuáng, ránhòu qù shàngbān.|Mỗi ngày tôi dậy lúc sáu giờ sáng, sau đó đi làm.' },
        { k: 'note', t: 'Phát âm: hai thanh 3 đứng liền nhau trong câu này là 点 (diǎn) + 起 (qǐ), nên 点 đọc thành thanh 2: “liù dián qǐchuáng”. 早 (zǎo) và 起 (qǐ) chỉ đọc xuống thấp, không cần vòng lên.' },
        { k: 'say', t: 'Nghe rồi nhắc lại câu trên, sau đó tự giới thiệu một ngày của bạn theo mẫu này.', sec: 30 }
      ],
      doc: [
        { k: 'line', s: '今天天气很好，我和朋友去公园散步。|Jīntiān tiānqì hěn hǎo, wǒ hé péngyou qù gōngyuán sànbù.|Hôm nay thời tiết rất đẹp, tôi và bạn đi dạo công viên.' },
        { k: 'quiz', q: 'Điền từ: 我___一杯茶。', o: ['喝', '看', '走'], a: 0, why: '喝 (hē) = uống. 我喝一杯茶 = Tôi uống một cốc trà.' },
        { k: 'note', t: 'Mặt chữ cần nhớ hôm nay: 我 (tôi) • 你 (bạn) • 去 (đi) • 吃 (ăn) • 喝 (uống) • 看 (nhìn, xem)' }
      ],
      viet: [
        { k: 'order', w: ['我', '昨天', '在图书馆', '看书'], s: '我昨天在图书馆看书。|Wǒ zuótiān zài túshūguǎn kàn shū.|Hôm qua tôi đọc sách ở thư viện.', why: 'Trật tự: Chủ ngữ (我) – Thời gian (昨天) – Địa điểm (在图书馆) – Động từ + Tân ngữ (看书).' }
      ] },
    { t: 'Trung cấp 4–6', u: 'h4_b1',
      nghe: [
        { k: 'line', hide: 1, s: '因为交通堵塞，早上的会议推迟了半个小时。|Yīnwèi jiāotōng dǔsè, zǎoshang de huìyì tuīchí le bàn gè xiǎoshí.|Vì tắc đường, cuộc họp buổi sáng bị lùi nửa tiếng.' },
        { k: 'quiz', q: 'Câu vừa nghe có ý gì?', o: ['Cuộc họp bị hủy', 'Cuộc họp bị dời vì tắc đường'], a: 1, why: '推迟 = lùi lại, không phải 取消 (hủy). Nguyên nhân: 交通堵塞 (tắc đường).' },
        { k: 'line', s: '一举两得|yì jǔ liǎng dé|Thành ngữ: một công đôi việc' }
      ],
      noi: [
        { k: 'line', s: '虽然这批货数量很大，但是我们会按时完成检查。|Suīrán zhè pī huò shùliàng hěn dà, dànshì wǒmen huì ànshí wánchéng jiǎnchá.|Tuy số lượng lô hàng này rất lớn, nhưng chúng tôi sẽ hoàn thành kiểm tra đúng hạn.' },
        { k: 'say', t: 'Nhắc lại câu trên cho trôi chảy, rồi thay bằng một tình huống thật ở nơi bạn làm việc, vẫn dùng 虽然…但是….', sec: 60 }
      ],
      doc: [
        { k: 'note', t: 'Phân biệt từ gần nghĩa: 及时 (jíshí) = kịp thời, đúng lúc cần thiết • 按时 (ànshí) = đúng giờ, theo lịch đã định.' },
        { k: 'quiz', q: 'Từ nào nghĩa là “đúng giờ, theo lịch đã định”?', o: ['及时', '按时'], a: 1, why: '按时完成 = hoàn thành đúng hạn. 及时 là kịp thời, đúng lúc cần.' },
        { k: 'quiz', q: 'Tìm lỗi: 通过这次培训，使我学到了很多。', o: ['Sai trật tự từ', 'Thiếu chủ ngữ', 'Dùng sai 了'], a: 1, why: 'Dùng cả 通过 và 使 làm câu mất chủ ngữ. Bỏ 通过: 这次培训使我学到了很多。 Hoặc bỏ 使: 通过这次培训，我学到了很多。' }
      ],
      viet: [
        { k: 'line', s: '请把这份报告发给经理。|Qǐng bǎ zhè fèn bàogào fāgěi jīnglǐ.|Hãy gửi bản báo cáo này cho giám đốc. (câu chữ 把)' },
        { k: 'line', s: '问题已经被解决了。|Wèntí yǐjīng bèi jiějué le.|Vấn đề đã được giải quyết rồi. (câu chữ 被)' },
        { k: 'write', t: 'Kể lại một lần bạn xử lý kịp thời công việc bị trễ hạn, khoảng 80 chữ, dùng ít nhất một câu 把 hoặc 被.', min: 80, any: ['把', '被'] }
      ] },
    { t: 'Cao cấp 7–9', u: 'h7_b1',
      nghe: [
        { k: 'line', hide: 1, s: '在供应链重塑的背景下，降本增效已成为制造企业生存的底线。|Zài gōngyìngliàn chóngsù de bèijǐng xià, jiàngběn zēngxiào yǐ chéngwéi zhìzào qǐyè shēngcún de dǐxiàn.|Trong bối cảnh chuỗi cung ứng được tái định hình, giảm chi phí tăng hiệu quả đã trở thành giới hạn sống còn của doanh nghiệp sản xuất.' },
        { k: 'quiz', q: 'Người nói nhấn mạnh điều gì?', o: ['Phải tối ưu chi phí ngay, không thể chờ', 'Nên mở rộng nhà máy', 'Chuỗi cung ứng đã ổn định'], a: 0, why: '生存的底线 (giới hạn sống còn) cho thấy sắc thái cấp bách.' },
        { k: 'line', s: '踩坑|cǎi kēng|Tiếng lóng công sở: vấp lỗi, mắc bẫy quy trình' }
      ],
      noi: [
        { k: 'line', s: '自动化是否会完全取代人工质检？|Zìdònghuà shìfǒu huì wánquán qǔdài réngōng zhìjiǎn?|Tự động hóa có thay thế hoàn toàn kiểm tra chất lượng thủ công không?' },
        { k: 'note', t: 'Từ đồng nghĩa nên dùng: 替代 / 取代 (thay thế) • 准确率 / 精确度 (độ chính xác).' },
        { k: 'say', t: 'Trả lời phản biện trong 60 giây: nêu lập trường → 2 luận điểm → xử lý ý kiến phản bác.', sec: 60 }
      ],
      doc: [
        { k: 'line', s: '鉴于原材料价格持续波动，本部门拟于下月调整采购策略，以降低运营风险。|Jiànyú yuáncáiliào jiàgé chíxù bōdòng, běn bùmén nǐyú xià yuè tiáozhěng cǎigòu cèlüè, yǐ jiàngdī yùnyíng fēngxiǎn.|Xét thấy giá nguyên vật liệu liên tục biến động, bộ phận chúng tôi dự kiến điều chỉnh chiến lược thu mua vào tháng sau nhằm giảm rủi ro vận hành.' },
        { k: 'note', t: 'Cấu trúc báo cáo: 鉴于… = xét thấy, căn cứ vào • 拟于… = dự kiến vào (thời điểm) • 以… = nhằm mục đích.' },
        { k: 'quiz', q: 'Trong câu trên, 拟于下月 nghĩa là gì?', o: ['Đã làm tháng trước', 'Dự kiến vào tháng sau', 'Bắt buộc trong tháng này'], a: 1, why: '拟 = dự định, 于 = vào (lúc), 下月 = tháng sau.' }
      ],
      viet: [
        { k: 'line', s: '我们要把成本变低，然后让质量变好。|Wǒmen yào bǎ chéngběn biàn dī, ránhòu ràng zhìliàng biàn hǎo.|Câu thô: Chúng ta phải làm chi phí thấp đi, sau đó làm chất lượng tốt lên.' },
        { k: 'line', s: '我们需在确保产品品质的前提下，进一步优化成本结构。|Wǒmen xū zài quèbǎo chǎnpǐn pǐnzhì de qiántí xià, jìnyíbù yōuhuà chéngběn jiégòu.|Bản hiệu đính: Chúng ta cần tối ưu thêm cơ cấu chi phí với điều kiện đảm bảo chất lượng sản phẩm.' },
        { k: 'write', t: 'Viết đoạn mở bài phân tích khoảng 100 chữ về xu hướng ứng dụng công nghệ trong học ngoại ngữ.', min: 100 }
      ] }
  ] }
];
