/* ===== DỮ LIỆU IELTS OFFLINE (5 chặng, độc lập với dữ liệu Tiếng Trung) =====
 * Không đụng tới data.js / newdata.js. Nội dung do Claude soạn, IPA mang tính tham khảo (giọng Anh-Anh).
 * Câu hỏi: t = 'mcq' (o = lựa chọn, a = chỉ số đúng) | 'gap' (a = chuỗi hoặc mảng đáp án chấp nhận) | 'tfng' (a = 'T' | 'F' | 'NG').
 * Mỗi chặng: vocab, listening[], reading[], writing[], speaking[]; chặng 0 có thêm ipa[] và svo[].
 * Trường tùy chọn: note = [{ h, r: [[cụm từ, giải thích]] }] (sổ tay gập/mở trong bài), extra: 1 (bài bổ sung, không làm tăng điều kiện mở chặng sau),
 *   mini: 1 (bài viết ngắn, không chấm band), why (giải thích đáp án), speaking.title. */
window.IELTS_DATA = { stages: [
  {
    id: 0, name: 'Stage 0 — Newbie', band: '< 3.5', ico: '🌱', color: '#22C55E',
    goal: 'Đọc được bảng phiên âm IPA, nắm từ sống còn và đặt câu SVO đơn giản.',
    role: { name: 'Gia sư Nền tảng', style: 'Giải thích bằng tiếng Việt, từng bước rất nhỏ, luôn có ví dụ ngắn.' },
    ipa: [
      ['iː', 'sheep'], ['ɪ', 'ship'], ['e', 'bed'], ['æ', 'cat'], ['ɑː', 'car'], ['ʌ', 'cup'], ['ɒ', 'hot'], ['ɔː', 'door'],
      ['ʊ', 'book'], ['uː', 'food'], ['ə', 'about'], ['ɜː', 'bird'], ['eɪ', 'day'], ['aɪ', 'my'], ['ɔɪ', 'boy'], ['aʊ', 'now'],
      ['əʊ', 'go'], ['θ', 'think'], ['ð', 'this'], ['ʃ', 'she'], ['ʒ', 'vision'], ['tʃ', 'chair'], ['dʒ', 'job'], ['ŋ', 'sing']
    ],
    svo: [
      { w: ['I', 'like', 'tea'], a: 'I like tea.', vi: 'Tôi thích trà.' },
      { w: ['She', 'drinks', 'water'], a: 'She drinks water.', vi: 'Cô ấy uống nước.' },
      { w: ['We', 'eat', 'rice'], a: 'We eat rice.', vi: 'Chúng tôi ăn cơm.' },
      { w: ['He', 'plays', 'football'], a: 'He plays football.', vi: 'Anh ấy chơi bóng đá.' },
      { w: ['They', 'study', 'English'], a: 'They study English.', vi: 'Họ học tiếng Anh.' },
      { w: ['My', 'mother', 'cooks', 'dinner'], a: 'My mother cooks dinner.', vi: 'Mẹ tôi nấu bữa tối.' },
      { w: ['I', 'have', 'a', 'brother'], a: 'I have a brother.', vi: 'Tôi có một anh/em trai.' },
      { w: ['You', 'need', 'help'], a: 'You need help.', vi: 'Bạn cần giúp đỡ.' }
    ],
    vocab: [
      { w: 'hello', p: 'həˈləʊ', vi: 'xin chào', ex: 'Hello, my name is Anna.' }, { w: 'thank you', p: 'ˈθæŋk juː', vi: 'cảm ơn', ex: 'Thank you very much.' },
      { w: 'please', p: 'pliːz', vi: 'làm ơn', ex: 'Water, please.' }, { w: 'sorry', p: 'ˈsɒri', vi: 'xin lỗi', ex: 'Sorry, I am late.' },
      { w: 'help', p: 'help', vi: 'giúp đỡ', ex: 'Can you help me?' }, { w: 'water', p: 'ˈwɔːtə', vi: 'nước', ex: 'I drink water every day.' },
      { w: 'food', p: 'fuːd', vi: 'đồ ăn', ex: 'The food is good.' }, { w: 'toilet', p: 'ˈtɔɪlət', vi: 'nhà vệ sinh', ex: 'Where is the toilet?' },
      { w: 'where', p: 'weə', vi: 'ở đâu', ex: 'Where do you live?' }, { w: 'how much', p: 'haʊ ˈmʌtʃ', vi: 'bao nhiêu (giá)', ex: 'How much is this?' },
      { w: 'name', p: 'neɪm', vi: 'tên', ex: 'My name is Linh.' }, { w: 'friend', p: 'frend', vi: 'bạn bè', ex: 'He is my friend.' },
      { w: 'family', p: 'ˈfæməli', vi: 'gia đình', ex: 'I love my family.' }, { w: 'work', p: 'wɜːk', vi: 'làm việc, công việc', ex: 'I work in a bank.' },
      { w: 'school', p: 'skuːl', vi: 'trường học', ex: 'The school is big.' }, { w: 'eat', p: 'iːt', vi: 'ăn', ex: 'We eat rice.' },
      { w: 'drink', p: 'drɪŋk', vi: 'uống', ex: 'I drink tea.' }, { w: 'want', p: 'wɒnt', vi: 'muốn', ex: 'I want a coffee.' },
      { w: 'need', p: 'niːd', vi: 'cần', ex: 'I need help.' }, { w: 'like', p: 'laɪk', vi: 'thích', ex: 'I like music.' },
      { w: 'go', p: 'gəʊ', vi: 'đi', ex: 'I go to school.' }, { w: 'live', p: 'lɪv', vi: 'sống, ở', ex: 'I live in Hanoi.' }
    ],
    listening: [
      { id: 'l1', title: 'Tom giới thiệu bản thân', accent: 'en-GB', text: 'Hello. My name is Tom. I am from England. I live in London. I like tea and football.',
        qs: [{ t: 'mcq', q: 'Where is Tom from?', o: ['England', 'America', 'China'], a: 0 }, { t: 'gap', q: 'I live in ___.', a: 'London' }, { t: 'gap', q: 'Tom likes tea and ___.', a: 'football' }, { t: 'mcq', q: 'What is his name?', o: ['Tim', 'Tom', 'Ted'], a: 1 }] },
      { id: 'l2', title: 'Hỏi nhà vệ sinh', accent: 'en-US', text: 'Excuse me. Where is the toilet, please? It is on the second floor. Thank you very much. You are welcome.',
        qs: [{ t: 'mcq', q: 'Where is the toilet?', o: ['First floor', 'Second floor', 'Third floor'], a: 1 }, { t: 'gap', q: 'It is on the ___ floor.', a: 'second' }, { t: 'gap', q: 'Thank you very ___.', a: 'much' }] }
    ],
    reading: [
      { id: 'r1', title: 'My family', text: 'My name is Linh. I am twenty years old. I am from Vietnam. I live in Hanoi with my family. I have a mother, a father and one brother. My brother is a student. My father works in a bank. I like English. I study English every evening.',
        gloss: { student: 'học sinh, sinh viên', bank: 'ngân hàng', evening: 'buổi tối', study: 'học', brother: 'anh/em trai', family: 'gia đình', father: 'bố', mother: 'mẹ', every: 'mỗi' },
        qs: [{ t: 'tfng', q: 'Linh is twenty years old.', a: 'T' }, { t: 'tfng', q: 'Linh lives in Ho Chi Minh City.', a: 'F' }, { t: 'tfng', q: 'Linh has a sister.', a: 'F' }, { t: 'tfng', q: 'Linh’s mother works in a bank.', a: 'NG' }, { t: 'mcq', q: 'When does Linh study English?', o: ['In the morning', 'In the afternoon', 'In the evening'], a: 2 }] }
    ],
    writing: [
      { id: 'w1', task: 1, title: 'Task 1 nhập môn: Giới thiệu bản thân', prompt: 'Introduce yourself in 3–5 sentences: your name, age, country and family.', min: 30, minutes: 10, kw: ['my name', 'i am', 'i live', 'family'] },
      { id: 'w2', task: 2, title: 'Task 2 nhập môn: Món ăn yêu thích', prompt: 'Write 3–5 sentences about your favourite food. Say what it is and why you like it.', min: 30, minutes: 10, kw: ['favourite', 'because', 'like', 'eat'] }
    ],
    speaking: [
      { id: 's1', p1: ['What is your name?', 'Where are you from?', 'Do you work or study?', 'What food do you like?', 'Do you have a big family?'],
        cue: { topic: 'Describe your best friend.', points: ['Who is he or she?', 'How old is he or she?', 'What do you do together?'] }, p3: ['Do you like making new friends?', 'Is family important to you?'], prep: 30, talk: 60 }
    ]
  },
  {
    id: 1, name: 'Stage 1 — Elementary', band: '3.5 – 4.5', ico: '🌿', color: '#14B8A6',
    goal: 'Nói và viết về cuộc sống hằng ngày bằng thì hiện tại, quá khứ đơn và câu ghép đơn giản.',
    role: { name: 'Thầy Nền Tảng', style: 'Giải thích ngắn gọn, song ngữ Anh–Việt, sửa lỗi ngữ pháp cơ bản.' },
    vocab: [
      { w: 'usually', p: 'ˈjuːʒuəli', vi: 'thường thường', ex: 'I usually get up at six.' }, { w: 'routine', p: 'ruːˈtiːn', vi: 'thói quen hằng ngày', ex: 'My morning routine is simple.' },
      { w: 'weekend', p: 'ˌwiːkˈend', vi: 'cuối tuần', ex: 'We relax at the weekend.' }, { w: 'hobby', p: 'ˈhɒbi', vi: 'sở thích', ex: 'My hobby is cooking.' },
      { w: 'neighbour', p: 'ˈneɪbə', vi: 'hàng xóm', ex: 'My neighbour is very kind.' }, { w: 'weather', p: 'ˈweðə', vi: 'thời tiết', ex: 'The weather is hot today.' },
      { w: 'expensive', p: 'ɪkˈspensɪv', vi: 'đắt', ex: 'This phone is expensive.' }, { w: 'cheap', p: 'tʃiːp', vi: 'rẻ', ex: 'The tickets are cheap.' },
      { w: 'crowded', p: 'ˈkraʊdɪd', vi: 'đông đúc', ex: 'The bus is crowded.' }, { w: 'quiet', p: 'ˈkwaɪət', vi: 'yên tĩnh', ex: 'My street is quiet.' },
      { w: 'travel', p: 'ˈtrævl', vi: 'đi du lịch', ex: 'I like to travel by train.' }, { w: 'ticket', p: 'ˈtɪkɪt', vi: 'vé', ex: 'I need a ticket.' },
      { w: 'appointment', p: 'əˈpɔɪntmənt', vi: 'cuộc hẹn', ex: 'I have an appointment at ten.' }, { w: 'borrow', p: 'ˈbɒrəʊ', vi: 'mượn', ex: 'Can I borrow your pen?' },
      { w: 'schedule', p: 'ˈʃedjuːl', vi: 'lịch trình', ex: 'My schedule is busy.' }
    ],
    listening: [
      { id: 'l1', title: 'Lời nhắn rủ đi ăn', accent: 'en-US', text: 'Hi Sara, it is Mike. Are you free on Saturday? There is a new Italian restaurant near the station. It opens at six o’clock. The pizza is cheap but the restaurant is usually crowded, so let us meet at five thirty. Call me back.',
        qs: [{ t: 'mcq', q: 'Which day does Mike suggest?', o: ['Friday', 'Saturday', 'Sunday'], a: 1 }, { t: 'mcq', q: 'What is the restaurant like?', o: ['Expensive and quiet', 'Cheap but crowded', 'Far from the station'], a: 1 }, { t: 'gap', q: 'It opens at ___ o’clock.', a: ['six', '6'] }, { t: 'gap', q: 'Let us meet at five ___.', a: ['thirty', '30'] }] },
      { id: 'l2', title: 'Đặt lịch khám', accent: 'en-GB', text: 'Good morning. I would like to book an appointment with Doctor Brown. I have a bad cough. Is Tuesday at ten possible? Sorry, ten is full. How about Wednesday at two fifteen? That is fine. My name is Peter Walsh.',
        qs: [{ t: 'mcq', q: 'What is the patient’s problem?', o: ['A headache', 'A cough', 'A broken arm'], a: 1 }, { t: 'mcq', q: 'The final appointment is…', o: ['Tuesday at ten', 'Wednesday at two fifteen', 'Wednesday at ten'], a: 1 }, { t: 'gap', q: 'Doctor ___', a: 'Brown' }, { t: 'gap', q: 'Patient’s surname: ___', a: 'Walsh' }] }
    ],
    reading: [
      { id: 'r1', title: 'Weekend routines', text: 'Many people in the city work from Monday to Friday, so the weekend is very important for them. On Saturday morning, Ben usually goes to the market to buy fresh vegetables. In the afternoon he plays football with his neighbours in the park. On Sunday, he stays at home. He cleans his flat, cooks a big lunch and calls his grandmother. Ben does not like going out on Sunday evening because the streets are crowded and noisy. He prefers watching a film at home. Last weekend, however, he visited a museum with his sister, and he enjoyed it a lot.',
        gloss: { vegetables: 'rau củ', neighbours: 'hàng xóm', flat: 'căn hộ', grandmother: 'bà', crowded: 'đông đúc', noisy: 'ồn ào', prefers: 'thích hơn', museum: 'bảo tàng', enjoyed: 'thích thú', market: 'chợ', fresh: 'tươi' },
        qs: [{ t: 'tfng', q: 'Ben plays football on Saturday afternoon.', a: 'T' }, { t: 'tfng', q: 'Ben cooks lunch on Sunday.', a: 'T' }, { t: 'tfng', q: 'Ben likes going out on Sunday evening.', a: 'F' }, { t: 'tfng', q: 'Ben’s grandmother lives with him.', a: 'NG' }, { t: 'mcq', q: 'What did Ben do last weekend?', o: ['He stayed at home', 'He visited a museum', 'He played football'], a: 1 }] }
    ],
    writing: [
      { id: 'w1', task: 1, title: 'Task 1: Mô tả bảng số liệu', prompt: 'The table shows how many hours per week men and women spend on three free-time activities. Summarise the information in at least 60 words.', data: ['Activity | Men | Women', 'Watching TV | 10 | 8', 'Reading | 3 | 6', 'Sports | 5 | 3'], min: 60, minutes: 15, kw: ['men', 'women', 'than', 'while', 'hours'] },
      { id: 'w2', task: 2, title: 'Task 2: Thành phố hay thị trấn', prompt: 'Some people like to live in a big city. Others prefer a small town. Which do you prefer? Give reasons. Write at least 80 words.', min: 80, minutes: 20, kw: ['because', 'prefer', 'city', 'town'] }
    ],
    speaking: [
      { id: 's1', p1: ['Tell me about your hometown.', 'What do you usually do at the weekend?', 'Do you like cooking?', 'What is the weather like in your city?', 'Do you prefer buses or taxis?'],
        cue: { topic: 'Describe a place you like to visit.', points: ['Where it is', 'How often you go there', 'What you do there', 'Why you like it'] }, p3: ['Why do people like visiting parks?', 'Are cities too crowded today?'], prep: 45, talk: 90 }
    ]
  },
  {
    id: 2, name: 'Stage 2 — Intermediate', band: '5.0 – 5.5', ico: '🌳', color: '#0EA5E9',
    goal: 'Mô tả biểu đồ, nêu ý kiến có lý do và nghe/đọc thông tin chi tiết.',
    role: { name: 'Coach Ngữ Pháp', style: 'Giải thích bằng tiếng Việt xen thuật ngữ IELTS, chỉ ra lỗi và đưa câu sửa mẫu.' },
    vocab: [
      { w: 'significant', p: 'sɪɡˈnɪfɪkənt', vi: 'đáng kể', ex: 'There was a significant rise in prices.' }, { w: 'increase', p: 'ɪnˈkriːs', vi: 'tăng', ex: 'Sales increased by 20 per cent.' },
      { w: 'decrease', p: 'dɪˈkriːs', vi: 'giảm', ex: 'The number of users decreased.' }, { w: 'environment', p: 'ɪnˈvaɪrənmənt', vi: 'môi trường', ex: 'We must protect the environment.' },
      { w: 'advantage', p: 'ədˈvɑːntɪdʒ', vi: 'lợi thế', ex: 'Cycling has many advantages.' }, { w: 'disadvantage', p: 'ˌdɪsədˈvɑːntɪdʒ', vi: 'bất lợi', ex: 'One disadvantage is the cost.' },
      { w: 'opportunity', p: 'ˌɒpəˈtjuːnəti', vi: 'cơ hội', ex: 'It is a great opportunity to learn.' }, { w: 'public transport', p: 'ˌpʌblɪk ˈtrænspɔːt', vi: 'giao thông công cộng', ex: 'Public transport is cheap here.' },
      { w: 'pollution', p: 'pəˈluːʃn', vi: 'ô nhiễm', ex: 'Traffic causes air pollution.' }, { w: 'tend to', p: 'ˈtend tuː', vi: 'có xu hướng', ex: 'Young people tend to use apps.' },
      { w: 'suffer from', p: 'ˈsʌfə frɒm', vi: 'chịu đựng, bị', ex: 'Many cities suffer from noise.' }, { w: 'according to', p: 'əˈkɔːdɪŋ tuː', vi: 'theo như', ex: 'According to the report, prices rose.' },
      { w: 'benefit', p: 'ˈbenɪfɪt', vi: 'lợi ích', ex: 'Exercise has health benefits.' }, { w: 'majority', p: 'məˈdʒɒrəti', vi: 'đa số', ex: 'The majority of students agreed.' },
      { w: 'fluctuate', p: 'ˈflʌktʃueɪt', vi: 'dao động', ex: 'Prices fluctuate during the year.' }
    ],
    listening: [
      { id: 'l1', title: 'Thông tin bảo tàng', accent: 'en-GB', text: 'Welcome to the City Museum. The museum is open every day except Monday, from nine thirty to five. Tickets cost eight pounds for adults and four pounds for students, but on Fridays entry is free after three o’clock. Guided tours start at eleven and two, and they last about forty-five minutes. Please note that photography is not allowed in the Egyptian gallery.',
        qs: [{ t: 'gap', q: 'The museum is closed on ___.', a: 'Monday' }, { t: 'mcq', q: 'How much is a student ticket?', o: ['£4', '£8', '£12'], a: 0 }, { t: 'mcq', q: 'On Fridays entry is free after…', o: ['two o’clock', 'three o’clock', 'five o’clock'], a: 1 }, { t: 'gap', q: 'Tours last about ___ minutes.', a: ['forty-five', 'forty five', '45'] }] },
      { id: 'l2', title: 'Bài nói về tái chế', accent: 'en-US', text: 'Today I want to talk about recycling in our city. Ten years ago, only fifteen percent of household waste was recycled. Now the figure is around forty-five percent. The main reason is the free collection of plastic and paper. However, glass is still a problem, because many residents do not have special bins. The council plans to provide them next year.',
        qs: [{ t: 'gap', q: 'Today around ___ percent is recycled.', a: ['forty-five', 'forty five', '45'] }, { t: 'mcq', q: 'What is the main reason for the improvement?', o: ['Free collection', 'Fines for rubbish', 'School lessons'], a: 0 }, { t: 'mcq', q: 'Which material is still a problem?', o: ['Paper', 'Plastic', 'Glass'], a: 2 }, { t: 'mcq', q: 'When will the council provide bins?', o: ['This month', 'Next year', 'In ten years'], a: 1 }] }
    ],
    reading: [
      { id: 'r1', title: 'The rise of cycling', text: 'In the past twenty years, cycling has become one of the fastest-growing forms of transport in many European cities. In 2000, only five per cent of commuters in the city of Aldport rode a bike to work. By 2020 the figure had reached thirty per cent. Several factors explain this change. First, the city built more than two hundred kilometres of protected bike lanes, which made cycling safer. Second, petrol prices rose sharply, so many people looked for a cheaper way to travel. Third, employers began to offer showers and secure parking for staff. Not everyone is happy, however. Some drivers complain that bike lanes take space from cars and increase traffic jams. Local shops, on the other hand, report that cyclists visit more often than drivers, even though they spend less on each visit. City officials say they will continue to invest in cycling because it reduces pollution and improves public health.',
        gloss: { commuters: 'người đi làm hằng ngày', factors: 'yếu tố', protected: 'được bảo vệ', sharply: 'mạnh, đột ngột', employers: 'nhà tuyển dụng', secure: 'an toàn', complain: 'phàn nàn', invest: 'đầu tư', reduces: 'giảm', public: 'công cộng', figure: 'con số', traffic: 'giao thông' },
        qs: [{ t: 'tfng', q: 'Thirty per cent of commuters in Aldport cycled in 2020.', a: 'T' }, { t: 'tfng', q: 'The city built fewer than two hundred kilometres of bike lanes.', a: 'F' }, { t: 'tfng', q: 'Employers offered free bicycles to staff.', a: 'NG' }, { t: 'tfng', q: 'Cyclists spend more money per visit than drivers.', a: 'F' }, { t: 'tfng', q: 'The mayor plans to run for election again.', a: 'NG' }, { t: 'mcq', q: 'Why will officials keep investing in cycling?', o: ['It is cheaper than roads', 'It reduces pollution and improves health', 'It attracts tourists'], a: 1 }] }
    ],
    writing: [
      { id: 'w1', task: 1, title: 'Task 1: Biểu đồ đường', prompt: 'The table shows the percentage of people who cycle to work in one city. Summarise the information by selecting and reporting the main features. Write at least 100 words.', data: ['Year | Cyclists (%)', '2000 | 5', '2005 | 8', '2010 | 15', '2015 | 22', '2020 | 30'], min: 100, minutes: 20, kw: ['increased', 'from', 'to', 'per cent', 'steadily'] },
      { id: 'w2', task: 2, title: 'Task 2: Giao thông công cộng miễn phí', prompt: 'Some people think public transport should be free for everyone. To what extent do you agree or disagree? Give reasons and examples. Write at least 150 words.', min: 150, minutes: 25, kw: ['agree', 'because', 'for example', 'however', 'public transport'] }
    ],
    speaking: [
      { id: 's1', p1: ['What kind of transport do you use every day?', 'Do you enjoy shopping online?', 'How do you usually spend your evenings?', 'Is it easy to find a job in your town?', 'What did you study at school?'],
        cue: { topic: 'Describe a journey you enjoyed.', points: ['Where you went', 'Who you travelled with', 'How you travelled', 'Why you enjoyed it'] }, p3: ['How has transport changed in your country?', 'Should governments spend more on public transport?'], prep: 60, talk: 120 }
    ]
  },
  {
    id: 3, name: 'Stage 3 — Upper-Intermediate', band: '6.0 – 7.0', ico: '🌲', color: '#8B5CF6',
    goal: 'Lập luận hai chiều, dùng từ vựng học thuật và câu phức đúng mục tiêu Band 6.5–7.',
    role: { name: 'Examiner Coach', style: 'Nói chủ yếu bằng tiếng Anh đơn giản, bám 4 tiêu chí chấm của IELTS, đưa câu nâng band.' },
    vocab: [
      { w: 'mitigate', p: 'ˈmɪtɪɡeɪt', vi: 'giảm nhẹ', ex: 'Trees help mitigate the effects of heat.' }, { w: 'sustainable', p: 'səˈsteɪnəbl', vi: 'bền vững', ex: 'We need sustainable energy.' },
      { w: 'consequently', p: 'ˈkɒnsɪkwəntli', vi: 'do đó', ex: 'Consequently, sales fell.' }, { w: 'contribute to', p: 'kənˈtrɪbjuːt tuː', vi: 'góp phần vào', ex: 'Sugar contributes to obesity.' },
      { w: 'undermine', p: 'ˌʌndəˈmaɪn', vi: 'làm suy yếu', ex: 'Cheating undermines trust.' }, { w: 'controversial', p: 'ˌkɒntrəˈvɜːʃl', vi: 'gây tranh cãi', ex: 'It is a controversial law.' },
      { w: 'foster', p: 'ˈfɒstə', vi: 'thúc đẩy, nuôi dưỡng', ex: 'Schools should foster creativity.' }, { w: 'deteriorate', p: 'dɪˈtɪəriəreɪt', vi: 'xấu đi', ex: 'Air quality has deteriorated.' },
      { w: 'widespread', p: 'ˈwaɪdspred', vi: 'phổ biến rộng', ex: 'Smartphone use is widespread.' }, { w: 'outweigh', p: 'ˌaʊtˈweɪ', vi: 'nặng hơn, vượt trội hơn', ex: 'The benefits outweigh the costs.' },
      { w: 'implement', p: 'ˈɪmplɪment', vi: 'triển khai', ex: 'The plan was implemented in 2022.' }, { w: 'tackle', p: 'ˈtækl', vi: 'giải quyết', ex: 'Governments must tackle poverty.' },
      { w: 'resilient', p: 'rɪˈzɪliənt', vi: 'kiên cường, phục hồi nhanh', ex: 'Children are often resilient.' }, { w: 'inevitable', p: 'ɪnˈevɪtəbl', vi: 'không thể tránh', ex: 'Change is inevitable.' },
      { w: 'a double-edged sword', p: 'ə ˌdʌbl edʒd ˈsɔːd', vi: 'con dao hai lưỡi', ex: 'Social media is a double-edged sword.' },
      // Bộ tài liệu IELTS 4 kỹ năng 27/12/2026 (mitigate, proliferation, paradigm shift đã có sẵn nên không lặp lại)
      { w: 'deposit', p: 'dɪˈpɒzɪt', vi: 'tiền đặt cọc', ex: '' },
      { w: 'refundable', p: 'rɪˈfʌndəbl', vi: 'được hoàn lại', ex: 'Paraphrase: money back guarantee' },
      { w: 'wheelchair access', p: 'ˈwiːltʃeər ˌækses', vi: 'lối đi cho xe lăn', ex: 'Paraphrase: disabled-friendly entrance' },
      { w: 'off-peak hours', p: 'ˌɒf piːk ˈaʊəz', vi: 'giờ thấp điểm', ex: 'Paraphrase: quieter times of the day' },
      { w: 'refurbishment', p: 'ˌriːˈfɜːbɪʃmənt', vi: 'sự tân trang, sửa chữa', ex: 'Paraphrase: renovation / upgrade' },
      { w: 'designated area', p: 'ˌdezɪɡneɪtɪd ˈeəriə', vi: 'khu vực được chỉ định', ex: 'Paraphrase: assigned zone / specific spot' },
      { w: 'complimentary', p: 'ˌkɒmplɪˈmentri', vi: 'miễn phí (dịch vụ kèm theo)', ex: 'Paraphrase: free of charge / at no cost' },
      { w: 'methodology', p: 'ˌmeθəˈdɒlədʒi', vi: 'phương pháp nghiên cứu', ex: 'Paraphrase: approach to the study' },
      { w: 'empirical evidence', p: 'ɪmˌpɪrɪkl ˈevɪdəns', vi: 'bằng chứng thực nghiệm', ex: 'Paraphrase: real-world data' },
      { w: 'skew the results', p: 'ˌskjuː ðə rɪˈzʌlts', vi: 'làm sai lệch kết quả', ex: 'Paraphrase: distort the findings' },
      { w: 'biodiversity loss', p: 'ˌbaɪəʊdaɪˈvɜːsəti lɒs', vi: 'sự suy giảm đa dạng sinh học', ex: 'Paraphrase: decline in species variety' },
      { w: 'longitudinal study', p: 'ˌlɒŋɡɪˌtjuːdɪnl ˈstʌdi', vi: 'nghiên cứu theo chiều dọc', ex: 'Paraphrase: research over several years' },
      { w: 'indigenous', p: 'ɪnˈdɪdʒənəs', vi: 'bản địa, địa phương', ex: 'Indigenous tribes cultivated ancient grains across the valley.' },
      { w: 'cultivate', p: 'ˈkʌltɪveɪt', vi: 'canh tác, nuôi dưỡng', ex: 'Indigenous tribes cultivated ancient grains across the valley.' },
      { w: 'archaeological', p: 'ˌɑːkiəˈlɒdʒɪkl', vi: 'thuộc khảo cổ học', ex: '' },
      { w: 'resilience', p: 'rɪˈzɪliəns', vi: 'khả năng phục hồi, thích nghi', ex: '' },
      { w: 'incentive', p: 'ɪnˈsentɪv', vi: 'động lực, chính sách khuyến khích', ex: 'Financial incentives accelerated the adoption of solar panels.' },
      { w: 'cognitive bias', p: 'ˌkɒɡnətɪv ˈbaɪəs', vi: 'thiên kiến nhận thức', ex: '' },
      { w: 'unequivocal', p: 'ˌʌnɪˈkwɪvəkl', vi: 'rõ ràng, không thể chối cãi', ex: '' },
      { w: 'automate routine tasks', p: 'ˌɔːtəmeɪt ruːˌtiːn ˈtɑːsks', vi: 'tự động hóa tác vụ lặp lại', ex: '' },
      { w: 'reskill the workforce', p: 'ˌriːˌskɪl ðə ˈwɜːkfɔːs', vi: 'đào tạo lại lực lượng lao động', ex: '' },
      { w: 'emotional intelligence', p: 'ɪˌməʊʃənl ɪnˈtelɪdʒəns', vi: 'trí tuệ cảm xúc', ex: '' },
      { w: 'irreplaceable human judgment', p: 'ˌɪrɪˈpleɪsəbl ˌhjuːmən ˈdʒʌdʒmənt', vi: 'phán đoán không thể thay thế của con người', ex: '' },
      { w: 'early bird', p: 'ˈɜːli bɜːd', vi: 'người dậy sớm', ex: '' },
      { w: 'night owl', p: 'ˈnaɪt aʊl', vi: 'cú đêm', ex: '' },
      { w: 'peak productivity', p: 'ˌpiːk ˌprɒdʌkˈtɪvəti', vi: 'năng suất đỉnh cao', ex: '' },
      { w: 'commute to work', p: 'kəˌmjuːt tə ˈwɜːk', vi: 'đi làm hàng ngày', ex: '' },
      { w: 'avoid traffic congestion', p: 'əˌvɔɪd ˈtræfɪk kənˌdʒestʃən', vi: 'tránh tắc đường', ex: '' },
      { w: 'cost-effective', p: 'ˌkɒst ɪˈfektɪv', vi: 'tiết kiệm chi phí', ex: '' },
      { w: 'pick up a skill', p: 'ˌpɪk ʌp ə ˈskɪl', vi: 'học một kỹ năng mới', ex: '' },
      { w: 'steep learning curve', p: 'ˌstiːp ˈlɜːnɪŋ kɜːv', vi: 'khó học ở giai đoạn đầu', ex: '' },
      { w: 'hands-on practice', p: 'ˌhændz ɒn ˈpræktɪs', vi: 'thực hành trực tiếp', ex: '' },
      { w: 'streamline my daily routine', p: 'ˌstriːmlaɪn maɪ ˌdeɪli ruːˈtiːn', vi: 'tối ưu hóa thói quen hàng ngày', ex: '' },
      { w: 'boost my confidence', p: 'ˌbuːst maɪ ˈkɒnfɪdəns', vi: 'tăng sự tự tin', ex: '' },
      // Bộ tài liệu cập nhật IELTS 29/12/2026 (peer review, erosion, navigate, vulnerable, refreshments, social cohesion, stabilise, correlate đã có sẵn nên không lặp lại)
      { w: 'tenancy agreement', p: 'ˈtenənsi əˌɡriːmənt', vi: 'hợp đồng thuê nhà', ex: 'Paraphrase: rental contract / lease' },
      { w: 'lost property', p: 'ˌlɒst ˈprɒpəti', vi: 'tài sản thất lạc', ex: 'Paraphrase: misplaced belongings' },
      { w: 'utility bills', p: 'juːˈtɪləti bɪlz', vi: 'hóa đơn điện nước, tiện ích', ex: 'Paraphrase: gas, water and electricity charges' },
      { w: 'venue capacity', p: 'ˈvenjuː kəˌpæsəti', vi: 'sức chứa của địa điểm', ex: 'Paraphrase: maximum number of attendees' },
      { w: 'registration desk', p: 'ˌredʒɪˈstreɪʃn desk', vi: 'bàn đăng ký, lễ tân', ex: 'Paraphrase: sign-in counter / reception' },
      { w: 'literature review', p: 'ˈlɪtrətʃə rɪˌvjuː', vi: 'tổng quan tài liệu nghiên cứu', ex: 'Paraphrase: summary of previous studies' },
      { w: 'conservation effort', p: 'ˌkɒnsəˈveɪʃn ˌefət', vi: 'nỗ lực bảo tồn', ex: 'Paraphrase: protection initiative' },
      { w: 'habitat fragmentation', p: 'ˈhæbɪtæt ˌfræɡmenˌteɪʃn', vi: 'sự chia cắt môi trường sống', ex: 'Paraphrase: splitting up natural areas' },
      { w: 'nocturnal', p: 'nɒkˈtɜːnl', vi: 'hoạt động về đêm', ex: 'Owls are nocturnal birds that hunt after dark.' },
      { w: 'topography', p: 'təˈpɒɡrəfi', vi: 'địa hình', ex: 'The topography of the region affects where birds rest.' },
      { w: 'bleaching', p: 'ˈbliːtʃɪŋ', vi: 'sự tẩy trắng (san hô)', ex: 'Prolonged thermal stress leads to widespread coral bleaching.' },
      { w: 'symbiosis', p: 'ˌsɪmbaɪˈəʊsɪs', vi: 'mối quan hệ cộng sinh', ex: 'Corals live in symbiosis with microscopic algae.' },
      { w: 'thermal stress', p: 'ˌθɜːml ˈstres', vi: 'căng thẳng nhiệt độ', ex: 'Thermal stress makes corals expel their algae.' },
      { w: 'encroachment', p: 'ɪnˈkrəʊtʃmənt', vi: 'sự xâm lấn', ex: 'Planting grass can slow the encroachment of the desert.' },
      { w: 'well-rounded development', p: 'ˌwel ˌraʊndɪd dɪˈveləpmənt', vi: 'phát triển toàn diện', ex: 'Sport and music support the well-rounded development of students.' },
      { w: 'strike a balance', p: 'ˌstraɪk ə ˈbæləns', vi: 'cân bằng (giữa A và B)', ex: 'Students must strike a balance between study and rest.' },
      { w: 'communal green spaces', p: 'ˌkɒmjʊnl ˌɡriːn ˈspeɪsɪz', vi: 'không gian xanh cộng đồng', ex: 'Every district needs communal green spaces.' },
      { w: 'declutter my workspace', p: 'diːˌklʌtə maɪ ˈwɜːkspeɪs', vi: 'dọn gọn nơi làm việc', ex: 'I declutter my workspace every Friday.' },
      { w: 'boost my concentration', p: 'ˌbuːst maɪ ˌkɒnsnˈtreɪʃn', vi: 'tăng sự tập trung', ex: 'A tidy desk helps to boost my concentration.' },
      { w: 'neat freak', p: 'ˈniːt friːk', vi: 'người sạch sẽ thái quá', ex: 'My sister is a neat freak and cleans her room twice a day.' },
      { w: 'hold sentimental value', p: 'ˌhəʊld ˌsentɪˌmentl ˈvæljuː', vi: 'mang giá trị kỷ niệm', ex: 'These old letters hold sentimental value for me.' },
      { w: 'pass down through generations', p: 'ˌpɑːs ˌdaʊn θruː ˌdʒenəˈreɪʃnz', vi: 'truyền qua nhiều thế hệ', ex: 'It is a recipe passed down through generations.' },
      { w: 'meticulous planner', p: 'məˌtɪkjələs ˈplænə', vi: 'người lập kế hoạch tỉ mỉ', ex: 'My manager is a meticulous planner.' },
      { w: 'keep track of deadlines', p: 'kiːp ˌtræk əv ˈdedlaɪnz', vi: 'theo dõi hạn chót', ex: 'I use a calendar to keep track of deadlines.' },
      { w: 'prioritise tasks', p: 'praɪˌɒrɪtaɪz ˈtɑːsks', vi: 'ưu tiên công việc', ex: 'Good managers know how to prioritise tasks.' }
    ],
    listening: [
      { id: 'l1', title: 'Thảo luận nhóm về nhà ở', accent: 'en-GB', text: 'Anna: So, for our urban planning project, should we compare housing costs or transport links? Ben: I think transport is more interesting. Housing data is widely available, but nobody has really examined how commuting times affect wages. Anna: True, although we would need survey data, and that might take weeks. Ben: Then let us combine both. We can use the census for housing and interview about twenty commuters. Anna: Fine. I will draft the questionnaire by Thursday, and you can contact the council about the census figures.',
        qs: [{ t: 'mcq', q: 'Why does Ben prefer transport?', o: ['Data is easy to find', 'It has been little studied', 'It is shorter'], a: 1 }, { t: 'mcq', q: 'What worries Anna about surveys?', o: ['They cost too much', 'They take a long time', 'People refuse to answer'], a: 1 }, { t: 'gap', q: 'They will interview about ___ commuters.', a: ['twenty', '20'] }, { t: 'gap', q: 'Anna will draft the questionnaire by ___.', a: 'Thursday' }] },
      { id: 'l2', title: 'Bài giảng về giấc ngủ', accent: 'en-US', text: 'Research suggests that teenagers need around nine hours of sleep, yet surveys show that most get fewer than seven. One study followed three hundred students for two years. Those who slept less than six hours scored on average twelve percent lower in memory tests. Interestingly, simply starting school an hour later improved attendance, though it did not significantly change exam results. The researchers conclude that sleep is necessary but not sufficient for better grades.',
        qs: [{ t: 'gap', q: 'Teenagers need around ___ hours of sleep.', a: ['nine', '9'] }, { t: 'gap', q: 'The study followed ___ students.', a: ['three hundred', '300'] }, { t: 'mcq', q: 'A later school start improved…', o: ['exam results', 'attendance', 'memory scores'], a: 1 }, { t: 'mcq', q: 'The researchers conclude that sleep is…', o: ['the only factor for grades', 'unimportant', 'necessary but not enough'], a: 2 }] },
      { id: 'l3', extra: 1, title: 'Điền từ & Paraphrase Part 1–4 (27/12)', accent: 'en-GB', text: 'Part 1. Guests must pay a refundable fee of $50 when booking the community hall, which is returned if the room is left clean. Part 2. During the refurbishment of the East Wing, visitors should use the temporary entrance near the gift shop. Part 3. Dr. Patel warned that using a very small sample size could skew the results of the entire survey. Part 4. Urban green roofs help to mitigate the urban heat island effect during summer months.',
        note: [
          { h: 'Part 1 (Hội thoại đời sống)', r: [['deposit / refundable', '(n / adj) tiền đặt cọc / được hoàn lại ≈ money back guarantee'], ['wheelchair access', '(n phr) lối đi cho xe lăn ≈ disabled-friendly entrance'], ['off-peak hours', '(n phr) giờ thấp điểm ≈ quieter times of the day']] },
          { h: 'Part 2 (Độc thoại hướng dẫn)', r: [['refurbishment', '(n) sự tân trang, sửa chữa ≈ renovation / upgrade'], ['designated area', '(n phr) khu vực được chỉ định ≈ assigned zone / specific spot'], ['complimentary', '(adj) miễn phí (dịch vụ kèm theo) ≈ free of charge / at no cost']] },
          { h: 'Part 3 (Thảo luận học thuật)', r: [['methodology', '(n) phương pháp nghiên cứu ≈ approach to the study'], ['empirical evidence', '(n phr) bằng chứng thực nghiệm ≈ real-world data'], ['skew the results', '(v phr) làm sai lệch kết quả ≈ distort the findings']] },
          { h: 'Part 4 (Bài giảng học thuật)', r: [['mitigate', '(v) giảm thiểu tác động xấu ≈ reduce the severity of'], ['biodiversity loss', '(n phr) sự suy giảm đa dạng sinh học ≈ decline in species variety'], ['longitudinal study', '(n phr) nghiên cứu theo chiều dọc ≈ research over several years']] }
        ],
        qs: [{ t: 'gap', q: '[Part 1 - Đặt phòng] Guests must pay a ___ fee of $50 when booking the community hall, which is returned if the room is left clean.', a: 'refundable' }, { t: 'gap', q: '[Part 2 - Tham quan bảo tàng] During the ___ of the East Wing, visitors should use the temporary entrance near the gift shop.', a: 'refurbishment' }, { t: 'gap', q: '[Part 3 - Đồ án sinh viên] Dr. Patel warned that using a very small sample size could ___ of the entire survey. (cụm 3 từ)', a: 'skew the results' }, { t: 'gap', q: '[Part 4 - Bài giảng môi trường] Urban green roofs help to ___ the urban heat island effect during summer months.', a: 'mitigate' }] },
      { id: 'l4', extra: 1, title: 'Điền từ & Paraphrase Part 1–4 (29/12)', accent: 'en-GB', text: 'Part 1. Before moving in, tenants must sign a twelve-month tenancy agreement and pay the first month’s rent. Part 2. All attendees are requested to collect their name badges at the registration desk near the main lobby. Part 3. The tutor suggested expanding the literature review by including at least five journals published after 2020. Part 4. Planting coastal vegetation is an effective way to prevent severe beach erosion during winter storms.',
        note: [
          { h: 'Part 1 (Thuê nhà & Đặt chỗ)', r: [['tenancy agreement', '(n phr) hợp đồng thuê nhà ≈ rental contract / lease'], ['lost property', '(n phr) tài sản thất lạc ≈ misplaced belongings'], ['utility bills', '(n phr) hóa đơn điện nước, tiện ích ≈ gas, water and electricity charges']] },
          { h: 'Part 2 (Sự kiện & Cơ sở vật chất)', r: [['venue capacity', '(n phr) sức chứa địa điểm ≈ maximum number of attendees'], ['registration desk', '(n phr) bàn đăng ký, lễ tân ≈ sign-in counter / reception'], ['refreshments', '(n) đồ ăn nhẹ và nước uống ≈ light snacks and beverages']] },
          { h: 'Part 3 (Thảo luận học thuật)', r: [['peer review', '(n phr) đánh giá ngang hàng ≈ feedback from classmates'], ['literature review', '(n phr) tổng quan tài liệu nghiên cứu ≈ summary of previous studies'], ['correlate with', '(v phr) tương quan, có liên hệ với ≈ be closely linked to']] },
          { h: 'Part 4 (Bài giảng môi trường)', r: [['erosion', '(n) sự xói mòn ≈ wearing away of soil/coast'], ['conservation effort', '(n phr) nỗ lực bảo tồn ≈ protection initiative'], ['habitat fragmentation', '(n phr) sự chia cắt môi trường sống ≈ splitting up natural areas']] }
        ],
        qs: [{ t: 'gap', q: '[Part 1 - Thuê căn hộ] Before moving in, tenants must sign a twelve-month ___ and pay the first month’s rent. (tối đa 2 từ)', a: 'tenancy agreement' }, { t: 'gap', q: '[Part 2 - Hội thảo] All attendees are requested to collect their name badges at the ___ near the main lobby. (tối đa 2 từ)', a: 'registration desk' }, { t: 'gap', q: '[Part 3 - Thảo luận đề tài] The tutor suggested expanding the ___ by including at least five journals published after 2020. (tối đa 2 từ)', a: 'literature review' }, { t: 'gap', q: '[Part 4 - Sinh thái biển] Planting coastal vegetation is an effective way to prevent severe beach ___ during winter storms. (tối đa 2 từ)', a: 'erosion' }] }
    ],
    reading: [
      { id: 'r1', title: 'Green spaces and the city', text: 'Urban planners have long argued that parks are more than decoration. A growing body of research indicates that access to green space is associated with lower stress, better physical health and stronger community ties. A decade-long study in Northbridge found that residents living within five hundred metres of a park reported fewer symptoms of anxiety than those living further away. Critics, however, point out that such studies cannot prove causation: healthier, wealthier people may simply choose to live near parks. To address this, a recent experiment converted twenty vacant lots into small gardens in one neighbourhood while leaving similar lots untouched in another. After eighteen months, residents near the new gardens reported feeling safer, and local crime fell by nine per cent. Nevertheless, the authors warn that green projects can raise property prices, which may force lower-income families to move away, undermining the very communities the projects were meant to help. They recommend that cities combine new parks with measures to keep housing affordable.',
        gloss: { associated: 'có liên quan', anxiety: 'lo âu', causation: 'quan hệ nhân quả', vacant: 'bỏ trống', lots: 'lô đất', untouched: 'không đụng tới', affordable: 'giá phải chăng', undermining: 'làm suy yếu', neighbourhood: 'khu phố', decade: 'thập kỷ', residents: 'cư dân', measures: 'biện pháp' },
        qs: [{ t: 'tfng', q: 'Residents near parks in Northbridge reported less anxiety.', a: 'T' }, { t: 'tfng', q: 'The authors accept that the early studies prove parks cause better health.', a: 'F' }, { t: 'tfng', q: 'The experiment lasted eighteen months.', a: 'T' }, { t: 'tfng', q: 'Crime fell by nine per cent in both neighbourhoods.', a: 'F' }, { t: 'tfng', q: 'The new gardens were paid for by private companies.', a: 'NG' }, { t: 'mcq', q: 'What risk do the authors mention?', o: ['Gardens attract crime', 'Higher property prices may displace poorer families', 'Parks are too expensive to maintain'], a: 1 }] },
      { id: 'r2', extra: 1, title: 'Vertical farming (27/12)', text: 'Recent urban studies highlight that cities adopting vertical farming experience a modest reduction in food transportation emissions. However, critics argue that the substantial electricity required for artificial LED lighting currently offsets these environmental benefits, unless the facilities are powered entirely by renewable energy sources.',
        note: [
          { h: 'Passage 1 (Mô tả, lịch sử)', r: [['indigenous', '(adj) bản địa, địa phương'], ['cultivate', '(v) canh tác, nuôi dưỡng'], ['archaeological', '(adj) thuộc khảo cổ học'], ['Ví dụ:', 'Indigenous tribes cultivated ancient grains across the valley.']] },
          { h: 'Passage 2 (Khoa học, xã hội)', r: [['resilience', '(n) khả năng phục hồi, thích nghi'], ['proliferation', '(n) sự gia tăng nhanh chóng'], ['incentive', '(n) động lực, chính sách khuyến khích'], ['Ví dụ:', 'Financial incentives accelerated the adoption of solar panels.']] },
          { h: 'Passage 3 (Lập luận trừu tượng)', r: [['cognitive bias', '(n phr) thiên kiến nhận thức'], ['paradigm shift', '(n phr) sự thay đổi hệ hình/tư duy'], ['unequivocal', '(adj) rõ ràng, không thể chối cãi'], ['Ví dụ:', 'The discovery triggered a paradigm shift in modern neuroscience.']] }
        ],
        gloss: { urban: 'thuộc đô thị', highlight: 'nêu bật', adopting: 'áp dụng', vertical: 'thẳng đứng', modest: 'khiêm tốn, không lớn', reduction: 'sự giảm', emissions: 'khí thải', critics: 'người chỉ trích', substantial: 'đáng kể', artificial: 'nhân tạo', offsets: 'bù trừ, triệt tiêu', facilities: 'cơ sở', entirely: 'hoàn toàn', renewable: 'tái tạo' },
        qs: [{ t: 'tfng', q: 'Vertical farming has completely eliminated food transportation emissions in major cities.', a: 'F', why: 'Bài chỉ nói “modest reduction”, không phải “completely eliminated”.' }, { t: 'tfng', q: 'Critics believe artificial lighting consumes a significant amount of electrical power.', a: 'T', why: '“substantial electricity required”.' }, { t: 'tfng', q: 'Most vertical farms in Europe are currently powered by wind energy.', a: 'NG', why: 'Bài không nhắc đến châu Âu hay điện gió.' }] },
      { id: 'r3', extra: 1, title: 'Coral reef ecosystems (29/12)', text: 'Coral reefs depend on a delicate symbiosis with microscopic algae that supply up to 90% of their energy. When ocean temperatures remain elevated for weeks, corals expel these algae, causing bleaching. While bleached corals are not immediately dead, they become far more vulnerable to disease and starvation if water temperatures fail to drop promptly.',
        note: [
          { h: 'Passage 1 (Di cư & Địa lý)', r: [['navigate', '(v) định hướng, di chuyển'], ['nocturnal', '(adj) hoạt động về đêm'], ['topography', '(n) địa hình'], ['Ví dụ:', 'Many migratory birds navigate using the Earth’s magnetic field.']] },
          { h: 'Passage 2 (Rạn san hô & Khí hậu)', r: [['bleaching', '(n) sự tẩy trắng (san hô)'], ['symbiosis', '(n) mối quan hệ cộng sinh'], ['thermal stress', '(n phr) căng thẳng nhiệt độ'], ['Ví dụ:', 'Prolonged thermal stress leads to widespread coral bleaching.']] },
          { h: 'Passage 3 (Cồn cát & Sinh thái)', r: [['encroachment', '(n) sự xâm lấn'], ['stabilise', '(v) làm ổn định'], ['vulnerable', '(adj) dễ bị tổn thương'], ['Ví dụ:', 'Deep-rooted grasses help stabilise shifting desert sand dunes.']] }
        ],
        gloss: { coral: 'san hô', reefs: 'rạn (san hô)', delicate: 'mong manh', symbiosis: 'sự cộng sinh', microscopic: 'rất nhỏ, chỉ thấy qua kính hiển vi', algae: 'tảo', supply: 'cung cấp', elevated: 'tăng cao', expel: 'đẩy ra', bleaching: 'sự tẩy trắng', bleached: 'bị tẩy trắng', immediately: 'ngay lập tức', vulnerable: 'dễ bị tổn thương', starvation: 'sự chết đói', promptly: 'nhanh chóng, kịp thời' },
        qs: [{ t: 'tfng', q: 'Microscopic algae provide the majority of energy required by coral reefs.', a: 'T', why: '“supply up to 90% of their energy”.' }, { t: 'tfng', q: 'Coral bleaching always results in the instant death of the entire reef.', a: 'F', why: 'Bài nói san hô bị tẩy trắng “not immediately dead”.' }, { t: 'tfng', q: 'Scientists have developed artificial algae to replace those lost during bleaching.', a: 'NG', why: 'Bài không nhắc đến tảo nhân tạo.' }] }
    ],
    writing: [
      { id: 'w1', task: 1, title: 'Task 1: So sánh nhiều quốc gia', prompt: 'The table shows the share of electricity from renewable sources in four countries. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.', data: ['Country | 2010 (%) | 2020 (%)', 'Norway | 96 | 98', 'Germany | 17 | 46', 'Japan | 10 | 20', 'Australia | 8 | 27'], min: 150, minutes: 20, kw: ['whereas', 'while', 'highest', 'rose', 'compared', 'overall'] },
      { id: 'w2', task: 2, title: 'Task 2: Thảo luận hai quan điểm', prompt: 'Some people believe that universities should focus on providing academic skills, while others think they should prepare students for the workplace. Discuss both views and give your own opinion. Write at least 250 words.', min: 250, minutes: 40, kw: ['on the one hand', 'on the other hand', 'in my opinion', 'for instance', 'in conclusion', 'whereas'] },
      { id: 'w3', extra: 1, mini: 1, task: 1, title: 'Task 1: Viết Overview (27/12)', prompt: 'The graph below shows the percentage of households using renewable energy in four countries between 2010 and 2025. Hãy viết 2 câu cho phần Overview nêu xu hướng tổng thể và nước cao nhất/thấp nhất. (Tài liệu không kèm biểu đồ: hãy tự giả định số liệu của 4 nước.)', min: 25, minutes: 5, kw: ['overall', 'highest', 'lowest'],
        note: [
          { h: 'Tăng mạnh / Giảm mạnh', r: [['witness a sharp surge', ''], ['experience a steep decline', ''], ['Ví dụ:', 'Online sales witnessed a sharp surge between 2018 and 2022.']] },
          { h: 'Ổn định / Dao động', r: [['remain relatively stable / plateau', ''], ['fluctuate mildly around', ''], ['Ví dụ:', 'Unemployment rates plateaued at roughly 5% for three years.']] },
          { h: 'So sánh đối chiếu', r: [['account for the largest proportion', ''], ['outstrip / surpass', ''], ['Ví dụ:', 'Solar energy outstripped wind power in total output by 2025.']] }
        ] },
      { id: 'w4', extra: 1, mini: 1, task: 2, title: 'Task 2: Thesis về AI & việc làm (27/12)', prompt: 'As artificial intelligence becomes more capable of performing complex tasks, many people believe that human workers will soon be replaced in most industries. To what extent do you agree or disagree? Viết 1 câu Thesis Statement thể hiện lập trường cân bằng (Partially Agree/Disagree).', min: 15, minutes: 5, kw: ['while'],
        note: [
          { h: 'Từ vựng chủ đề (Collocations)', r: [['automate routine tasks', 'tự động hóa tác vụ lặp lại'], ['reskill the workforce', 'đào tạo lại lực lượng lao động'], ['emotional intelligence', 'trí tuệ cảm xúc'], ['irreplaceable human judgment', 'phán đoán không thể thay thế của con người']] },
          { h: 'Cấu trúc câu nâng cao (Đảo ngữ / Nhượng bộ)', r: [['Mẫu:', 'While AI undeniably enhances operational efficiency across various sectors, it remains incapable of replicating genuine human empathy and ethical reasoning.']] }
        ] },
      { id: 'w5', extra: 1, task: 2, title: 'Task 2: AI & việc làm, bài đầy đủ (27/12)', prompt: 'As artificial intelligence becomes more capable of performing complex tasks, many people believe that human workers will soon be replaced in most industries. To what extent do you agree or disagree? Write at least 250 words.', min: 250, minutes: 40, kw: ['automate', 'reskill', 'emotional intelligence', 'human judgment', 'while'],
        note: [
          { h: 'Từ vựng chủ đề (Collocations)', r: [['automate routine tasks', 'tự động hóa tác vụ lặp lại'], ['reskill the workforce', 'đào tạo lại lực lượng lao động'], ['emotional intelligence', 'trí tuệ cảm xúc'], ['irreplaceable human judgment', 'phán đoán không thể thay thế của con người']] },
          { h: 'Cấu trúc câu nâng cao (Đảo ngữ / Nhượng bộ)', r: [['Mẫu:', 'While AI undeniably enhances operational efficiency across various sectors, it remains incapable of replicating genuine human empathy and ethical reasoning.']] }
        ] },
      { id: 'w6', extra: 1, mini: 1, task: 1, title: 'Task 1: Overview quy trình lọc nước (29/12)', prompt: 'The diagram below shows how a simple water filter produces clean drinking water. Hãy viết 2 câu cho phần Overview nêu tổng số lớp lọc và nguyên lý hoạt động chính. (Tài liệu không kèm sơ đồ: hãy tự giả định số lớp lọc.)', min: 25, minutes: 5, kw: ['overall', 'layers', 'impurities'],
        note: [
          { h: 'Quy trình (Process)', r: [['pass through multiple layers of...', ''], ['sedimentation chamber / filter out impurities', ''], ['Ví dụ:', 'Raw water passes through multiple layers of sand and charcoal to filter out impurities.']] },
          { h: 'Thay đổi bản đồ (Map)', r: [['be demolished to make way for', ''], ['undergo significant redevelopment', ''], ['Ví dụ:', 'The old factory will be demolished to make way for a modern pedestrian zone.']] },
          { h: 'So sánh biểu đồ', r: [['fluctuate noticeably over the period', ''], ['peak at / constitute the smallest share', ''], ['Ví dụ:', 'Snow depth fluctuated noticeably over the period, peaking at nearly 450 cm in March.']] },
          { h: 'Câu mẫu mở bài Task 1 (Process)', r: [['Mẫu:', 'The diagram illustrates the multi-stage mechanism through which contaminated water is converted into clean drinking water.']] }
        ] },
      { id: 'w7', extra: 1, mini: 1, task: 2, title: 'Task 2: Topic Sentence về hoạt động ngoại khóa (29/12)', prompt: 'Full-time university students spend a lot of time studying. Some say they should do other activities too. To what extent do you agree or disagree? Viết 1 câu Topic Sentence ủng hộ quan điểm sinh viên nên tham gia hoạt động ngoại khóa bên cạnh việc học.', min: 15, minutes: 5, kw: ['extracurricular', 'well-rounded'],
        note: [
          { h: 'Từ vựng chủ đề (Collocations)', r: [['well-rounded development', 'phát triển toàn diện'], ['strike a balance between A and B', 'cân bằng giữa A và B'], ['communal green spaces', 'không gian xanh cộng đồng'], ['social cohesion', 'sự gắn kết xã hội']] },
          { h: 'Cấu trúc câu nâng cao', r: [['Mẫu:', 'While dedicating ample time to academic pursuits is paramount, engaging in extracurricular activities is equally indispensable for fostering well-rounded development.']] }
        ] },
      { id: 'w8', extra: 1, task: 2, title: 'Task 2: Sinh viên & hoạt động ngoại khóa (29/12)', prompt: 'Full-time university students spend a lot of time studying. Some say they should do other activities too. To what extent do you agree or disagree? Write at least 250 words.', min: 250, minutes: 40, kw: ['extracurricular', 'well-rounded', 'balance', 'while', 'for example', 'in conclusion'],
        note: [
          { h: 'Từ vựng chủ đề (Collocations)', r: [['well-rounded development', 'phát triển toàn diện'], ['strike a balance between A and B', 'cân bằng giữa A và B'], ['communal green spaces', 'không gian xanh cộng đồng'], ['social cohesion', 'sự gắn kết xã hội']] },
          { h: 'Cấu trúc câu nâng cao', r: [['Mẫu:', 'While dedicating ample time to academic pursuits is paramount, engaging in extracurricular activities is equally indispensable for fostering well-rounded development.']] }
        ] },
      { id: 'w9', extra: 1, task: 2, title: 'Task 2: Quảng trường & công viên trong thành phố (29/12)', prompt: 'It is important for all towns and cities to have large public outdoor places like squares and parks. To what extent do you agree or disagree? Write at least 250 words.', min: 250, minutes: 40, kw: ['green spaces', 'social cohesion', 'residents', 'while', 'for example', 'in conclusion'],
        note: [
          { h: 'Từ vựng chủ đề (Collocations)', r: [['well-rounded development', 'phát triển toàn diện'], ['strike a balance between A and B', 'cân bằng giữa A và B'], ['communal green spaces', 'không gian xanh cộng đồng'], ['social cohesion', 'sự gắn kết xã hội']] },
          { h: 'Cấu trúc câu nâng cao', r: [['Mẫu:', 'While dedicating ample time to academic pursuits is paramount, engaging in extracurricular activities is equally indispensable for fostering well-rounded development.']] }
        ] }
    ],
    speaking: [
      { id: 's1', p1: ['Do you think your hometown has changed much in recent years?', 'How important is it for you to keep a daily routine?', 'What technology could you not live without?', 'Do you prefer working alone or in a team?', 'How do you usually relax after a busy day?'],
        cue: { topic: 'Describe a time when you had to make a difficult decision.', points: ['What the decision was', 'Why it was difficult', 'What you decided', 'How you felt afterwards'] }, p3: ['Do people make better decisions alone or in groups?', 'How does social pressure influence the choices young people make?', 'Should schools teach students how to make decisions?'], prep: 60, talk: 120 },
      { id: 's2', extra: 1, title: 'Kỹ năng mới học (27/12)', p1: ['Do you prefer studying or working in the morning or at night?', 'How often do you use public transportation?'],
        cue: { topic: 'Describe a skill you learned recently that you find useful in daily life.', points: ['What the skill is', 'How and where you learned it', 'Why you decided to learn it', 'Explain how it helps you in your everyday life'] }, p3: ['Why do some adults find it harder to learn new skills compared to children?', 'Do you think online courses will eventually replace traditional classrooms?'], prep: 60, talk: 120,
        note: [
          { h: 'Part 1: Cụm từ gợi ý câu 1', r: [['early bird', 'người dậy sớm'], ['night owl', 'cú đêm'], ['peak productivity', 'năng suất đỉnh cao']] },
          { h: 'Part 1: Cụm từ gợi ý câu 2', r: [['commute to work', 'đi làm hàng ngày'], ['avoid traffic congestion', 'tránh tắc đường'], ['cost-effective', 'tiết kiệm chi phí']] },
          { h: 'Part 2: Mở đầu & Từ vựng (dàn ý PPF - Past, Present, Future)', r: [['pick up a skill', 'học một kỹ năng mới'], ['steep learning curve', 'khó học ở giai đoạn đầu'], ['hands-on practice', 'thực hành trực tiếp']] },
          { h: 'Part 2: Giá trị thực tế', r: [['streamline my daily routine', 'tối ưu hóa thói quen hàng ngày'], ['boost my confidence', 'tăng sự tự tin']] },
          { h: 'Part 3: Câu 1 (adults learning new skills)', r: [['Dẫn dắt:', 'From my perspective, a major factor is... / On top of that, adults often juggle...'], ['Từ vựng Band 7.0+:', 'time constraints, fear of failure, cognitive flexibility']] },
          { h: 'Part 3: Câu 2 (online courses)', r: [['Dẫn dắt:', 'It is true that digital learning offers... / Nevertheless, face-to-face interaction...'], ['Từ vựng Band 7.0+:', 'self-paced learning, peer collaboration, hands-on mentorship']] }
        ] },
      { id: 's3', extra: 1, title: 'Ngăn nắp & đồ cũ (29/12)', p1: ['Do you usually tidy up your workspace before studying or working?', 'How do you feel when other people are messy?', 'Do you prefer to keep old things or throw them away?', 'What is the oldest thing your family still keeps?'],
        cue: { topic: 'Describe a person who is very well organised.', points: ['Who this person is', 'How you know him/her', 'How he/she stays organised', 'Explain how you feel about this person'] }, p3: ['How can parents teach their children to be more organised and work well in a team?', 'Why do some people find it difficult to manage their time effectively?'], prep: 60, talk: 120,
        note: [
          { h: 'Part 1: Being Tidy (Sự ngăn nắp)', r: [['declutter my workspace', 'dọn gọn nơi làm việc'], ['boost my concentration', 'tăng sự tập trung'], ['neat freak', 'người sạch sẽ thái quá']] },
          { h: 'Part 1: Keeping Old Things (Giữ đồ cũ)', r: [['hold sentimental value', 'mang giá trị kỷ niệm'], ['pass down through generations', 'truyền qua nhiều thế hệ']] },
          { h: 'Part 2: Mở đầu & Từ vựng', r: [['meticulous planner', 'người lập kế hoạch tỉ mỉ'], ['keep track of deadlines', 'theo dõi hạn chót'], ['prioritise tasks', 'ưu tiên công việc'], ['Cấu trúc ghi điểm:', 'What sets her apart from others is her ability to stay calm and stick to a clear daily schedule.']] },
          { h: 'Part 3: Câu 1 (dạy con ngăn nắp, làm việc nhóm)', r: [['Dẫn dắt:', 'One practical approach is to... / By setting a clear daily routine...'], ['Từ vựng Band 7.0+:', 'foster interpersonal skills, lead by example, sense of responsibility']] },
          { h: 'Part 3: Câu 2 (quản lý thời gian)', r: [['Dẫn dắt:', 'A primary culprit nowadays is... / Without clear priorities, people tend to...'], ['Từ vựng Band 7.0+:', 'procrastination, digital distractions, unrealistic expectations']] }
        ] }
    ]
  },
  {
    id: 4, name: 'Stage 4 — Advanced', band: '7.5 – 8.0+', ico: '🏔️', color: '#F59E0B',
    goal: 'Lập luận tinh tế, từ vựng ít gặp dùng chính xác và kiểm soát hoàn toàn cấu trúc phức.',
    role: { name: 'Senior Examiner', style: 'Nói bằng tiếng Anh học thuật, phản biện thẳng, chỉ ra vì sao câu chưa đạt band 8 và viết lại ở mức nâng cao.' },
    vocab: [
      { w: 'ubiquitous', p: 'juːˈbɪkwɪtəs', vi: 'có mặt khắp nơi', ex: 'Smartphones are now ubiquitous.' }, { w: 'exacerbate', p: 'ɪɡˈzæsəbeɪt', vi: 'làm trầm trọng thêm', ex: 'Stress can exacerbate illness.' },
      { w: 'ramifications', p: 'ˌræmɪfɪˈkeɪʃnz', vi: 'hệ quả phức tạp', ex: 'The ramifications are far-reaching.' }, { w: 'paradigm shift', p: 'ˈpærədaɪm ʃɪft', vi: 'sự thay đổi mô hình tư duy', ex: 'Remote work caused a paradigm shift.' },
      { w: 'pervasive', p: 'pəˈveɪsɪv', vi: 'lan tràn', ex: 'Advertising is pervasive.' }, { w: 'disparity', p: 'dɪˈspærəti', vi: 'sự chênh lệch', ex: 'There is a disparity in incomes.' },
      { w: 'scrutiny', p: 'ˈskruːtəni', vi: 'sự xem xét kỹ', ex: 'The policy came under scrutiny.' }, { w: 'culminate in', p: 'ˈkʌlmɪneɪt ɪn', vi: 'lên đến đỉnh điểm bằng', ex: 'Years of work culminated in success.' },
      { w: 'proliferation', p: 'prəˌlɪfəˈreɪʃn', vi: 'sự gia tăng nhanh', ex: 'The proliferation of apps is striking.' }, { w: 'underpin', p: 'ˌʌndəˈpɪn', vi: 'làm nền tảng cho', ex: 'Trust underpins every economy.' },
      { w: 'nuanced', p: 'ˈnjuːɑːnst', vi: 'tinh tế, nhiều sắc thái', ex: 'We need a more nuanced debate.' }, { w: 'detrimental', p: 'ˌdetrɪˈmentl', vi: 'có hại', ex: 'Noise is detrimental to learning.' },
      { w: 'advocate', p: 'ˈædvəkeɪt', vi: 'ủng hộ, biện hộ', ex: 'Many experts advocate shorter hours.' }, { w: 'plausible', p: 'ˈplɔːzəbl', vi: 'hợp lý, có vẻ đúng', ex: 'That is a plausible explanation.' },
      { w: 'at the expense of', p: 'æt ði ɪkˈspens əv', vi: 'đánh đổi bằng, gây thiệt cho', ex: 'Growth came at the expense of nature.' }
    ],
    listening: [
      { id: 'l1', title: 'Bài giảng về kinh tế hành vi', accent: 'en-GB', text: 'Behavioural economics challenges the assumption that people always act rationally. Consider the so-called default effect: when employees are automatically enrolled in a pension scheme, participation rises from roughly forty percent to over ninety percent, even though they remain free to opt out. This suggests that inertia, rather than conscious preference, drives many decisions. Critics argue that such nudges are manipulative; proponents counter that every choice environment is designed by someone, so it is better to design it deliberately and transparently.',
        qs: [{ t: 'gap', q: 'Automatic enrolment raises participation to over ___ percent.', a: ['ninety', '90'] }, { t: 'mcq', q: 'What does the default effect suggest?', o: ['People compare all options carefully', 'Inertia drives many decisions', 'Employees dislike pensions'], a: 1 }, { t: 'mcq', q: 'How do proponents answer the critics?', o: ['Nudges should be banned', 'Choice environments are always designed, so design them openly', 'Rational choice is correct after all'], a: 1 }, { t: 'gap', q: 'Critics call such nudges ___.', a: 'manipulative' }] },
      { id: 'l2', title: 'Phỏng vấn nhà sinh thái học', accent: 'en-US', text: 'Interviewer: Your latest report is rather pessimistic about coral reefs. Dr Hale: Pessimistic, perhaps, but not fatalistic. Roughly half of the shallow reefs we surveyed have bleached at least once since 2016. However, a few sites recovered within five years, and what they share is not remoteness but low pollution from local farms. Interviewer: So local action still matters? Dr Hale: Absolutely. Global warming sets the ceiling, but local management determines whether a reef reaches it.',
        qs: [{ t: 'mcq', q: 'How does Dr Hale describe her report?', o: ['Fatalistic', 'Pessimistic but not fatalistic', 'Optimistic'], a: 1 }, { t: 'gap', q: 'About ___ of surveyed reefs have bleached.', a: ['half', 'a half'] }, { t: 'mcq', q: 'What do the recovered reefs have in common?', o: ['Remote location', 'Low farm pollution', 'Cold water'], a: 1 }, { t: 'gap', q: 'Local management decides whether a reef reaches the ___.', a: 'ceiling' }] }
    ],
    reading: [
      { id: 'r1', title: 'Attention in the age of notifications', text: 'It is widely assumed that the ubiquity of smartphones has eroded our capacity for sustained attention. The evidence, however, is more nuanced than headlines suggest. Laboratory studies consistently show that the mere presence of a phone on a desk reduces performance on demanding tasks, an effect attributed to the cognitive effort of resisting the urge to check it. Yet large longitudinal surveys have found only a weak association between overall screen time and measures of concentration, and some researchers argue that the direction of causality may be reversed: people who already struggle to focus may be drawn to constant stimulation. A third perspective focuses less on the device than on design. Features such as infinite scroll and variable-reward notifications exploit well-documented psychological tendencies, and critics contend that individual willpower is an inadequate defence against systems engineered by teams of specialists. Proposals range from default notification limits to regulation of persuasive design, although advocates of the latter concede that enforcement would be difficult. What emerges is less a verdict than a reframing: the pertinent question is not whether technology harms attention, but under which conditions, and for whom.',
        gloss: { ubiquity: 'sự có mặt khắp nơi', eroded: 'bào mòn', sustained: 'bền bỉ', nuanced: 'tinh tế', longitudinal: 'theo dõi dài hạn', causality: 'quan hệ nhân quả', stimulation: 'sự kích thích', exploit: 'khai thác', willpower: 'ý chí', engineered: 'được thiết kế', concede: 'thừa nhận', reframing: 'đặt lại vấn đề', pertinent: 'thích đáng' },
        qs: [{ t: 'tfng', q: 'Laboratory studies show that a phone’s presence alone can reduce performance.', a: 'T' }, { t: 'tfng', q: 'Large surveys found a strong link between screen time and poor concentration.', a: 'F' }, { t: 'tfng', q: 'Some researchers suggest weak focus may lead to heavy phone use.', a: 'T' }, { t: 'tfng', q: 'All critics of persuasive design want it banned.', a: 'NG' }, { t: 'tfng', q: 'Advocates of regulating persuasive design think it would be easy to enforce.', a: 'F' }, { t: 'mcq', q: 'What is the writer’s overall conclusion?', o: ['Phones clearly destroy attention', 'The key issue is under what conditions and for whom harm occurs', 'Willpower is sufficient defence'], a: 1 }] }
    ],
    writing: [
      { id: 'w1', task: 1, title: 'Task 1: Số liệu phức hợp', prompt: 'The table compares three cities in terms of population, average commute and cycling share in 2000 and 2020. Summarise the information by selecting and reporting the main features and making comparisons where relevant. Write at least 170 words.', data: ['City | Population (m) 2000/2020 | Commute (min) 2000/2020 | Cycling (%) 2000/2020', 'Aldport | 1.2 / 1.5 | 35 / 31 | 5 / 30', 'Brenton | 3.4 / 4.8 | 40 / 52 | 3 / 4', 'Corvale | 0.8 / 0.9 | 25 / 24 | 12 / 14'], min: 170, minutes: 20, kw: ['whereas', 'by contrast', 'in contrast', 'whilst', 'overall', 'the most striking'] },
      { id: 'w2', task: 2, title: 'Task 2: Vấn đề và giải pháp', prompt: 'In many countries, the gap between the incomes of the rich and the poor is growing. What problems does this cause, and what measures could governments take to address it? Write at least 270 words.', min: 270, minutes: 40, kw: ['consequently', 'moreover', 'in addition', 'a case in point', 'to tackle', 'ultimately', 'whereas'] }
    ],
    speaking: [
      { id: 's1', p1: ['How has the way you use your free time changed over the years?', 'Is there a skill you wish you had learned earlier?', 'Do you think people rely too much on their phones?', 'What role does music play in your life?', 'How do you deal with unexpected changes to your plans?'],
        cue: { topic: 'Describe an idea or invention that has changed society.', points: ['What it is', 'When and how it appeared', 'How it has changed daily life', 'Whether the change has been entirely positive'] }, p3: ['To what extent can technology solve social problems?', 'Why do some societies adopt new ideas faster than others?', 'Is it ethical for companies to design products to be addictive?'], prep: 60, talk: 120 }
    ]
  }
] };

