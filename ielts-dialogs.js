/* ===== HỘI THOẠI TIẾNG ANH (tự soạn): 3 đoạn mỗi chặng. Câu: "a|tiếng Anh|nghĩa" (a, b = người nói). MP3: audio/en/d/<mã>/<số câu>-gb|us.mp3 =====
 * Nhân vật: t tên, n nữ, k áo, h tóc, x đồ đội/đeo. key: mẫu câu nên nhớ. qs: câu hỏi hiểu bài, đáp án ĐÚNG đứng đầu (app tự trộn).
 * Sửa chữ tiếng Anh của câu nào thì phải tạo lại MP3 của câu đó. */
window.IELTS_DIALOGS = [
  { id: 'e01', st: 0, ico: '👋', t: 'Làm quen ở lớp học', bg: ['#BAE6FD', '#BBF7D0'], deco: '🌳 ☁️ 🏫',
    a: { t: 'Lucy', n: 1, k: '#F472B6', h: '#3B2417' }, b: { t: 'Ben', k: '#3B82F6', h: '#1F2937' },
    l: `a|Hello! My name is Lucy. What is your name?|Xin chào! Mình tên là Lucy. Bạn tên là gì?
b|Hi, Lucy. I'm Ben. Nice to meet you.|Chào Lucy. Mình là Ben. Rất vui được gặp bạn.
a|Nice to meet you too. Where are you from?|Mình cũng rất vui được gặp bạn. Bạn từ đâu đến?
b|I'm from London. What about you?|Mình đến từ London. Còn bạn?
a|I'm from Canada. Are you a new student?|Mình đến từ Canada. Bạn là học sinh mới à?
b|Yes, I am. Today is my first day.|Ừ, đúng rồi. Hôm nay là ngày đầu tiên của mình.
a|Welcome! Our classroom is on the second floor.|Chào mừng bạn! Lớp mình ở tầng hai.
b|Thank you. Let's go together.|Cảm ơn bạn. Mình cùng đi nhé.`,
    key: 'Nice to meet you.|Rất vui được gặp bạn.\nWhere are you from?|Bạn từ đâu đến?',
    qs: 'Where is Ben from?|London|Canada|Paris\nWhat day is it for Ben?|His first day|His birthday|His last day' },
  { id: 'e02', st: 0, ico: '☕', t: 'Gọi đồ ở quán cà phê', bg: ['#FED7AA', '#FEF3C7'], deco: '☕ 🥐 🍰',
    a: { t: 'Nhân viên', n: 1, k: '#92400E', h: '#1F2937', x: 'apron' }, b: { t: 'Khách', k: '#0D9488', h: '#3B2417' },
    l: `a|Good morning. What would you like?|Chào buổi sáng. Anh muốn dùng gì ạ?
b|Can I have a coffee, please?|Cho tôi một cà phê nhé.
a|Of course. Hot or cold?|Vâng ạ. Nóng hay lạnh ạ?
b|Hot, please. And a piece of cake.|Nóng nhé. Thêm một miếng bánh ngọt nữa.
a|Would you like milk in your coffee?|Anh có muốn thêm sữa vào cà phê không?
b|Yes, but no sugar. How much is it?|Có, nhưng không đường. Hết bao nhiêu tiền?
a|It's six pounds, please.|Tổng cộng sáu bảng ạ.
b|Here you are. Thank you very much.|Tiền đây. Cảm ơn nhiều nhé.`,
    key: 'Can I have a coffee, please?|Cho tôi một cà phê nhé.\nHow much is it?|Hết bao nhiêu tiền?',
    qs: 'What does the man want to eat?|A piece of cake|A sandwich|Nothing\nHow does he like his coffee?|Hot, with milk and no sugar|Cold, with sugar|Hot, with no milk' },
  { id: 'e03', st: 0, ico: '🗺️', t: 'Hỏi đường đến nhà ga', bg: ['#BAE6FD', '#D9F99D'], deco: '🚦 🌤️ 🚉',
    a: { t: 'Du khách', k: '#16A34A', h: '#1F2937', x: 'bag' }, b: { t: 'Người dân', n: 1, k: '#F59E0B', h: '#4B5563' },
    l: `a|Excuse me. Where is the train station?|Xin lỗi, nhà ga ở đâu ạ?
b|Go straight and turn left at the bank.|Bạn đi thẳng rồi rẽ trái ở chỗ ngân hàng.
a|Left at the bank. Is it far?|Rẽ trái ở ngân hàng. Có xa không ạ?
b|No, it's about five minutes on foot.|Không, đi bộ khoảng năm phút thôi.
a|Great. Is there a shop near the station?|Tốt quá. Gần nhà ga có cửa hàng nào không ạ?
b|Yes, there is one next to the station.|Có, có một cửa hàng ngay cạnh nhà ga.
a|Thank you for your help.|Cảm ơn chị đã giúp.
b|You're welcome. Have a nice day!|Không có gì. Chúc bạn một ngày tốt lành!`,
    key: 'Go straight and turn left.|Đi thẳng rồi rẽ trái.\nIs it far?|Có xa không?',
    qs: 'Where should the man turn left?|At the bank|At the shop|At the school\nHow long does it take on foot?|About five minutes|About fifteen minutes|About an hour' },

  { id: 'e04', st: 1, ico: '🏨', t: 'Nhận phòng khách sạn', bg: ['#DDD6FE', '#FDE68A'], deco: '🛎️ 🧳 🪴',
    a: { t: 'Lễ tân', n: 1, k: '#7C3AED', h: '#1F2937' }, b: { t: 'Khách', k: '#334155', h: '#5B3419', x: 'tie' },
    l: `a|Good evening, sir. How can I help you?|Chào buổi tối, thưa anh. Tôi có thể giúp gì ạ?
b|I booked a single room for two nights. My name is David Brown.|Tôi đã đặt một phòng đơn hai đêm. Tên tôi là David Brown.
a|Let me check. Yes, Mr Brown. May I see your passport?|Để tôi kiểm tra. Có rồi, anh Brown. Cho tôi xem hộ chiếu nhé?
b|Sure, here it is. What time is breakfast?|Vâng, đây ạ. Bữa sáng lúc mấy giờ?
a|Breakfast is from seven to ten in the restaurant downstairs.|Bữa sáng từ bảy đến mười giờ ở nhà hàng dưới lầu.
b|Is the internet free here?|Ở đây dùng mạng miễn phí không?
a|Yes. The password is on your room card.|Có ạ. Mật khẩu ghi trên thẻ phòng của anh.
b|Perfect. Could someone help me with my bags?|Tuyệt. Có ai giúp tôi mang hành lý được không?
a|Of course. Your room is on the third floor. Enjoy your stay!|Tất nhiên rồi. Phòng anh ở tầng ba. Chúc anh nghỉ vui vẻ!`,
    key: 'I booked a single room for two nights.|Tôi đã đặt một phòng đơn hai đêm.\nCould someone help me with my bags?|Có ai giúp tôi mang hành lý được không?',
    qs: 'How long will the man stay?|Two nights|Three nights|One week\nWhere is the internet password?|On his room card|On the wall|In the restaurant\nWhere is breakfast?|Downstairs|In his room|On the third floor' },
  { id: 'e05', st: 1, ico: '🩺', t: 'Đi khám bệnh', bg: ['#CCFBF1', '#E0F2FE'], deco: '🏥 💊 🩹',
    a: { t: 'Bác sĩ', n: 1, k: '#E2E8F0', h: '#3B2417' }, b: { t: 'Bệnh nhân', k: '#F97316', h: '#1F2937' },
    l: `a|Come in and sit down. What's the matter?|Mời vào, ngồi xuống nhé. Anh bị sao vậy?
b|I have a bad headache, and my throat hurts.|Tôi bị đau đầu nặng, họng cũng đau.
a|How long have you felt like this?|Anh bị như vậy bao lâu rồi?
b|Since Monday. I couldn't sleep last night.|Từ thứ Hai. Đêm qua tôi không ngủ được.
a|Do you have a temperature?|Anh có bị sốt không?
b|I think so. I felt very hot this morning.|Tôi nghĩ là có. Sáng nay tôi thấy người rất nóng.
a|You have the flu. Take this medicine three times a day after meals.|Anh bị cúm rồi. Uống thuốc này ba lần một ngày sau bữa ăn.
b|Can I go to work tomorrow?|Mai tôi đi làm được không?
a|No, you should stay at home and drink a lot of water.|Không, anh nên ở nhà và uống nhiều nước.`,
    key: "What's the matter?|Bạn bị sao vậy?\nMy throat hurts.|Tôi bị đau họng.",
    qs: 'When did the problem start?|On Monday|Last night|This morning\nWhen should he take the medicine?|After meals|Before meals|Before bed\nWhat should he do tomorrow?|Stay at home|Go to work|Go to hospital' },
  { id: 'e06', st: 1, ico: '👕', t: 'Đổi áo ở cửa hàng', bg: ['#FBCFE8', '#FEF9C3'], deco: '👗 🧥 👜',
    a: { t: 'Khách', n: 1, k: '#EC4899', h: '#1F2937' }, b: { t: 'Nhân viên', k: '#0284C7', h: '#3B2417', x: 'tie' },
    l: `a|Hello. I bought this shirt yesterday, but it's too small.|Chào anh. Hôm qua tôi mua chiếc áo này nhưng nó chật quá.
b|I'm sorry to hear that. Do you have the receipt?|Rất tiếc về việc đó. Chị có hóa đơn không ạ?
a|Yes, it's in the bag. Can I change it for a bigger one?|Có, ở trong túi. Tôi đổi cái to hơn được không?
b|Let me see. We don't have this colour in a large.|Để tôi xem. Màu này không còn cỡ lớn.
a|That's a pity. What other colours do you have?|Tiếc quá. Anh còn màu nào khác không?
b|We have blue and green. The blue one is more popular.|Có xanh dương và xanh lá. Màu xanh dương được ưa chuộng hơn.
a|I like the green one better. May I try it on?|Tôi thích màu xanh lá hơn. Tôi thử được không?
b|Of course. The changing room is behind you.|Tất nhiên. Phòng thử đồ ở phía sau chị.
a|It fits me well. I'll take it.|Vừa lắm. Tôi lấy cái này.`,
    key: 'May I try it on?|Tôi thử được không?\nIt fits me well.|Tôi mặc rất vừa.',
    qs: 'What is wrong with the shirt?|It is too small|It is too expensive|It is dirty\nWhich colour does she choose?|Green|Blue|Red\nWhere is the changing room?|Behind her|Upstairs|Next to the door' },

  { id: 'e07', st: 2, ico: '🧑‍💼', t: 'Phỏng vấn xin việc', bg: ['#DDD6FE', '#E0E7FF'], deco: '🖥️ 📊 🪴',
    a: { t: 'Quản lý', k: '#334155', h: '#1F2937', x: 'tie' }, b: { t: 'Ứng viên', n: 1, k: '#8B5CF6', h: '#5B3419' },
    l: `a|Thank you for coming. Could you tell me a little about yourself?|Cảm ơn bạn đã đến. Bạn giới thiệu đôi chút về mình nhé?
b|I studied marketing at university, and I've worked for a travel company for two years.|Tôi học tiếp thị ở đại học và đã làm cho một công ty du lịch hai năm.
a|Why do you want to leave your current job?|Vì sao bạn muốn nghỉ công việc hiện tại?
b|I enjoy it, but I'm looking for a job with more responsibility.|Tôi thích việc đó, nhưng tôi đang tìm công việc có nhiều trách nhiệm hơn.
a|What would you say is your greatest strength?|Theo bạn, điểm mạnh nhất của bạn là gì?
b|I'm good at solving problems, and I work well in a team.|Tôi giỏi giải quyết vấn đề và làm việc nhóm tốt.
a|This job sometimes involves working at weekends. Is that a problem?|Việc này đôi khi phải làm cuối tuần. Có vấn đề gì không?
b|Not at all, as long as I know in advance.|Không sao cả, miễn là tôi được báo trước.
a|Good. When could you start?|Tốt. Khi nào bạn có thể bắt đầu?
b|I could start at the beginning of next month.|Tôi có thể bắt đầu từ đầu tháng sau.`,
    key: "I'm looking for a job with more responsibility.|Tôi đang tìm công việc có nhiều trách nhiệm hơn.\nas long as I know in advance|miễn là tôi được báo trước",
    qs: 'How long has she worked for the travel company?|Two years|Two months|Ten years\nWhy does she want a new job?|She wants more responsibility|She dislikes her team|She wants a shorter day\nWhen can she start?|Early next month|Tomorrow|Next weekend' },
  { id: 'e08', st: 2, ico: '🏠', t: 'Thuê căn hộ', bg: ['#FEF3C7', '#D9F99D'], deco: '🏢 🔑 🌳',
    a: { t: 'Chủ nhà', n: 1, k: '#B45309', h: '#6B7280' }, b: { t: 'Người thuê', k: '#2563EB', h: '#3B2417', x: 'bag' },
    l: `a|This is the living room. As you can see, it gets plenty of light.|Đây là phòng khách. Như bạn thấy, phòng rất nhiều ánh sáng.
b|It's lovely. How much is the rent?|Đẹp quá. Tiền thuê bao nhiêu ạ?
a|Seven hundred pounds a month, and that includes water but not electricity.|Bảy trăm bảng một tháng, gồm tiền nước nhưng chưa gồm tiền điện.
b|I see. Is the neighbourhood quiet at night?|Tôi hiểu rồi. Khu này ban đêm có yên tĩnh không ạ?
a|Generally, yes. There's a pub on the corner, but it closes at eleven.|Nhìn chung là có. Có một quán rượu ở góc phố nhưng mười một giờ đóng cửa.
b|And how far is it from the nearest bus stop?|Còn từ đây đến trạm xe buýt gần nhất bao xa?
a|It's only a two-minute walk. The buses run every ten minutes.|Chỉ hai phút đi bộ. Cứ mười phút có một chuyến.
b|That's convenient. Am I allowed to keep a cat?|Tiện thật. Tôi được nuôi mèo không ạ?
a|I'm afraid pets aren't allowed in this building.|Tôi e là tòa nhà này không cho nuôi thú cưng.
b|All right. Can I think about it and call you tomorrow?|Vâng. Tôi suy nghĩ rồi mai gọi lại cho bà được không?`,
    key: 'How much is the rent?|Tiền thuê bao nhiêu?\nAm I allowed to keep a cat?|Tôi được nuôi mèo không?',
    qs: 'What is included in the rent?|Water|Electricity|Internet\nHow often do the buses run?|Every ten minutes|Every two minutes|Every hour\nWhat is not allowed?|Pets|Parties|Visitors' },
  { id: 'e09', st: 2, ico: '✈️', t: 'Lỡ chuyến bay', bg: ['#BFDBFE', '#E2E8F0'], deco: '🛫 ☁️ 🕒',
    a: { t: 'Hành khách', k: '#DC2626', h: '#1F2937', x: 'bag' }, b: { t: 'Nhân viên', n: 1, k: '#1D4ED8', h: '#5B3419' },
    l: `a|Excuse me, I've just missed my flight to Rome. What can I do?|Xin lỗi, tôi vừa lỡ chuyến bay đi Rome. Tôi phải làm sao?
b|Oh dear. What happened?|Ôi. Có chuyện gì vậy ạ?
a|There was an accident on the motorway, so the traffic was terrible.|Có tai nạn trên cao tốc nên đường kẹt kinh khủng.
b|Let me see what I can do. There's another flight at nine this evening.|Để tôi xem giúp được gì. Có một chuyến khác lúc chín giờ tối nay.
a|Are there any seats left?|Còn chỗ không ạ?
b|Yes, but only by the aisle. You'd have to pay a fee of fifty pounds.|Còn, nhưng chỉ có ghế cạnh lối đi. Anh phải trả phí năm mươi bảng.
a|That's fine. I have to be there by tomorrow morning.|Được ạ. Sáng mai tôi phải có mặt ở đó.
b|What about your luggage? Would you like to check it in now?|Còn hành lý thì sao? Anh muốn ký gửi luôn không?
a|Yes, please. Just this suitcase.|Vâng, có. Chỉ chiếc va li này thôi.
b|Here is your new boarding pass. Please be at gate twelve by half past eight.|Đây là thẻ lên máy bay mới. Anh có mặt ở cổng mười hai trước tám giờ rưỡi nhé.`,
    key: "I've just missed my flight.|Tôi vừa lỡ chuyến bay.\nAre there any seats left?|Còn chỗ không?",
    qs: 'Why did he miss the flight?|Heavy traffic|He got up late|He lost his passport\nWhat time is the next flight?|Nine in the evening|Half past eight|Twelve\nWhere will he sit?|By the aisle|By the window|At the front' },

  { id: 'e10', st: 3, ico: '📱', t: 'Tranh luận về mạng xã hội', bg: ['#C7D2FE', '#FBCFE8'], deco: '📱 💬 🔔',
    a: { t: 'Emma', n: 1, k: '#DB2777', h: '#1F2937' }, b: { t: 'Jack', k: '#4F46E5', h: '#5B3419' },
    l: `a|I've decided to delete all my social media accounts.|Mình quyết định xóa hết tài khoản mạng xã hội.
b|Really? Don't you think that's a bit extreme?|Thật à? Cậu không thấy hơi cực đoan sao?
a|Perhaps, but I was spending three hours a day just scrolling.|Có lẽ vậy, nhưng mỗi ngày mình mất ba tiếng chỉ để lướt.
b|I know what you mean. On the other hand, it helps me stay in touch with my family.|Mình hiểu ý cậu. Mặt khác, nó giúp mình giữ liên lạc với gia đình.
a|That's true, but you could simply call them instead.|Đúng, nhưng cậu có thể gọi điện cho họ mà.
b|I suppose so. What worries me more is the amount of false information online.|Chắc là vậy. Điều mình lo hơn là lượng thông tin sai trên mạng.
a|Exactly. People tend to believe whatever they read without checking it.|Chính xác. Người ta hay tin bất cứ thứ gì mình đọc mà không kiểm tra.
b|So should governments control what companies publish?|Vậy chính phủ có nên kiểm soát những gì các công ty đăng không?
a|To some extent, but education would probably be more effective.|Ở mức nào đó, nhưng giáo dục có lẽ hiệu quả hơn.
b|Fair point. Maybe I'll try a week without my phone.|Cũng có lý. Có khi mình thử một tuần không điện thoại.`,
    key: "I know what you mean. On the other hand, …|Mình hiểu ý cậu. Mặt khác, …\nTo some extent, but …|Ở mức nào đó, nhưng …",
    qs: 'Why is Emma deleting her accounts?|She spent too much time on them|She was attacked online|Her family asked her to\nWhat worries Jack more?|False information|The cost|Old friends\nWhat does Emma think works better than control?|Education|Higher taxes|New phones' },
  { id: 'e11', st: 3, ico: '📦', t: 'Khiếu nại đơn hàng', bg: ['#FECACA', '#FEF3C7'], deco: '📦 🎧 🚚',
    a: { t: 'Khách hàng', k: '#0F766E', h: '#4B5563' }, b: { t: 'Tổng đài', n: 1, k: '#EA580C', h: '#1F2937' },
    l: `a|Good afternoon. I'm calling about a laptop I ordered two weeks ago.|Chào buổi chiều. Tôi gọi về chiếc máy tính xách tay đặt hai tuần trước.
b|I'm sorry for the delay. Could you give me your order number, please?|Xin lỗi anh vì sự chậm trễ. Anh cho tôi số đơn hàng được không?
a|Actually, it has arrived, but the screen is badly damaged.|Thật ra hàng đã tới rồi, nhưng màn hình bị hỏng nặng.
b|I do apologise. Was the box damaged when it was delivered?|Tôi thành thật xin lỗi. Lúc giao, thùng hàng có bị hỏng không ạ?
a|Not as far as I could tell. I noticed the crack as soon as I opened it.|Theo tôi thấy thì không. Vừa mở ra tôi đã thấy vết nứt.
b|In that case, we can either send a replacement or give you a full refund.|Vậy thì chúng tôi có thể gửi máy thay thế hoặc hoàn tiền toàn bộ.
a|I'd prefer a replacement, provided that it arrives before Friday.|Tôi muốn đổi máy hơn, miễn là hàng tới trước thứ Sáu.
b|I'll make sure it's sent by express delivery at no extra cost.|Tôi sẽ đảm bảo gửi chuyển phát nhanh, không tính thêm phí.
a|What should I do with the broken one?|Còn chiếc hỏng thì tôi làm sao?
b|Just leave it in the box. The driver will collect it when he brings the new one.|Anh cứ để trong thùng. Tài xế sẽ lấy khi mang máy mới đến.`,
    key: 'We can either send a replacement or give you a full refund.|Chúng tôi có thể gửi máy thay thế hoặc hoàn tiền toàn bộ.\nprovided that it arrives before Friday|miễn là hàng tới trước thứ Sáu',
    qs: 'What is wrong with the laptop?|The screen is damaged|It has not arrived|It is the wrong model\nWhat does the man choose?|A replacement|A full refund|A discount\nWho will take the broken laptop?|The driver|The man himself|A neighbour' },
  { id: 'e12', st: 3, ico: '🌱', t: 'Dự án môi trường của nhóm', bg: ['#BBF7D0', '#FEF9C3'], deco: '🌿 ♻️ 📚',
    a: { t: 'Sophie', n: 1, k: '#16A34A', h: '#5B3419' }, b: { t: 'Daniel', k: '#CA8A04', h: '#1F2937' },
    l: `a|Have you had any ideas for our environment project?|Cậu có ý tưởng gì cho dự án môi trường của nhóm chưa?
b|I was thinking we could look at food waste in the university canteen.|Mình nghĩ tụi mình có thể tìm hiểu việc lãng phí đồ ăn ở căng tin trường.
a|That's a brilliant idea. It's far more original than recycling.|Ý tuyệt đấy. Độc đáo hơn chủ đề tái chế nhiều.
b|According to the manager, nearly a third of the food is thrown away.|Theo người quản lý, gần một phần ba đồ ăn bị bỏ đi.
a|That much? How are we going to collect the data?|Nhiều thế à? Mình thu thập dữ liệu bằng cách nào?
b|We could weigh the waste every day and interview about fifty students.|Mình có thể cân lượng đồ thừa mỗi ngày và phỏng vấn khoảng năm mươi sinh viên.
a|Wouldn't a questionnaire be quicker than interviews?|Dùng bảng hỏi chẳng phải nhanh hơn phỏng vấn sao?
b|It would, although people give more detailed answers face to face.|Nhanh hơn, dù gặp trực tiếp thì người ta trả lời chi tiết hơn.
a|Let's do both, then. I'll design the questionnaire by Thursday.|Vậy làm cả hai đi. Mình sẽ soạn bảng hỏi trước thứ Năm.
b|Great. In the meantime, I'll ask for permission to use the kitchen.|Tốt. Trong lúc đó, mình sẽ xin phép dùng nhà bếp.`,
    key: 'I was thinking we could …|Mình nghĩ tụi mình có thể …\nIn the meantime, …|Trong lúc đó, …',
    qs: 'What is the project about?|Food waste|Recycling|Water use\nHow much food is thrown away?|Nearly a third|About half|Fifty per cent\nWhat will Sophie do?|Design the questionnaire|Weigh the waste|Ask for permission' },

  { id: 'e13', st: 4, ico: '🤖', t: 'AI và việc làm', bg: ['#A5F3FC', '#DDD6FE'], deco: '🤖 📈 🧠',
    a: { t: 'Người dẫn', n: 1, k: '#BE185D', h: '#1F2937' }, b: { t: 'Chuyên gia', k: '#1E293B', h: '#6B7280', x: 'tie' },
    l: `a|Many people fear that artificial intelligence will wipe out millions of jobs. Is that fear justified?|Nhiều người sợ trí tuệ nhân tạo sẽ xóa sổ hàng triệu việc làm. Nỗi sợ đó có cơ sở không?
b|Only partly. History suggests that technology transforms work rather than eliminating it altogether.|Chỉ một phần. Lịch sử cho thấy công nghệ làm công việc thay đổi chứ không xóa bỏ hoàn toàn.
a|But surely this time the pace of change is unprecedented?|Nhưng chắc hẳn lần này tốc độ thay đổi là chưa từng có?
b|That is precisely the challenge. Workers may not have enough time to retrain.|Đó chính là thách thức. Người lao động có thể không đủ thời gian đào tạo lại.
a|Which occupations are most at risk, in your view?|Theo ông, nghề nào rủi ro nhất?
b|Those involving routine tasks, whether in factories or in offices.|Những nghề có công việc lặp đi lặp lại, dù ở nhà máy hay văn phòng.
a|And who should bear the cost of retraining?|Vậy ai nên chịu chi phí đào tạo lại?
b|Ideally, it would be shared between employers and the state.|Lý tưởng nhất là doanh nghiệp và nhà nước cùng chia sẻ.
a|What advice would you give to someone entering the job market today?|Ông có lời khuyên gì cho người mới bước vào thị trường lao động?
b|Cultivate the skills that machines find hardest to imitate, namely creativity, empathy and critical thinking.|Hãy rèn những kỹ năng máy móc khó bắt chước nhất, cụ thể là sáng tạo, đồng cảm và tư duy phản biện.`,
    key: 'That is precisely the challenge.|Đó chính là thách thức.\nWho should bear the cost of …?|Ai nên chịu chi phí cho …?',
    qs: 'What does the expert say history shows?|Technology changes work|Technology ends all work|Technology has no effect\nWhich jobs are most at risk?|Jobs with routine tasks|Creative jobs|Jobs in hospitals\nWho should pay for retraining?|Employers and the state together|Workers alone|Schools' },
  { id: 'e14', st: 4, ico: '🎓', t: 'Trao đổi với giáo sư', bg: ['#FDE68A', '#E2E8F0'], deco: '📚 🏛️ 🖋️',
    a: { t: 'Giáo sư', k: '#78350F', h: '#9CA3AF', x: 'tie' }, b: { t: 'Sinh viên', n: 1, k: '#0891B2', h: '#3B2417', x: 'bag' },
    l: `a|I've read your draft. The argument is persuasive, but the evidence is rather thin.|Tôi đã đọc bản nháp của em. Lập luận thuyết phục nhưng bằng chứng còn khá mỏng.
b|I was afraid you might say that. Most of the studies I found were outdated.|Em đã sợ thầy sẽ nói vậy. Phần lớn nghiên cứu em tìm được đều đã cũ.
a|Have you considered narrowing the scope of your question?|Em đã nghĩ đến việc thu hẹp phạm vi câu hỏi chưa?
b|Do you mean focusing on a single city instead of the whole country?|Ý thầy là chỉ tập trung vào một thành phố thay vì cả nước ạ?
a|Precisely. It would allow you to analyse the data in much greater depth.|Chính xác. Như vậy em phân tích dữ liệu sâu hơn nhiều.
b|That makes sense, though I'm concerned the findings might not be representative.|Hợp lý ạ, dù em lo kết quả có thể không mang tính đại diện.
a|Then acknowledge that limitation openly. Examiners appreciate honesty.|Vậy hãy thẳng thắn nêu hạn chế đó. Giám khảo đánh giá cao sự trung thực.
b|Should I also rewrite the introduction?|Em có nên viết lại phần mở bài không ạ?
a|I would leave it until last. Introductions are easier once you know your conclusion.|Tôi sẽ để đến cuối. Viết mở bài dễ hơn khi em đã biết kết luận của mình.
b|Thank you. I'll send you a revised version within a fortnight.|Em cảm ơn thầy. Em sẽ gửi bản sửa trong vòng hai tuần.`,
    key: 'narrow the scope of your question|thu hẹp phạm vi câu hỏi\nacknowledge that limitation openly|thẳng thắn nêu hạn chế đó',
    qs: 'What is the weakness of the draft?|There is not enough evidence|The argument is confusing|It is too long\nWhat does the professor suggest?|A narrower question|A new topic|More pages\nWhen should she rewrite the introduction?|At the end|First|She should not write one' },
  { id: 'e15', st: 4, ico: '🏙️', t: 'Quy hoạch thành phố', bg: ['#CBD5E1', '#FBCFE8'], deco: '🏙️ 🚲 🌆',
    a: { t: 'Phóng viên', n: 1, k: '#7C3AED', h: '#5B3419' }, b: { t: 'Nhà quy hoạch', k: '#0369A1', h: '#1F2937' },
    l: `a|Your proposal to ban cars from the city centre has provoked fierce criticism.|Đề xuất cấm ô tô vào trung tâm của ông đã gây chỉ trích gay gắt.
b|I expected as much. Any measure that alters daily habits is bound to meet resistance.|Tôi đã lường trước. Biện pháp nào thay đổi thói quen hằng ngày cũng chắc chắn gặp phản đối.
a|Shop owners claim that they will lose customers. How do you respond?|Chủ cửa hàng nói họ sẽ mất khách. Ông trả lời thế nào?
b|Evidence from comparable cities points in the opposite direction. Sales often rise.|Bằng chứng từ các thành phố tương tự cho thấy điều ngược lại. Doanh số thường tăng.
a|How do you account for that?|Ông giải thích điều đó ra sao?
b|Pedestrians linger. They stop, look around and spend more than drivers do.|Người đi bộ nán lại. Họ dừng, ngắm nghía và chi tiêu nhiều hơn người lái xe.
a|What about residents who genuinely depend on their cars?|Còn những cư dân thật sự phụ thuộc vào ô tô thì sao?
b|There will be exemptions for disabled people and for essential services.|Sẽ có miễn trừ cho người khuyết tật và các dịch vụ thiết yếu.
a|If the scheme fails, are you prepared to abandon it?|Nếu kế hoạch thất bại, ông có sẵn sàng từ bỏ không?
b|It will be reviewed after twelve months. I would rather be judged on results than on fears.|Kế hoạch sẽ được đánh giá lại sau mười hai tháng. Tôi muốn được đánh giá bằng kết quả hơn là bằng nỗi sợ.`,
    key: 'How do you account for that?|Ông giải thích điều đó ra sao?\nis bound to meet resistance|chắc chắn gặp phản đối',
    qs: 'What is the proposal?|To ban cars from the city centre|To build more car parks|To raise shop rents\nWhat happened to sales in similar cities?|They often rose|They fell|They did not change\nWho will be exempt?|Disabled people and essential services|All residents|Shop owners' }
];
