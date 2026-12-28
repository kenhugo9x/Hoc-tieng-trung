/* ===== ĐỀ THI THỬ IELTS ACADEMIC (tự soạn theo khung đề, KHÔNG chép đề thật) =====
 * Listening 4 phần/40 câu, Reading 3 bài/40 câu, Writing 2 bài, Speaking 3 phần. Máy chấm: exam.js.
 * Câu gap: a = mảng đáp án chấp nhận. Câu chọn: a = vị trí đáp án đúng (từ 0). ex = chỗ chứng minh trong bài. MP3: audio/ex/<mã đề>-l1..4.mp3 */
window.EXAMS = window.EXAMS || [];
(function () {
  const TF = ['TRUE', 'FALSE', 'NOT GIVEN'], YN = ['YES', 'NO', 'NOT GIVEN'];
  const L1 = `a: Good afternoon, Riverside Community Centre. How can I help you?
b: Hello. I saw a poster about your evening classes, and I am interested in the Italian cooking course for beginners.
a: Lovely. That one is very popular. Let me take some details first. Could I have your full name?
b: Yes, it is Daniel Harlow. That is H, A, R, L, O, W.
a: Thank you, Daniel. Now, we run the course twice a week, on Tuesdays and on Thursdays.
b: Tuesday would suit me better.
a: I am sorry, the Tuesday group filled up yesterday. There are still four places on Thursday.
b: That is fine. I can change my plans. When does it begin?
a: The first class was going to be on the seventh of March, but the kitchen is being painted, so we are now starting on the fourteenth of March.
b: Good. And what time do I need to be there?
a: The teacher starts cooking at seven o'clock, but everyone should arrive at a quarter to seven to sign in and wash their hands.
b: A quarter to seven. All right. How much is the course?
a: The normal price for eight weeks is one hundred and ten pounds. However, if you book before the end of this month, you pay only eighty five pounds.
b: Then I will book today. Does that include the ingredients?
a: It does. We provide all the food, and there are knives and pans in the kitchen. The only thing you need to bring is an apron.
b: I have one of those. Is there anything else I should know?
a: Yes, there is a safety rule about clothes. You can wear what you like, but you must have closed shoes. Sandals are not allowed, because of hot oil.
b: Of course. I should also mention that I have an allergy.
a: Thank you for telling me. Is it milk or eggs? Those are in nearly every recipe.
b: No, I can eat both of those. It is nuts.
a: I will write that down for the teacher. She can easily change the recipes. How will you be travelling to the centre?
b: By car, probably. Is there a car park?
a: Our own car park is only for staff, I am afraid. Most students leave their cars behind the library, which is two minutes away and free after six.
b: Perfect.
a: And one last question, for our records. How did you hear about us? You said you saw a poster?
b: Well, I saw the poster today, but it was actually my neighbour who first told me about the course. She did it last year and loved it.
a: That is good to hear. Right, Daniel, let me take your payment.`;
  const L2 = `a: Good morning, everybody, and thank you for giving up your Saturday to become a volunteer at Oakfield Nature Park. My name is Marcus, and I manage the volunteer team.
a: Let me start with a little background. The land here was never a farm, although many visitors think so because of the old stone walls. For almost sixty years it was a quarry, where stone was cut for building. When the work stopped, the holes filled with water, and that is how we got our three lakes. The town bought the land and opened the park in nineteen ninety eight.
a: Last year we had more visitors than ever before. We expected this to be because of the new cafe, or perhaps the children's playground. In fact, when we asked people, most of them said they came because the number twelve bus now stops at our gate. It used to stop two kilometres away.
a: Now, your work. Some of you told us you would like to lead guided walks. That needs a special course, so it will come later. For the first month, all new volunteers will help to count birds. You will do this in pairs, early in the morning, and we will give you a simple picture guide.
a: Please remember one rule above all. We do not mind if you arrive a few minutes late, and you may use your phone for photographs. But never leave the marked paths, even to pick up litter. Some birds make their nests on the ground, and they are almost impossible to see.
a: As a thank you, volunteers get a card. It does not give you free food, I am sorry to say, but you will pay half price in the cafe. You can also bring one friend to our summer party.
a: Now please look at the map, and I will tell you what is changing in each part of the park this year.
a: First, the North Lake. Swimming has become a problem there, as the water is very deep. So we are going to put up a fence along the whole of the eastern side.
a: Next, the Old Barn. For years it has been used only to store tools. By June it will be a classroom, where school groups can learn about insects and plants.
a: Then there is the Pine Wood. A storm brought down more than two hundred trees in January, and it is not safe. I am afraid it will stay closed to the public until next spring.
a: The Meadow is looking wonderful, and we want even more butterflies. So in April, we will plant wild flowers there, and we will need many hands.
a: Finally, the South Gate. At the moment visitors in wheelchairs cannot use it, because there are eleven steps. We are replacing those steps with a gentle ramp, and that work begins on Monday.
a: Right, are there any questions so far?`;
  const L3 = `a: Hi, Tom. Have you got time to talk about our geography project?
b: Sure, Priya. I have been reading about street trees all weekend. I must admit, when Doctor Lane gave us the topic, I thought it would be dull.
a: So did I. I wanted to do rivers. But then I read that report on city temperatures, and I was amazed by how much difference a few trees can make.
b: Same here. That was the point when I became interested as well. A shaded street can be several degrees cooler.
a: So, what exactly is our question going to be? We cannot study every tree in the city.
b: I thought we could compare a rich area with a poor one, and see which has more trees.
a: Three other groups are doing that already. What about looking at how long newly planted trees survive? The council plants thousands every year, but nobody seems to check them afterwards.
b: Oh, I like that. It is useful, and it is something new. Let us do that.
a: Good. Now, how do we collect the data? We could ask the council for its records.
b: I called them on Friday. They have records of planting, but they have never recorded which trees died. And satellite pictures do not show small trees clearly.
a: Then we will have to walk the streets and look at the trees ourselves.
b: I am afraid so. It is slow, but it is the only way. We could do two streets a day.
a: Doctor Lane gave us some comments on our plan, didn't she? What did you think of them?
b: She was quite positive about the topic. Her main worry was that our sample was too small. She said that forty trees would not prove anything.
a: Yes, she wants at least two hundred. Fine. And we need to decide how to present it. Everyone always gives a talk with slides.
b: Doctor Lane said she would accept a poster, or even a short film.
a: I would love to make a film, but neither of us can edit video. Let us make a poster. We can show the streets on a large map in the middle.
b: Agreed. Now, let us go through the reasons why young trees die. I made a list from the articles, and we should say what each article found.
a: Go on, then. What about lack of water?
b: Everyone talks about that, but the articles show it matters mostly in the first two summers. After that, the roots are deep enough.
a: Interesting. And damage from vehicles?
b: That one surprised me. It is the easiest to prevent. A simple metal guard, which costs very little, stops nearly all of it.
a: What about poor soil?
b: The problem there is that nobody notices it. The tree looks healthy for years, and then it suddenly fails. So it is hard to identify.
a: Right. And disease?
b: Disease is rare, but when it comes, it spreads quickly if all the trees are the same type. That is why the articles tell cities to mix different species.
a: That makes sense. The last one on my list is vandalism, people breaking young trees on purpose.
b: Newspapers write about it a lot, but it is actually much less common than people believe. One study found it caused only two per cent of deaths.
a: Great. I think we have the start of a really good project. Shall we begin on Wednesday?`;
  const L4 = `a: Good morning. Today, in our series on forgotten industries, I would like to talk about the ice trade. Before electric refrigerators existed, natural ice was cut from frozen lakes and shipped around the world. For much of the nineteenth century, this was a serious international business.
a: The story begins in Boston, with a young merchant called Frederic Tudor. In eighteen oh six, he sent his first ship, full of ice, to the Caribbean island of Martinique. People in Boston laughed at him, and in one way they were right. Much of the ice did arrive safely, but the people of the island had no experience of ice, and there was no building to keep it in. So it quickly melted, and Tudor lost a great deal of money.
a: However, he learned from his mistakes. His first problem was how to stop ice from melting at sea. He tried several materials, including straw and rice husks. The best answer turned out to be sawdust, the fine powder left over when wood is cut. The mills of New England produced huge amounts of it, and they were happy to give it away. Packed around the blocks, it kept the warm air out.
a: His second problem was demand. Many of his customers had simply never tasted a cold drink. Tudor's solution was clever. He gave ice to bar owners without charge for a time. Once their customers were used to cold drinks, they did not want to go back, and the owners had to buy.
a: The third problem was production. At first, workers cut ice by hand with axes and saws, so the pieces were all different shapes. They did not fit together well, and the gaps made them melt faster. In the eighteen twenties, an inventor called Nathaniel Wyeth designed a cutter like a farmer's plough, which was pulled by horses. It marked the lake in straight lines, so that workers could produce square blocks of the same size. The cost of harvesting ice fell sharply.
a: By eighteen thirty three, Tudor was ready for his greatest adventure. He sent a ship from Boston to Calcutta, in India. The journey took about four months, and the ship crossed the equator twice. Even so, more than half of the ice was still frozen when it arrived. The British community in the city was delighted, and paid for an ice house to be built.
a: Let me turn now to the effects of the trade. In the United States, it changed what people ate. Fresh meat, fish and fruit could travel long distances by railway, in cars cooled with ice. Butter from the countryside could be sold in city markets all summer. Ice also became important in hospitals, where doctors used it to bring down a patient's fever.
a: In ordinary homes, families bought an ice box. This was a wooden cupboard, lined with metal, with a space for a block of ice at the top. The ice man came to the house several times a week, and customers put a card in the window to show how much they wanted.
a: So why did the industry disappear? There were two main reasons. The first was pollution. As cities grew, waste from factories and homes ran into the rivers and lakes from which ice was taken. People began to fall ill, and newspapers warned that natural ice was not clean.
a: The second reason was competition. Machines that could make ice had existed since the middle of the century, but the early ones were expensive and sometimes dangerous. By the early nineteen hundreds, they had improved, and factory ice was cheaper and safer. When electric refrigerators appeared in homes, the last customers of the ice man disappeared.
a: What can we learn from this story? For me, the most important lesson is that a product is not enough. Tudor succeeded because he built a whole system, with storage, transport and customers. The modern cold chain, which brings frozen food to our supermarkets, follows the same idea. Next week, we will look at another lost trade, the whale oil business.`;

  const R1 = `The Eddystone Lighthouse

About twenty kilometres off the south-west coast of England lies a group of rocks known as the Eddystone. At high tide they are almost completely covered by the sea, and for centuries they were one of the greatest dangers facing ships on their way to the busy port of Plymouth. The idea of building a lighthouse there was discussed many times during the seventeenth century, but most people considered it impossible. The rocks were small, sloping and exposed to the full force of the Atlantic, and workers could land on them only in calm weather.

The man who finally accepted the challenge was Henry Winstanley, an English showman and engraver who had become rich from his house of mechanical tricks and a popular water theatre in London. He had also invested in ships, and it is said that he decided to act after losing two of them on the Eddystone. Work began in 1696. Progress was slow, and it was interrupted in an extraordinary way when a French privateer captured Winstanley and took him to France. The two countries were at war, but King Louis XIV ordered his release, reportedly explaining that France was at war with England, not with humanity.

Winstanley's wooden tower was first lit in November 1698. After its first winter it was clear that the structure needed to be stronger, and he rebuilt it in a larger and highly decorated form. He was so confident in his work that he expressed a wish to be inside it during the greatest storm there ever was. In November 1703 his wish came true. The Great Storm, one of the most violent ever recorded in southern England, struck while he was making repairs there. By the next morning nothing was left of the tower or of the people in it.

The second lighthouse was completed in 1709 by John Rudyerd, a silk merchant by trade. His design was quite different: a smooth, cone-shaped tower of wood around a core of brick and stone, built with the help of shipbuilders. It offered far less resistance to wind and waves than Winstanley's tower with its many decorations, and it stood for forty-six years. In the end it was destroyed not by water but by fire, which broke out at the top of the tower in December 1755.

The owners then turned to John Smeaton, who is often described as the first person to call himself a civil engineer. Smeaton took the shape of his tower from nature. He observed that an oak tree, with its wide base and narrowing trunk, is rarely blown over, and he gave his lighthouse a similar curve. He chose to build in stone, and he used blocks that were cut so that each one locked into its neighbours, in the way that a carpenter joins pieces of wood. To hold them together he needed a cement that would harden under water. After a long series of experiments, he found that the best results came from limestone that contained clay. This discovery was a major step towards the development of modern cement.

Smeaton's tower was lit for the first time in October 1759, using twenty-four candles. It proved so strong that in the end it was the rock, and not the lighthouse, that failed. By the 1870s the sea had worn away part of the stone beneath it, and the tower shook when large waves struck. It was decided that a new lighthouse should be built on a neighbouring rock. Designed by James Douglass, this fourth tower was completed in 1882 and is still in use today, although it no longer has keepers. It became automatic in 1982.

The people of Plymouth, however, did not want to lose Smeaton's tower. Money was raised from the public, and the upper part was taken down stone by stone and rebuilt on the Hoe, the area of high ground that looks over the city's harbour, where visitors can still climb it. The lower part was too firmly fixed to be moved. It remains on the Eddystone rocks beside its successor, a reminder of the quality of its builder's work.`;
  const R2 = `In praise of boredom

A
Few people would say that they enjoy being bored. We complain about boring meetings, boring journeys and boring films, and we carry in our pockets a device that promises to fill every empty minute. Yet a growing number of psychologists argue that boredom deserves a better reputation. In their view it is not simply a lack of entertainment but a useful signal, and by silencing it at once we may be losing something valuable.

B
Until recently, there was surprisingly little agreement about what boredom actually is. It is often confused with laziness or with sadness, but it differs from both. In 2012 a team led by the Canadian psychologist John Eastwood reviewed earlier work and proposed that boredom is the unpleasant experience of wanting, but being unable, to take part in a satisfying activity. According to this account the central problem is one of attention. A bored person is not someone with nothing to do; rather, it is someone who cannot connect with anything that is available.

C
How unpleasant can this feeling be? In a well-known study published in 2014, Timothy Wilson and his colleagues asked volunteers to sit alone in an empty room for up to fifteen minutes with only their own thoughts for company. Many reported that they did not enjoy it. In one part of the study the participants were also given the opportunity to press a button that would give them a mild electric shock, one they had earlier said they would pay to avoid. Even so, two thirds of the men and a quarter of the women chose to press it at least once. It seems that, for some people, a painful experience is better than no experience at all.

D
If boredom is so disagreeable, why do we have it? One explanation is that it pushes us to change what we are doing. Just as hunger tells us to look for food, boredom tells us that our present activity is no longer worth our time and that we should look for a new goal. An animal that was perfectly content to do the same thing for ever would never discover better places to feed. From this point of view boredom is closely related to curiosity: one drives us away from the familiar, while the other draws us towards the new.

E
There is also evidence that boredom can help us to think in original ways. Sandi Mann and Rebekah Cadman, two British researchers, gave one group of volunteers a deliberately dull task: copying numbers out of a telephone directory. Afterwards these people, together with a second group that had not done the task, were asked to think of as many uses as possible for a pair of plastic cups. The bored volunteers produced more ideas. In a further experiment, those who had simply read the telephone numbers did even better than those who had written them down. The researchers suggested that a passive task leaves the mind free to wander, and that daydreaming allows it to make unexpected connections.

F
It would be a mistake, however, to conclude that boredom is always good for us. Researchers distinguish between the brief boredom that everyone feels in certain situations and the tendency of some individuals to be bored nearly all the time. People in this second group are more likely to report anxiety, to eat when they are not hungry and to have problems with gambling. They are also more likely to make mistakes at work. For them, boredom is not a gentle push towards something better but a trap from which they find it hard to escape.

G
What, then, should we do the next time we feel bored? Reaching for a telephone is the easy answer, but some experts warn that it brings only short-term relief. Rapid entertainment may even raise our need for stimulation, so that ordinary life seems duller than before. A better approach may be to allow the feeling to last a little longer: to look out of the window of the train, or to take a walk without headphones. Parents, too, might resist the urge to organise every hour of a child's holiday. Left alone with nothing to do, children have a remarkable ability to invent something.`;
  const R3 = `Should we bring back lost species?

In July 2003 a team of scientists in Spain watched the birth of an unusual kid. Its mother was a goat, but the young animal was a copy of a bucardo, a type of mountain goat that had lived in the Pyrenees until the last one was killed by a falling tree three years earlier. Cells had been taken from that last female before her death, and the team had used them to create a clone. For the first time, an extinct animal had been returned to life. The success was brief. The kid had a serious defect in its lungs and died within minutes.

Since then, the idea of reversing extinction, usually called de-extinction, has moved from fiction to well-funded research. Three main methods are under discussion. The first, cloning, needs living cells or cells that were carefully frozen, so it can be used only for animals that disappeared very recently. The second is selective breeding: if a living species still carries some features of its lost ancestor, breeders can choose the most suitable individuals in each generation until the ancient form begins to reappear. The third and most ambitious is genetic engineering. Scientists read the DNA of an extinct species from museum specimens or frozen remains, compare it with that of its nearest living relative, and then edit the cells of the relative to include the most important differences. The mammoth, whose closest living relative is the Asian elephant, is the best-known candidate.

It is important to be clear about what this last method would produce. The result would not be a mammoth in the full sense, but an elephant with some of a mammoth's characteristics, such as thick hair and a layer of fat. Newspapers rarely mention this. Whether the difference matters depends on what we want such an animal for. If the purpose is to satisfy our curiosity, then a copy with missing parts is bound to disappoint. If the purpose is to fill a gap in nature, it may be good enough.

This second purpose is the one that supporters stress, and I find it the more persuasive. Large animals shape the places in which they live. They spread seeds, open up forests and enrich the soil. Some researchers believe that herds of large grazing animals could help to restore the grasslands that once covered much of the Arctic, and even slow the melting of the frozen ground beneath them. The passenger pigeon, which once flew over North America in flocks of millions before hunters destroyed it, may have played a similar part in renewing forests. The last known bird died in a zoo in Cincinnati in 1914.

Yet the practical obstacles are far greater than enthusiasts admit. An animal is more than its genes. Elephants learn from their mothers and from the older members of the group which plants to eat and where to find water. Who would teach the first mammoth? Moreover, a species needs a home, and in many cases the forests and plains that supported these animals have been turned into fields and cities. To bring back a creature merely to keep it behind a fence would, in my opinion, be a form of cruelty.

The argument heard most often from conservationists concerns money. Thousands of species that are still with us are in danger, and the funds available to protect them are painfully small. If the cost of maintaining one revived species could save several living ones, the choice seems obvious to them. Supporters reply that the money comes largely from private investors who would not otherwise give anything to conservation. That may be true today, but once the animals exist, somebody will have to look after them, and it is likely to be the public.

There is a further danger that is harder to measure. If extinction comes to be seen as something that can be repaired, governments may feel less pressure to prevent it. A company that wishes to build on the last home of a rare frog could promise to restore the frog later. Extinction has always had the power to shock us precisely because it is final.

None of this means that the research should stop. The same techniques can be used to help animals that are close to extinction. In 2020 scientists announced the birth of a black-footed ferret cloned from cells that had been frozen for more than thirty years. Because the entire living population of this American species is descended from just seven animals, adding genes from an individual outside that group could make it healthier. This, it seems to me, is where the true promise of the technology lies: not in performing miracles for the dead, but in giving better chances to the living.`;
  const O5 = ['It will be closed to visitors.', 'A fence will be built.', 'New flowers will be planted.', 'It will be used for teaching.', 'Steps will be removed.', 'A cafe will be opened.', 'Boats will be available.'];
  const O3 = ['It is easy to prevent.', 'It is less common than people think.', 'It is important only in the early years.', 'It is difficult to notice.', 'It can be reduced by planting a variety of trees.', 'It is more serious in winter.', 'It is expensive to repair.'];
  const HD = ['A feeling that is difficult to define', 'When boredom becomes harmful', 'How boredom affects business profits', 'Preferring pain to an empty mind', 'A challenge to the usual view', 'The purpose behind the feeling', 'A dull task and fresh ideas', 'Learning to accept empty time', 'Why children are bored at school'];
  const WB = ['genes', 'attention', 'money', 'frogs', 'final', 'shocking', 'private', 'public'];
  EXAMS.push({
    id: 'ielts1', lang: 'en', kind: 'ielts', title: 'IELTS Academic — Đề 1', sub: '4 kỹ năng • 40 câu nghe, 40 câu đọc',
    units: [
      { id: 'L', ico: '🎧', name: 'Listening', band: 'L', secs: [{ name: 'Listening', key: 'l', min: 32, parts: [
        { h: 'Part 1 (câu 1–10)', d: 'Hoàn thành phiếu. Mỗi chỗ trống viết MỘT TỪ VÀ/HOẶC MỘT SỐ.', title: 'Riverside Community Centre — Course booking', audio: 'ielts1-l1', script: L1, type: 'gap', qs: [
          { q: 'Name: Daniel ___', a: ['Harlow'], ex: 'H, A, R, L, O, W.' },
          { q: 'Day of class: ___', a: ['Thursday', 'Thursdays'], ex: 'Tuesday đã đầy; there are still four places on Thursday.' },
          { q: 'Starting date: ___ March', a: ['14', '14th', 'fourteenth', 'fourteen'], ex: 'Không phải ngày 7: we are now starting on the fourteenth of March.' },
          { q: 'Students should arrive at ___ p.m.', a: ['6.45', '6:45', '645', 'quarter to seven', 'a quarter to seven'], ex: 'everyone should arrive at a quarter to seven.' },
          { q: 'Price if booked this month: £___', a: ['85', 'eighty five', 'eighty-five'], ex: 'you pay only eighty five pounds.' },
          { q: 'Students must bring an ___', a: ['apron'], ex: 'The only thing you need to bring is an apron.' },
          { q: 'Safety rule: wear closed ___', a: ['shoes'], ex: 'you must have closed shoes.' },
          { q: 'Allergy: ___', a: ['nuts', 'nut'], ex: 'It is nuts. (sữa và trứng ăn được)' },
          { q: 'Parking: behind the ___', a: ['library'], ex: 'Most students leave their cars behind the library.' },
          { q: 'Heard about the course from a ___', a: ['neighbour', 'neighbor'], ex: 'it was actually my neighbour who first told me.' }] },
        { h: 'Part 2 (câu 11–15)', d: 'Chọn A, B hoặc C.', title: 'Oakfield Nature Park — Volunteer talk', audio: 'ielts1-l2', script: L2, type: 'mcq', qs: [
          { q: 'What was the land used for in the past?', o: ['farming', 'cutting stone', 'storing water'], a: 1, ex: 'For almost sixty years it was a quarry, where stone was cut for building.' },
          { q: 'Why did visitor numbers rise last year?', o: ['Public transport improved.', 'A cafe was opened.', 'A playground was built.'], a: 0, ex: 'the number twelve bus now stops at our gate.' },
          { q: 'What will new volunteers do in the first month?', o: ['lead guided walks', 'take photographs', 'count birds'], a: 2, ex: 'all new volunteers will help to count birds.' },
          { q: 'What must volunteers never do?', o: ['arrive late', 'leave the paths', 'use a phone'], a: 1, ex: 'never leave the marked paths, even to pick up litter.' },
          { q: 'What do volunteers receive?', o: ['cheaper food and drink', 'free meals', 'free tickets for their family'], a: 0, ex: 'you will pay half price in the cafe.' }] },
        { h: 'Part 2 (câu 16–20)', d: 'Điều gì sẽ thay đổi ở mỗi khu? Chọn A–G. Có 2 đáp án thừa.', type: 'match', opts: O5, qs: [
          { q: 'North Lake', a: 1, ex: 'we are going to put up a fence.' }, { q: 'Old Barn', a: 3, ex: 'By June it will be a classroom.' }, { q: 'Pine Wood', a: 0, ex: 'it will stay closed to the public until next spring.' }, { q: 'Meadow', a: 2, ex: 'we will plant wild flowers there.' }, { q: 'South Gate', a: 4, ex: 'We are replacing those steps with a gentle ramp.' }] },
        { h: 'Part 3 (câu 21–25)', d: 'Chọn A, B hoặc C.', title: 'Priya và Tom bàn bài tập nhóm', audio: 'ielts1-l3', script: L3, type: 'mcq', qs: [
          { q: 'What made both students interested in the topic?', o: ['a lecture by Doctor Lane', 'a report about temperature', 'a visit to a river'], a: 1, ex: 'I read that report on city temperatures, and I was amazed. — That was the point when I became interested as well.' },
          { q: 'What will the project study?', o: ['how long new trees live', 'differences between rich and poor areas', 'how much trees cost the council'], a: 0, ex: 'looking at how long newly planted trees survive.' },
          { q: 'How will they collect data?', o: ['from council records', 'from satellite pictures', 'by looking at trees in the street'], a: 2, ex: 'we will have to walk the streets and look at the trees ourselves.' },
          { q: 'What was Doctor Lane worried about?', o: ['the choice of topic', 'the number of trees', 'the time available'], a: 1, ex: 'Her main worry was that our sample was too small.' },
          { q: 'How will they present the project?', o: ['with a poster', 'with a film', 'with slides'], a: 0, ex: 'Let us make a poster.' }] },
        { h: 'Part 3 (câu 26–30)', d: 'Các bài báo nói gì về mỗi nguyên nhân làm cây chết? Chọn A–G. Có 2 đáp án thừa.', type: 'match', opts: O3, qs: [
          { q: 'lack of water', a: 2, ex: 'it matters mostly in the first two summers.' }, { q: 'damage from vehicles', a: 0, ex: 'It is the easiest to prevent.' }, { q: 'poor soil', a: 3, ex: 'nobody notices it… it is hard to identify.' }, { q: 'disease', a: 4, ex: 'the articles tell cities to mix different species.' }, { q: 'vandalism', a: 1, ex: 'it is actually much less common than people believe.' }] },
        { h: 'Part 4 (câu 31–40)', d: 'Hoàn thành ghi chú. Mỗi chỗ trống viết MỘT TỪ.', title: 'The ice trade', audio: 'ielts1-l4', script: L4, type: 'gap', qs: [
          { q: 'In Martinique there was no suitable ___ for storing the ice.', a: ['building'], ex: 'there was no building to keep it in.' },
          { q: 'The best material for protecting ice was ___.', a: ['sawdust'], ex: 'The best answer turned out to be sawdust.' },
          { q: 'Tudor first gave free ice to the owners of ___.', a: ['bars', 'bar'], ex: 'He gave ice to bar owners without charge.' },
          { q: 'Wyeth’s cutter was pulled by ___.', a: ['horses'], ex: 'which was pulled by horses.' },
          { q: 'It helped workers to make ___ blocks of equal size.', a: ['square'], ex: 'workers could produce square blocks of the same size.' },
          { q: 'The journey to Calcutta took about four ___.', a: ['months'], ex: 'The journey took about four months.' },
          { q: 'In hospitals, ice was used to treat ___.', a: ['fever', 'fevers'], ex: 'doctors used it to bring down a patient’s fever.' },
          { q: 'A home ice box was a wooden cupboard lined with ___.', a: ['metal'], ex: 'a wooden cupboard, lined with metal.' },
          { q: 'The first reason for the decline was ___ in rivers and lakes.', a: ['pollution'], ex: 'The first was pollution.' },
          { q: 'Tudor succeeded because he created a complete ___.', a: ['system'], ex: 'he built a whole system, with storage, transport and customers.' }] }] }] },
      { id: 'R', ico: '📰', name: 'Reading (Academic)', band: 'R', secs: [{ name: 'Reading', key: 'r', min: 60, parts: [
        { h: 'Passage 1 (câu 1–7)', d: 'TRUE nếu khớp với bài, FALSE nếu trái với bài, NOT GIVEN nếu bài không nói.', text: R1, type: 'mcq', row: true, qs: [
          { q: 'The Eddystone rocks can be seen clearly at high tide.', o: TF, a: 1, ex: 'At high tide they are almost completely covered by the sea.' },
          { q: 'Winstanley had owned ships before he built the lighthouse.', o: TF, a: 0, ex: 'He had also invested in ships… losing two of them.' },
          { q: 'Winstanley was paid by the French king during his time in France.', o: TF, a: 2, ex: 'Bài chỉ nói vua ra lệnh thả ông, không nhắc tới tiền.' },
          { q: 'Winstanley was in the lighthouse when it was destroyed.', o: TF, a: 0, ex: 'struck while he was making repairs there… nothing was left of the tower or of the people in it.' },
          { q: 'Rudyerd had trained as a shipbuilder.', o: TF, a: 1, ex: 'John Rudyerd, a silk merchant by trade; thợ đóng tàu chỉ giúp ông.' },
          { q: 'Rudyerd’s tower was destroyed by a storm.', o: TF, a: 1, ex: 'destroyed not by water but by fire.' },
          { q: 'Smeaton’s tower was more expensive to build than Rudyerd’s.', o: TF, a: 2, ex: 'Bài không so sánh chi phí.' }] },
        { h: 'Passage 1 (câu 8–13)', d: 'Hoàn thành ghi chú. Mỗi chỗ trống lấy MỘT TỪ trong bài.', type: 'gap', qs: [
          { q: 'Smeaton copied the shape of an ___ tree.', a: ['oak'], ex: 'an oak tree, with its wide base and narrowing trunk.' },
          { q: 'His stone blocks were joined in the same way as a ___ joins wood.', a: ['carpenter'], ex: 'in the way that a carpenter joins pieces of wood.' },
          { q: 'The best cement was made from limestone containing ___.', a: ['clay'], ex: 'limestone that contained clay.' },
          { q: 'The tower was first lit with twenty-four ___.', a: ['candles'], ex: 'using twenty-four candles.' },
          { q: 'It had to be replaced because the ___ below it was worn away.', a: ['rock', 'stone'], ex: 'it was the rock, and not the lighthouse, that failed.' },
          { q: 'Its upper part now stands above the city’s ___.', a: ['harbour', 'harbor'], ex: 'the Hoe, the area of high ground that looks over the city’s harbour.' }] },
        { h: 'Passage 2 (câu 14–20)', d: 'Chọn tiêu đề phù hợp cho mỗi đoạn A–G. Có 2 tiêu đề thừa.', text: R2, type: 'match', opts: HD, qs: [
          { q: 'Đoạn A', a: 4, ex: 'boredom deserves a better reputation.' }, { q: 'Đoạn B', a: 0, ex: 'surprisingly little agreement about what boredom actually is.' }, { q: 'Đoạn C', a: 3, ex: 'a painful experience is better than no experience at all.' }, { q: 'Đoạn D', a: 5, ex: 'why do we have it? …it pushes us to change what we are doing.' }, { q: 'Đoạn E', a: 6, ex: 'a deliberately dull task… produced more ideas.' }, { q: 'Đoạn F', a: 1, ex: 'a trap from which they find it hard to escape.' }, { q: 'Đoạn G', a: 7, ex: 'to allow the feeling to last a little longer.' }] },
        { h: 'Passage 2 (câu 21–23)', d: 'Nhận định nào thuộc về ai? Chọn A–C.', type: 'mcq', qs: [
          { q: 'Boredom is mainly a problem of attention.', o: ['John Eastwood', 'Timothy Wilson', 'Sandi Mann và Rebekah Cadman'], a: 0, ex: 'According to this account the central problem is one of attention (đoạn B).' },
          { q: 'A passive task gives the mind more freedom.', o: ['John Eastwood', 'Timothy Wilson', 'Sandi Mann và Rebekah Cadman'], a: 2, ex: 'a passive task leaves the mind free to wander (đoạn E).' },
          { q: 'Many people do not enjoy being alone with their thoughts.', o: ['John Eastwood', 'Timothy Wilson', 'Sandi Mann và Rebekah Cadman'], a: 1, ex: 'with only their own thoughts for company. Many reported that they did not enjoy it (đoạn C).' }] },
        { h: 'Passage 2 (câu 24–26)', d: 'Hoàn thành câu. Mỗi chỗ trống lấy MỘT TỪ trong bài.', type: 'gap', qs: [
          { q: 'The writer compares boredom with ___, which makes us look for food.', a: ['hunger'], ex: 'Just as hunger tells us to look for food (đoạn D).' },
          { q: 'Volunteers had to think of uses for plastic ___.', a: ['cups'], ex: 'uses as possible for a pair of plastic cups (đoạn E).' },
          { q: 'People who are often bored may have problems with ___.', a: ['gambling', 'anxiety'], ex: 'to have problems with gambling (đoạn F).' }] },
        { h: 'Passage 3 (câu 27–31)', d: 'Chọn A, B, C hoặc D.', text: R3, type: 'mcq', qs: [
          { q: 'What does the writer say about the bucardo born in 2003?', o: ['It lived for three years.', 'It was the child of the last wild bucardo.', 'It was a clone that survived only for a short time.', 'It was healthier than expected.'], a: 2, ex: 'used them to create a clone… died within minutes.' },
          { q: 'Cloning is limited because it requires', o: ['cells in good condition.', 'a very large budget.', 'a living ancestor.', 'many generations of animals.'], a: 0, ex: 'needs living cells or cells that were carefully frozen.' },
          { q: 'According to the writer, newspapers fail to explain that a new “mammoth” would', o: ['be dangerous to people.', 'be only partly a mammoth.', 'have no hair.', 'be too large to keep.'], a: 1, ex: 'not be a mammoth in the full sense… Newspapers rarely mention this.' },
          { q: 'Why does the writer mention the passenger pigeon?', o: ['to show that hunting should be banned', 'to give an example of a successful clone', 'to describe a bird that is easy to breed', 'to show that lost animals may have helped nature'], a: 3, ex: 'may have played a similar part in renewing forests.' },
          { q: 'What point is made with the question “Who would teach the first mammoth?”', o: ['Scientists know little about DNA.', 'Animals depend on learned behaviour as well as genes.', 'Zoos need better staff.', 'Elephants are difficult to train.'], a: 1, ex: 'An animal is more than its genes. Elephants learn from their mothers.' }] },
        { h: 'Passage 3 (câu 32–36)', d: 'YES nếu khớp ý kiến tác giả, NO nếu trái ý kiến tác giả, NOT GIVEN nếu không rõ.', type: 'mcq', row: true, qs: [
          { q: 'Filling a gap in nature is a better reason for de-extinction than curiosity.', o: YN, a: 0, ex: 'This second purpose… I find it the more persuasive.' },
          { q: 'Supporters of de-extinction are honest about the practical difficulties.', o: YN, a: 1, ex: 'the practical obstacles are far greater than enthusiasts admit.' },
          { q: 'It would be acceptable to keep a revived species only in an enclosed area.', o: YN, a: 1, ex: 'merely to keep it behind a fence would… be a form of cruelty.' },
          { q: 'Mammoths would be easier to look after than elephants.', o: YN, a: 2, ex: 'Bài không so sánh việc chăm sóc hai loài.' },
          { q: 'Research into these techniques should continue.', o: YN, a: 0, ex: 'None of this means that the research should stop.' }] },
        { h: 'Passage 3 (câu 37–40)', d: 'Hoàn thành tóm tắt bằng từ A–H. Có 4 từ thừa.', type: 'match', opts: WB, qs: [
          { q: 'Conservationists say that there is not enough ___ to protect the species we still have.', a: 2, ex: 'the funds available to protect them are painfully small.' },
          { q: 'In the long term, revived animals may have to be supported by the ___.', a: 7, ex: 'somebody will have to look after them, and it is likely to be the public.' },
          { q: 'Governments may do less if extinction no longer seems ___.', a: 4, ex: 'Extinction has always had the power to shock us precisely because it is final.' },
          { q: 'The cloned ferret could improve its species by adding new ___.', a: 0, ex: 'adding genes from an individual outside that group could make it healthier.' }] }] }] },
      { id: 'W', ico: '✍️', name: 'Writing', secs: [{ name: 'Writing', key: 'w', min: 60, tasks: [
        { id: 'w1', task: 1, title: 'Task 1 (nên dành 20 phút)', min: 150, prompt: 'The table below shows the percentage of households in one country that owned four types of device in 2005, 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
          table: [['Device', '2005', '2015', '2025'], ['Desktop computer', '58%', '46%', '27%'], ['Laptop', '21%', '64%', '73%'], ['Smartphone', '3%', '70%', '94%'], ['Tablet', '0%', '41%', '52%']], kw: ['overall'],
          sample: { t: 'The table compares ownership of four electronic devices in the households of one country in 2005, 2015 and 2025.\n\nOverall, ownership of portable devices rose considerably over the period, whereas desktop computers became steadily less common. The most dramatic change was in smartphones, which went from being the second least popular device to being found in almost every home.\n\nIn 2005, desktop computers were by far the most common device, as 58 per cent of households had one. By contrast, only 21 per cent owned a laptop, and a mere 3 per cent had a smartphone. No households owned a tablet at that time.\n\nTen years later, the situation had been reversed. Smartphone ownership had jumped to 70 per cent, while the figure for laptops had tripled to 64 per cent. Tablets, which had been absent in 2005, had reached 41 per cent. Meanwhile, the proportion of homes with a desktop computer had fallen to 46 per cent.\n\nThese trends continued more slowly until 2025. Smartphones reached 94 per cent, laptops 73 per cent and tablets 52 per cent. Desktop computers, however, dropped to 27 per cent, which was less than half of their original level.', n: 'Có câu tổng quan nêu xu hướng chính, số liệu được nhóm và so sánh chứ không liệt kê từng ô.' } },
        { id: 'w2', task: 2, title: 'Task 2 (nên dành 40 phút)', min: 250, prompt: 'In many countries, more and more people are working from home instead of travelling to an office. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.', kw: ['in conclusion'],
          sample: { t: 'In recent years, working from home has become normal for millions of employees. Although this change creates some difficulties, I believe that its benefits are clearly greater.\n\nThe main drawback of remote work is that it can weaken relationships between colleagues. People who rarely meet may find it harder to share ideas or to ask for help, and this is particularly serious for young workers, who learn a great deal by watching others. In addition, some employees struggle to separate their job from their private life. When the kitchen table is also a desk, it is easy to keep answering messages late into the evening.\n\nNevertheless, the advantages are more significant. First of all, workers save the time and money that they would otherwise spend on travelling. In a large city such as Hanoi, a person who avoids a daily journey of ninety minutes gains more than seven hours a week, which can be used for exercise, study or family. Fewer journeys also mean less traffic and cleaner air, so the whole community benefits.\n\nFurthermore, remote work opens doors to people who were previously excluded. Parents with small children, people with disabilities and those who live far from major cities can now apply for positions that used to be out of reach. Companies profit as well, because they can choose from a wider range of candidates and pay for less office space.\n\nIt is also worth noting that most of the problems have practical solutions. For example, a team can meet in person once or twice a week, and managers can agree on clear working hours.\n\nIn conclusion, while working from home may reduce contact between colleagues and disturb the balance between work and rest, these problems can be managed. For this reason, I am convinced that the advantages outweigh the disadvantages.', n: 'Nêu quan điểm ngay mở bài, thừa nhận mặt trái rồi chứng minh mặt lợi mạnh hơn, mỗi đoạn một ý chính có ví dụ.' } }] }] },
      { id: 'S', ico: '🗣️', name: 'Speaking', secs: [{ name: 'Speaking', key: 's', min: 14, speak: [
        { h: 'Part 1 — Hỏi đáp (4–5 phút)', sec: 25, qs: [
          ['Do you live in a house or a flat?', 'Bạn sống trong nhà riêng hay căn hộ?'], ['What do you like most about the area where you live?', 'Bạn thích điều gì nhất ở nơi mình sống?'], ['Would you like to move to another place in the future?', 'Sau này bạn có muốn chuyển đi nơi khác không?'],
          ['How often do you cook at home?', 'Bạn nấu ăn ở nhà thường xuyên không?'], ['Who taught you how to cook?', 'Ai dạy bạn nấu ăn?'], ['Do you prefer eating at home or in restaurants?', 'Bạn thích ăn ở nhà hay ở nhà hàng?'],
          ['Do you like taking photographs?', 'Bạn có thích chụp ảnh không?'], ['Do you prefer to keep photographs on paper or on your phone?', 'Bạn thích giữ ảnh in hay ảnh trong điện thoại?']] },
        { h: 'Part 2 — Nói theo thẻ (chuẩn bị 1 phút, nói 2 phút)', cue: { t: 'Describe a time when you helped someone.', vi: 'Hãy kể về một lần bạn giúp đỡ ai đó.', p: ['who you helped', 'what the problem was', 'how you helped', 'and explain how you felt afterwards'] } },
        { h: 'Part 3 — Thảo luận (4–5 phút)', sec: 45, qs: [
          ['Why do some people help strangers while others do not?', 'Vì sao có người giúp người lạ, có người thì không?'], ['Do you think people in cities are less helpful than people in the countryside?', 'Bạn có nghĩ người thành phố ít giúp đỡ hơn người ở quê không?'], ['Should schools teach children to do voluntary work?', 'Trường học có nên dạy trẻ làm việc tình nguyện không?'],
          ['How has technology changed the way people help each other?', 'Công nghệ đã thay đổi cách mọi người giúp nhau thế nào?'], ['Is it the job of governments or of individuals to help people in need?', 'Giúp người khó khăn là việc của chính phủ hay của mỗi người?']] }] }] }
    ]
  });
})();