/* ===== Hướng dẫn IPA cho người mới (Stage 0). Khóa = ký hiệu IPA trong stages[0].ipa =====
 * vi: mẹo đọc gần giống âm tiếng Việt (chỉ gần đúng) • mouth: cách đặt miệng/lưỡi • pair: cặp từ dễ nhầm. */
window.IELTS_IPA = {
  groups: [['Nguyên âm đơn', ['iː', 'ɪ', 'e', 'æ', 'ɑː', 'ʌ', 'ɒ', 'ɔː', 'ʊ', 'uː', 'ə', 'ɜː']], ['Nguyên âm đôi (trượt từ âm này sang âm kia)', ['eɪ', 'aɪ', 'ɔɪ', 'aʊ', 'əʊ']], ['Phụ âm khó với người Việt', ['θ', 'ð', 'ʃ', 'ʒ', 'tʃ', 'dʒ', 'ŋ']]],
  sym: {
    'iː': { vi: 'Như “i” kéo dài: “iiii”.', mouth: 'Kéo môi sang hai bên như đang cười, lưỡi nâng cao, đọc dài.', pair: ['sheep', 'ship'] },
    'ɪ': { vi: 'Như “i” ngắn và nhẹ, hơi lai “ê”.', mouth: 'Môi thả lỏng, không kéo căng; đọc ngắn và nhanh.', pair: ['ship', 'sheep'] },
    'e': { vi: 'Như “e” trong “em”.', mouth: 'Mở miệng vừa phải, lưỡi ở giữa, hàm hạ nhẹ.', pair: ['bed', 'bad'] },
    'æ': { vi: 'Giữa “a” và “e”, như “e” đọc bẹt ra.', mouth: 'Mở miệng rộng, hàm dưới hạ thấp, môi kéo ngang.', pair: ['cat', 'cut'] },
    'ɑː': { vi: 'Như “a” kéo dài, như khi bác sĩ bảo “há miệng, aaa”.', mouth: 'Mở miệng to, lưỡi hạ thấp và lùi về sau, đọc dài.', pair: ['park', 'pack'] },
    'ʌ': { vi: 'Gần “ă” ngắn, hơi giống “â”.', mouth: 'Miệng mở nhẹ, lưỡi thả lỏng ở giữa, đọc ngắn gọn.', pair: ['cup', 'cap'] },
    'ɒ': { vi: 'Như “o” ngắn, miệng tròn (giọng Anh).', mouth: 'Môi tròn nhẹ, hàm hạ thấp, lưỡi lùi về sau.', pair: ['hot', 'hat'] },
    'ɔː': { vi: 'Như “o” kéo dài: “ooo”.', mouth: 'Môi tròn rõ, lưỡi hơi lùi và cao hơn /ɒ/, đọc dài.', pair: ['caught', 'cot'] },
    'ʊ': { vi: 'Như “u” ngắn, nhẹ, hơi giống “ư” bật nhanh.', mouth: 'Môi tròn nhẹ và thả lỏng, không chu ra.', pair: ['book', 'boot'] },
    'uː': { vi: 'Như “u” kéo dài: “uuu”.', mouth: 'Chu môi tròn về phía trước, lưỡi nâng cao phía sau, đọc dài.', pair: ['food', 'foot'] },
    'ə': { vi: 'Như “ơ” rất nhẹ và yếu, gần như nuốt âm.', mouth: 'Thả lỏng hoàn toàn miệng và lưỡi, đọc nhanh; thường nằm ở âm tiết không nhấn.', pair: ['again', 'gain'] },
    'ɜː': { vi: 'Như “ơ” kéo dài, nhưng môi không tròn.', mouth: 'Môi thả lỏng, lưỡi ở giữa, giữ âm dài (khác “ơ” Việt vì hơi cuộn ở giọng Mỹ).', pair: ['bird', 'bored'] },
    'eɪ': { vi: 'Như “ê-i” nối liền: “ây”.', mouth: 'Bắt đầu miệng mở vừa như “e”, rồi khép dần về “i”.', pair: ['late', 'light'] },
    'aɪ': { vi: 'Như “ai” trong tiếng Việt.', mouth: 'Mở miệng to như “a”, rồi khép nhanh về “i”.', pair: ['my', 'may'] },
    'ɔɪ': { vi: 'Như “ôi” trong tiếng Việt.', mouth: 'Môi tròn như “o”, rồi kéo ngang về “i”.', pair: ['boy', 'buy'] },
    'aʊ': { vi: 'Như “ao” trong tiếng Việt.', mouth: 'Mở miệng to như “a”, rồi tròn môi dần về “u”.', pair: ['now', 'no'] },
    'əʊ': { vi: 'Như “âu” (ơ nhẹ rồi u).', mouth: 'Bắt đầu thả lỏng như “ơ”, rồi tròn môi dần về “u”.', pair: ['low', 'law'] },
    'θ': { vi: 'Gần “th” nhẹ hoặc “x” nhưng lưỡi đặt khác (không có trong tiếng Việt).', mouth: 'Thè nhẹ đầu lưỡi giữa 2 hàm răng, thổi gió ra, dây thanh KHÔNG rung.', pair: ['think', 'sink'] },
    'ð': { vi: 'Gần “đ” hoặc “d” nhưng lưỡi nằm giữa răng.', mouth: 'Thè nhẹ lưỡi giữa 2 răng giống /θ/ nhưng dây thanh RUNG (đặt tay lên cổ thấy rung).', pair: ['then', 'den'] },
    'ʃ': { vi: 'Như “s” nặng hoặc “xì” có chu môi (như “suỵt”).', mouth: 'Chu môi nhẹ, nâng lưỡi sát vòm miệng, thổi hơi liên tục.', pair: ['she', 'see'] },
    'ʒ': { vi: 'Như “gi” nhẹ, hơi rung.', mouth: 'Đặt miệng giống /ʃ/ nhưng dây thanh rung; âm này ít gặp ở đầu từ.', pair: ['vision', 'fission'] },
    'tʃ': { vi: 'Như “ch” trong “chào”.', mouth: 'Lưỡi chạm vòm miệng rồi bật ra kèm một luồng gió.', pair: ['chair', 'share'] },
    'dʒ': { vi: 'Như “gi”/“ch” nhưng rung dây thanh.', mouth: 'Giống /tʃ/ nhưng thêm rung ở cổ họng.', pair: ['job', 'chop'] },
    'ŋ': { vi: 'Như “ng” ở cuối chữ “sang”, “vâng”.', mouth: 'Gốc lưỡi chạm vòm mềm, hơi thoát qua mũi; KHÔNG bật thêm âm “g”.', pair: ['sing', 'sin'] }
  }
};
