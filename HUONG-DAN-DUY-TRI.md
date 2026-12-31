# Hướng dẫn duy trì app M-学汉语

Tài liệu này giúp bạn (hoặc bất kỳ ai/AI nào) tiếp tục duy trì app, kể cả khi không còn dùng gói Claude trả phí. Toàn bộ mã nguồn nằm trong kho GitHub này, không phụ thuộc vào Claude.

## 1. Thông tin chính
- App (GitHub Pages): https://kenhugo9x.github.io/Hoc-tieng-trung/
- Kho mã: https://github.com/kenhugo9x/Hoc-tieng-Trung (nhánh `main`, Pages phát hành từ nhánh này)
- Tác giả: Nguyễn Mùa (AI-Assisted Development)
- Bảng xếp hạng: Firebase Realtime Database, dự án `Hoc-tieng-Trung`, máy chủ Singapore
  - Địa chỉ: `https://hoc-tieng-trung-39e9e-default-rtdb.asia-southeast1.firebasedatabase.app` (không bí mật, đã nằm trong `config.js`)
  - Luật bảo mật (Rules): xem `HUONG-DAN-BANG-XEP-HANG.md`. Nếu mất, dán lại đoạn JSON trong đó rồi bấm Xuất bản.
- Phiên bản hiện tại: xem `H.VER` trong `core.js` (và `VERSION` trong `sw.js`)

## 2. Cấu trúc kho
| File | Việc |
|---|---|
| `index.html` | Khung trang, thứ tự nạp script |
| `data.js` | 13 chặng gốc: từ vựng, mẫu câu |
| `newdata.js` | Nội dung mới theo tuần (đợt 1-8), tự mở theo ngày |
| `speakq.js` | Luyện nói theo chủ đề (55 câu hỏi) |
| `core.js` | Lõi: trạng thái, âm thanh, đọc giọng, tên bị cấm (`H.badName`), phiên bản |
| `learn.js` | Lộ trình, bài học, ôn tập SRS, hội thoại, chấm giọng (ghi âm) |
| `tabs.js` | Tab Từ vựng, Phát âm, Cá nhân, tài khoản offline |
| `guide.js` | Màn hình khởi động, hướng dẫn, điều khoản |
| `lb.js`, `config.js` | Bảng xếp hạng thật (Firebase) |
| `games.js` | Trò chơi: Nghe – bắt chữ, Xếp câu đua giờ, Lật thẻ nhớ, Đấu trùm cuối cấp (tab Ôn tập). Từ và câu lấy tự động từ dữ liệu bài học |
| `ielts-games.js` | Trò chơi tiếng Anh: Nghe – chọn từ, Nghe – xếp câu (cuối Lộ trình IELTS). Cặp từ lấy từ `IELTS_IPA`, câu lấy từ `svo` và câu hỏi Speaking trong `ielts-data.js` |
| `ielts-lex.js` | Kho 7.194 từ tiếng Anh A1–C1 chia 162 chủ đề (từ, phiên âm, nghĩa) và 2.406 câu ví dụ |
| `ielts-words.js` | Bài học từ theo chủ đề (12 từ/bài), ôn ngắt quãng, tra cứu trong tab Từ vựng IELTS |
| `ielts-play.js` | Trò chơi tiếng Anh: Lật thẻ nhớ, Đấu trùm cuối chặng |
| `ielts-dialogs.js`, `audio/en/d/` | 15 đoạn hội thoại tiếng Anh (3 đoạn mỗi chặng) và MP3 từng câu, 2 giọng (`-gb`, `-us`) |
| `ielts-talk.js` | Video hội thoại tiếng Anh: hoạt hình, phụ đề, đóng vai, bài tập nghe |
| `listen.js`, `audio/` | Bài nghe và video hội thoại (hoạt hình SVG), dùng 36 file MP3 trong `audio/`. Nguồn giọng: `audio/NGUON.txt` |
| `voice.js`, `sent-audio.js`, `audio/s/` | MP3 cho câu mẫu HSK 1–2 và các câu của bản tin 28/12 (`bantin.js`). Tên file là mã của câu, danh sách mã ở `sent-audio.js`. Câu chưa có MP3 hoặc đã bị sửa chữ thì tự dùng giọng của máy |
| `audio/en/` | MP3 cho bài Listening IELTS và bài mẫu Writing/Speaking (từ v3.9.1), mỗi bài 2 giọng (`-gb`, `-us`). Danh sách mã `IE_AUDIO` trong `sent-audio.js`. Bài Listening mới chưa có MP3 thì tự dùng giọng của máy |
| `audio/en/w/` | MP3 cho từ vựng IELTS, từ mẫu bảng IPA, câu SVO và câu hỏi Speaking, mỗi mục 2 giọng (`-gb`, `-us`). Danh sách mã `IE_WORDS` trong `sent-audio.js`. Từ/câu mới chưa có MP3 thì tự dùng giọng của máy |
| `exam.js`, `exam-hsk.js`, `exam-ielts.js`, `audio/ex/` | Thi thử: máy thi và chấm điểm, đề HSK 1, đề IELTS Academic, file nghe của đề |
| `ielts-more.js` | Nội dung IELTS bổ sung do app tự soạn (từ vựng, ngữ pháp, Listening/Reading, bài mẫu Writing/Speaking), ghép vào `IELTS_DATA` |
| `hsk-bs.js` | 822 từ bổ sung theo đề cương HSK 3.0 bản 11/2025 (xem mục 18) |
| `bantin.js` | Bản tin tiếng Trung theo PDF 4 kỹ năng: chặng `h3_b1`, `h4_b1`, `h7_b1` (từ, câu) và bài tập `BANTIN` |
| `skills.js` | Màn hình "Bài 4 kỹ năng" ở tab Ôn tập (nghe, nói, đọc, viết) đọc dữ liệu từ `bantin.js` |
| `tone.js` | Chấm thanh điệu offline |
| `sw.js` | Service worker (chạy offline, cập nhật) |
| `nhac-viec.json`, `.github/workflows/nhac-viec.yml` | Tự tạo Issue nhắc việc (GitHub gửi email cho bạn) |
| `vosk/`, `asr.js` | Nhận dạng giọng offline, đang ẩn (không dùng) |

## 3. Quy tắc phiên bản (quan trọng)
- **Có tính năng mới hoặc sửa lỗi:** tăng `H.VER` trong `core.js` VÀ `VERSION` trong `sw.js` (ví dụ `v2.7.0` → `v2.7.1`, và `'hanyu-v2.7.1'`). Người dùng sẽ thấy thông báo cập nhật.
- **Chỉ thêm nội dung (đợt từ mới, câu hỏi luyện nói):** KHÔNG đổi `H.VER`. Nhưng vẫn phải đổi `VERSION` trong `sw.js` để máy người dùng tải file mới (số hiển thị không đổi).
- Thêm file mới (`.js`, ảnh...) thì phải ghi vào danh sách `CORE` trong `sw.js` và `index.html`.

## 4. Lịch nội dung tự mở (7 ngày một đợt)
Cấu hình trong `newdata.js`: `DRIP_START = '2026-12-22'`, `DRIP_DAYS = 7`, `FRESH_DAYS = 3` (từ mới ép hiện pinyin 3 ngày đầu).

| Đợt | Ngày mở | Chủ đề |
|---|---|---|
| 1 | 22/12/2026 | Điện thoại & mạng |
| 2 | 29/12/2026 | Ký túc xá |
| 3 | 05/01/2027 | Lương & ngân hàng |
| 4 | 12/01/2027 | Cơ thể & sức khỏe |
| 5 | 19/01/2027 | Chỉ thị công việc |
| 6 | 26/01/2027 | Mua sắm online |
| 7 | 02/02/2027 | Lễ Tết & chúc mừng |
| 8 | 09/02/2027 | Kết bạn & rủ đi chơi |

**Sau 09/02/2027 hết nội dung soạn sẵn.** Cần thêm đợt mới (xem mục 6).

## 5. Nhắc việc qua email (không cần Claude)
- Workflow `nhac-viec.yml` chạy mỗi sáng 07:30 (giờ Việt Nam). Đúng ngày trong `nhac-viec.json` thì tạo một Issue trên GitHub, GitHub gửi email vào hộp thư gắn với tài khoản `kenhugo9x`.
- Để chắc chắn nhận email: GitHub → Settings → Notifications → bật Email; vào kho → Watch → chọn "All activity" hoặc "Custom: Issues".
- Muốn thêm nhắc việc: thêm một dòng vào `nhac-viec.json` (`date` dạng `YYYY-MM-DD`, `title`, `body`).
- Chạy thử ngay: tab Actions → "Nhắc việc app" → Run workflow (chỉ tạo Issue nếu hôm nay có trong danh sách).
- Lưu ý: GitHub tự tắt workflow có lịch nếu kho không có hoạt động trong 60 ngày. Nếu thấy hết nhắc, vào tab Actions bấm Enable.

## 6. Soạn thêm nội dung (khi hết đợt 8)
1. Mở `newdata.js`, thêm đợt mới vào cuối mảng `DRIP` (mã `n9`, `n10`...) theo đúng định dạng:
   - Từ: `'chữ|pinyin|nghĩa Việt|emoji'` (12 từ mỗi đợt)
   - Câu: `'chữ Hán|pinyin|nghĩa|token token'` (4 câu; ghép các token phải đúng bằng câu bỏ dấu câu)
   - Từ không được trùng với từ đã có ở đợt/chặng khác.
2. Mở `speakq.js`, thêm 2 dòng `sq('n9', ...)` cho đợt đó (câu hỏi, gợi ý, câu trả lời, từng từ kèm pinyin + vai trò, mẹo ngữ pháp).
3. Đổi `VERSION` trong `sw.js` (không đổi `H.VER` nếu chỉ thêm nội dung).
4. Chạy kiểm tra (mục 8), rồi commit và push lên `main`. Đợt sau ngày mở tự hiện.
5. Thêm dòng nhắc việc tương ứng vào `nhac-viec.json`.

## 7. Việc nên làm định kỳ
- Xem bảng xếp hạng: Firebase → Realtime Database → Dữ liệu → nhánh `lb` → xoá mục có tên không phù hợp (bộ lọc tên không bắt hết mọi trường hợp). Thêm từ bị lọt vào `H.badName` trong `core.js`.
- Đọc góp ý của người dùng, ghi vào danh sách việc cần làm (mục 9).
- Điều khoản nằm trong `guide.js` (hàm `H.A.terms`). Nếu đổi cách dùng dữ liệu, phải sửa điều khoản.

## 8. Kiểm tra trước khi đẩy lên
- Cú pháp: `for f in *.js; do node --check $f; done`
- Chạy thử trên máy: `python3 -m http.server 8000` rồi mở `http://localhost:8000`
- Với nội dung mới: kiểm tra không có từ trùng, token ghép đúng câu, pinyin khớp (đã có cách làm trong lịch sử các lần cập nhật).
- Sau khi push, chờ 1-2 phút rồi mở app thật, bấm "Cập nhật" khi thấy thông báo.

## 9. Hạn chế đã biết và ý tưởng sau này
- Điểm bảng xếp hạng do máy người dùng tự gửi nên có thể bị gian lận (chấp nhận được cho nhóm bạn bè). Muốn chặt hơn cần đăng nhập thật (Firebase Authentication).
- Luyện nói chỉ chấm thanh điệu theo câu mẫu, không hiểu nội dung người dùng nói. Nhận dạng giọng (thư mục `vosk/`) đang ẩn vì chạy chưa ổn trên Xiaomi.
- Tài khoản là offline, không tự đồng bộ giữa các máy; người dùng phải lưu file hoặc mã.
- Nội dung từ vựng do AI soạn, nên nhờ người biết tiếng Trung rà soát nghĩa và pinyin.
- Ý tưởng: thêm câu hỏi luyện nói cho chặng gốc, nhắc ôn tập hằng ngày, đồng bộ nhiều máy.

## 10. Lời nhắn khi nhờ Claude (hoặc AI khác) tiếp tục
Dán nội dung sau vào cuộc trò chuyện mới:

> Mình có một PWA học tiếng Trung tên "M-学汉语" (JavaScript thuần, giao diện tiếng Việt), kho GitHub kenhugo9x/Hoc-tieng-Trung, chạy trên GitHub Pages. Hãy đọc HUONG-DAN-DUY-TRI.md trong kho trước. Quy tắc: không bịa thông tin, hỏi lại khi thiếu dữ kiện quan trọng, chỉ lên số phiên bản khi có tính năng mới, kiểm tra trước khi kết luận. Việc hôm nay: …

## 11. Ghi chú về thanh hệ thống trên Android (v2.7.1)
- Một số máy Xiaomi/HyperOS vẽ app dưới thanh trạng thái và thanh điều hướng mà không báo kích thước. Hàm `H.insets` trong `core.js` tự phát hiện và chừa chỗ (34px trên, 42px dưới) qua biến CSS `--sat`/`--sab`. Máy nào báo đúng kích thước thì dùng số máy báo.
- `manifest.webmanifest` dùng `display: standalone` (không dùng fullscreen, vì Xiaomi vẫn hiện thanh hệ thống và gây che khuất).

## 12. Thêm từ vựng từ PDF HanziType hằng tuần (không đổi số phiên bản)

Cuối tuần gửi file PDF "HanziType Studio – Tổng Hợp Cập Nhật ..." cho Claude. Claude sẽ:
1. Đọc PDF (`pdftotext -layout`), tách từ (chủ đề, chữ Hán, pinyin, nghĩa) và câu ghép (chữ Hán, pinyin, nghĩa).
2. Bỏ từ trùng với từ đã có (WMAP khóa theo chữ Hán), cắt câu thành token, thêm pinyin từ lẻ vào `EXTRA_PY` trong `newdata.js`.
3. Thêm mỗi đợt PDF thành một mục `n9, n10, ...` ở cuối `DRIP` (mỗi mục mở sau 7 ngày kể từ mục trước).
4. Kiểm tra: không trùng từ, token ghép lại đúng câu, mọi token có pinyin; chỉ đổi tên cache `VERSION` trong `sw.js`, KHÔNG đổi `H.VER`.
5. Thêm ngày nhắc vào `nhac-viec.json`, rồi commit và đẩy lên.

Lần đầu (PDF 05/12 – 22/12/2026): 140 từ mới (4 từ trùng đã bỏ: 确认, 打扫, 充电, 聚会) và 47 câu thành n9–n16, mở từ 2027-02-16, mỗi 7 ngày. Nhóm từ đồng âm (6 nhóm) chưa có tính năng trong app nên chưa thêm.

## 13. Lịch mở nội dung (cập nhật 23/12/2026)
- Mỗi tuần mới, lúc **0h thứ Hai** (giờ máy người dùng), app tự mở thêm **2 đợt** (`DRIP_PER_WEEK = 2` trong `newdata.js`; tăng số này để mở nhiều từ hơn mỗi tuần).
- Tuần 0 là tuần bắt đầu thứ Hai 21/12/2026 (đợt 1 và 2). Đợt 3–4 mở 28/12, ... đợt 15–16 mở 08/02/2027. Pinyin của từ mới vẫn hiện 3 ngày đầu.
- Nội dung soạn sẵn (n1–n24) mở hết vào 08/03/2027 (đợt 23–24); nhắc việc trên GitHub báo trước ngày 22/02/2027.
- Đợt n17–n24 do Claude soạn thêm theo 3 mục như PDF (Đời sống / Công ty / Công xưởng), kèm 7 nhóm chữ đồng âm mới trong hom.js.

## 14. Trình độ, hồ sơ, sao lưu (v2.9.0)
- **Bài test trình độ 10 câu** (level.js): thay popup 5 mức. Có nút "Tôi chưa học gì" và "Giữ bậc cũ & bỏ qua". Tài khoản cũ (placementVersion < 2) được hỏi 1 lần khi mở app; bỏ qua cũng không hỏi lại. Làm lại ở Cá nhân → Trình độ. Không động tới xp, tiến độ, bài đã học. Hằng số `REQUIRED_PLACEMENT_VERSION = 2` (đổi thành 3 nếu muốn hỏi lại tất cả).
- **Nhãn HSK ước lượng** (learn.js, hàm `hskOf`): u1–u6 → HSK1, u7–u13 → HSK2, n1–n8 → HSK3, n9 trở đi → HSK4. Chỉnh theo thực tế nếu cần. Nhóm chưa có bài hiển thị "Đang cập nhật" (không tạo bài giả). Mốc mềm sau mỗi 15 bài trong từng nhóm.
- **Bảng xếp hạng** có tab Tổng / Mới bắt đầu / HSK 1–3 / 4–6 / 7–9. Mỗi dòng có thêm trường `b` (levelBand); người cũ chưa có `b` chỉ hiện ở tab Tổng. Không cần đổi luật Firebase.
- **Admin**: vẫn dùng khóa bí mật, thêm nút "Dọn tên 0 XP" (xác nhận 2 bước, bỏ qua chính mình). Danh sách `/ban` chính là tombstone, máy khác tự lọc.
- **Sao lưu**: mã MHX1 hiện trong hộp thoại có nút sao chép; popup nhắc lưu mã nếu `backup_code_saved` chưa là `true`. Khôi phục tự bỏ khoảng trắng (không đổi chữ hoa vì mã base64 phân biệt hoa/thường).
- **Hồ sơ**: đổi tên (qua `validateDisplayName`) và ảnh đại diện (emoji hoặc ảnh tự tải nén 128×128, ≤10 KB, chỉ lưu trên máy, không nằm trong mã sao lưu).
- **Hỗ trợ & Góp ý**: FAQ offline và thư tới `nguyenmua199x@gmail.com` với tiêu đề cố định `[App Tiếng Trung - Góp ý] - <loại> - UID:<mã ẩn danh>`.

## 15. Tạm tắt lịch mở theo tuần (23/12/2026)
- `DRIP_ON = false` trong `newdata.js`: tất cả đợt n1–n24 mở ngay, không còn mở theo 0h thứ Hai, không còn ép hiện pinyin 3 ngày đầu. Đặt `DRIP_ON = true` để quay lại lịch cũ (2 đợt mỗi tuần từ `DRIP_START`).
- Bậc HSK 4–6 tự có bài khi n9–n24 mở (nhãn HSK ước lượng trong learn.js). HSK 7–9 chưa có nội dung nên hiện "Đang cập nhật".
- Đợt mới thêm sau này (n25…) cũng mở ngay khi nạp, người dùng thấy popup số từ và câu mới.
- Đã bỏ các nhắc việc hằng tuần trong `nhac-viec.json` vì không còn lịch mở.


## 16. Module IELTS (v3.0.0)

- File mới: `ielts-data.js` (dữ liệu offline 5 chặng Stage 0 → Stage 4), `ielts.js` (giao diện + logic). Không sửa `data.js`, `newdata.js`, các hàm Tiếng Trung.
- Chuyển khóa: thanh `[Tiếng Trung | IELTS]` dưới header, state `activeCourse` ('zh' | 'ielts', mặc định 'zh') lưu ở localStorage riêng.
- localStorage riêng của IELTS: `ielts_progress`, `ielts_mistakes`, `ielts_vocab_saved`, `ielts_settings`. Từ v3.9.0, tiến độ + từ đã lưu + cài đặt được kèm trong file/mã sao lưu MHX1 (trường `ie`, hàm `H.iePack`/`H.ieLoad`); lỗi sai và bản nháp thì không.
- Vào thẳng Stage 0, không có bài xếp lớp. Mở chặng sau khi xong ≥70% hoạt động chặng trước; không có nút mở khóa tất cả (bỏ từ v3.8.2 theo yêu cầu chủ app).
- Thêm nội dung: thêm phần tử vào `vocab/listening/reading/writing/speaking` của chặng trong `ielts-data.js` (id duy nhất trong chặng: l1, l2, r1, w1, s1…). Sau khi sửa nhớ tăng tên cache trong `sw.js`.
- Gia sư là bộ quy tắc offline (chưa có AI trực tuyến). Có hook `H.ieltsTutor.ask(question, ctx)` trả về Promise<string> nếu sau này nối AI thật; lỗi hoặc quá 6 giây thì dùng câu trả lời offline.
- Chấm Writing chỉ là ước lượng tự động (đếm từ, từ nối, đa dạng từ vựng, cấu trúc câu), có ghi chú trong giao diện.
- **XP tiếng Anh (v3.8.0)**: cộng chung vào XP, mục tiêu ngày và bảng xếp hạng của app qua `H.addXp`. Hàm `win()` trong `ielts.js`: từ vựng/IPA/SVO và Speaking 12, Listening/Reading 15 (cần đạt 60%), Writing ngắn 12, Writing đầy đủ 20. Làm lại bài có chấm điểm được 4 XP; mỗi bài chỉ tính 1 lần mỗi ngày. Trò chơi tiếng Anh tối đa 10 XP mỗi ván. Bài đã xong trước bản này không cộng bù.
- **Bổ sung v3.9.0** (`ielts-more.js`, tự soạn, không phải đề thi thật): mỗi chặng thêm 2 bài ngữ pháp (`g1`, `g2`), 1 Listening (`lm1`), 1 Reading có điền từ (`rm1`, từ Stage 2 có thêm chọn tiêu đề), 1 bài Kiểm tra cuối chặng (`t`, trộn tự động 20 câu, 20 XP); từ vựng Stage 0, 1, 2, 4 lên 45–49 từ. Writing có bài mẫu (`sample`, chỉ hiện sau khi nộp), Speaking có nghĩa Việt, câu trả lời mẫu và ghi âm nghe lại (không lưu, không gửi đi). Tất cả là phần bổ sung, số hoạt động cần để mở chặng không đổi.
- **Từ vựng theo chủ đề (v3.12.0)**: danh sách từ và cấp A1–B2 lấy từ *The CEFR-J Wordlist Version 1.5, compiled by Yukio Tono, Tokyo University of Foreign Studies, http://www.cefr-j.org/download.html* (được dùng thương mại nếu ghi nguồn, giữ dòng ghi nguồn ở cuối màn chủ đề); phiên âm từ `ipa-dict` (MIT). Từ C1, nghĩa Việt, câu ví dụ tự soạn. Từ nào đã có ở `ielts-data.js` thì không lặp lại ở `ielts-lex.js`.
  - Tiến độ ở localStorage `ielts_lex`: `done` theo khóa `cấp:tên chủ đề` và số bài, `srs` theo từ `[bậc, ngày đến hạn]` (giãn 1, 3, 7, 14, 30, 60, 120 ngày). Có trong mã sao lưu (`ie.lex`). Vì vậy KHÔNG đổi tên chủ đề, thêm từ thì thêm vào CUỐI chủ đề.
  - Bài từ vựng không nằm trong `idsOf()` nên không đổi điều kiện mở chặng. XP: bài mới 12, học lại 4, ôn tập 10 (mỗi loại 1 lần/ngày); trò chơi tối đa 10 mỗi ván, lần đầu hạ trùm +20 💎.
  - Từ mới chưa có MP3, đọc bằng giọng của máy. Muốn có MP3 thì tạo file và thêm mã vào `IE_WORDS` như các từ cũ.
- **Phiên âm `ielts-lex.js` (v3.14.1)**: đã soát 7.194 từ với từ điển phát âm Anh-Anh của misaki (Apache 2.0) và sửa bằng tay. Biến thể đúng thì giữ (fault /fɒlt/, sure /ʃɔː/). Thêm từ mới thì tự soát lại phiên âm, nguồn ipa-dict có nhiều chỗ sai.
- **Giọng máy cho tiếng Anh (v3.16.2)**: câu chưa có MP3 đọc bằng giọng của máy, chọn theo `pickV` trong `ielts.js`: đúng giọng đã chọn → Anh/Mỹ → Úc, New Zealand, Canada, Ireland. Không dùng giọng Ấn Độ và các vùng khác; máy không có giọng phù hợp thì báo cài “English (UK)”.
- **Câu mẫu Stage 0–1 (v3.16.0)**: mọi từ Stage 0–1 của `ielts-lex.js` đã có câu mẫu trong `IELTS_LEX_EX`, mỗi dòng `cấp|từ|câu tiếng Anh|nghĩa tiếng Việt`, mỗi từ một câu, tự soạn. Trò Đấu trùm lấy câu từ đây để hỏi nghĩa nên trong một cấp không được có hai câu trùng nghĩa tiếng Việt. Stage 2–4 mới có một phần nhỏ.
- **MP3 từ mới Stage 0–4 (v3.14.0, v3.15.0)**: `audio/en/w/<mã từ>-gb.mp3`, danh sách mã ở `IE_WORDS_GB` cuối `sent-audio.js`. Nhóm này chỉ có giọng Anh-Anh; người chọn giọng Mỹ vẫn nghe bằng giọng của máy. `IE_WORDS` là nhóm có đủ 2 giọng, một mã chỉ nằm ở một danh sách.
- **Hội thoại tiếng Anh (v3.13.0)**: tự soạn, nội dung ở `ielts-dialogs.js` (cách ghi có ở đầu file). Nhân vật dùng chung hàm `person` trong `listen.js`. File giọng: `audio/en/d/<mã đoạn>/<số câu>-gb|us.mp3`; sửa chữ tiếng Anh thì phải tạo lại MP3 câu đó và tăng `AUDIO` trong `sw.js`. Thêm đoạn mới: thêm một mục vào mảng + thư mục MP3; chưa có MP3 thì app tạm đọc bằng giọng của máy. Điểm cao nhất lưu ở `S.game.ie.dl`. XP 12 lần đầu đạt 60%, làm lại 4. Không tính vào điều kiện mở chặng.

## 17. Quy trình cập nhật hằng tuần theo PDF (từ 27/12/2026)

| Ngày | Phần | Nguồn |
|---|---|---|
| Thứ 6 hằng tuần | Tiếng Trung | File PDF chủ app gửi |
| Thứ 7 hằng tuần | Tiếng Anh (IELTS) | File PDF chủ app gửi |

Chỉ cập nhật khi chủ app gửi PDF, không tự soạn nội dung thay thế. Không có lịch nhắc tự động cho việc này.

**Tiếng Trung (thứ 6):** làm theo mục 12, thêm thành đợt kế tiếp trong `newdata.js`, bỏ từ trùng. Khi `DRIP_ON = false` (mục 15) thì đợt mới mở ngay và không cần thêm ngày nhắc vào `nhac-viec.json`.

**PDF "4 Kỹ Năng" (từ 28/12/2026):** sửa `bantin.js` (cách thêm ghi ở đầu file). Từ và câu mới thành chặng theo trình độ: Sơ cấp ở cuối HSK 3, Trung cấp ở cuối HSK 4, Cao cấp ở cuối HSK 7–9. Bài tập Nghe/Nói/Đọc/Viết thành mục đầu tiên của `BANTIN`. Lần làm đầu 10 XP, làm lại 3 XP, mỗi bài 1 lần mỗi ngày. Tiến độ và bản nháp bài viết lưu ở `S.skill`.

**Tiếng Anh (thứ 7):** sửa `ielts-data.js`.
1. Chọn Stage theo band ghi trong PDF, rồi chia vào đúng mục: `vocab`, `listening`, `reading`, `writing`, `speaking`. Id không trùng trong cùng chặng (đã có đến l4, r3, w9, s3 ở Stage 3).
2. Bỏ từ vựng đã có ở bất kỳ Stage nào.
3. Bài thêm mới phải có `extra: 1` để không làm tăng điều kiện mở chặng sau (tránh khóa lại chặng người dùng đã mở). Tên bài ghi ngày, ví dụ `(27/12)`.
4. Trường tùy chọn: `note` (ô "Từ vựng & gợi ý"), `why` (giải thích đáp án), `mini: 1` (bài viết ngắn, không chấm band), `title` cho Speaking.
5. PDF thiếu hoặc mâu thuẫn (thiếu biểu đồ, đáp án sai số từ...) thì ghi rõ và báo chủ app, không tự bịa số liệu. Phần tự thêm như phiên âm cũng phải báo.

**Chung cho cả hai:**
1. Tăng `VERSION` trong `sw.js`; không đổi `H.VER` nếu chỉ thêm nội dung (mục 3).
2. Kiểm tra theo mục 8 và chạy thử đạt hết rồi mới đẩy lên. Khi chạy thử tự động, chờ màn hình khởi động tắt và đóng hộp thoại điều khoản trước.
3. Đẩy lên nhánh `main` của cả hai repo, nội dung giống hệt nhau: `Hoc-tieng-trung` (app đang chạy trên GitHub Pages) và `mua-apps` (thư mục `apps/pwa-hoc-tieng-trung/`). Không đụng app khác trong `mua-apps`.
4. Kiểm tra trang đang chạy đã nhận file mới.
5. Báo cáo ngắn: đã thêm gì và ở đâu, đã bỏ từ trùng nào, lỗi trong PDF, phần tự thêm, phần chưa kiểm tra được.

## 18. Từ vựng HSK theo đề cương mới (`hsk.js`, từ 27/12/2026)
- Nguồn danh sách: github.com/drkameleon/complete-hsk-vocabulary (MIT), nhãn `newest-1` … `newest-7` (7 = HSK 7–9). Nghĩa Việt và câu mẫu soạn riêng.
- Quy tắc của chủ app: **chỉ thêm, không xóa hay sửa từ đang có; từ trùng thì bỏ qua ở mọi cấp**.
- Đã xong HSK 1 (162 từ), HSK 2 (166), HSK 3 (422), HSK 4 (904), HSK 5 (1.499, `hsk5.js`), HSK 6 (1.651, `hsk6.js`), HSK 7–9 (4.835, `hsk7.js`). Đã đủ mọi cấp.
- v3.11.0: đối chiếu với file đề cương HSK 3.0 (bản 11/2025, 11.000 mục), thêm 822 từ còn thiếu và 92 câu ở `hsk-bs.js` (chặng cuối của mỗi cấp, HSK 2 không thiếu từ nào). Hai mục 面条儿, 一点儿 chỉ là biến thể 儿 của từ đã có nên bỏ qua.
- Pinyin theo đề cương: đã sửa 93 từ (cả trong câu mẫu). Chữ nhiều âm mà app dạy đúng nghĩa của một âm thì giữ nguyên, ví dụ 长 cháng, 结果 jiéguǒ, 地方 dìfang; 任性 giữ rènxìng (đề cương in rénxìng, nhiều khả năng in nhầm).
- Mã chặng `h<cấp>_<số>`. HSK 1 đứng sau `u6`, HSK 2 sau `u13`, HSK 3 sau `n8`, HSK 4 sau `n28`, các cấp sau nối tiếp cấp trước. Chặng có `extra = true` không khóa lại và không kéo lùi người đã học xa hơn.
- Tab Từ vựng tải dần 60 từ mỗi lần khi cuộn (`V_PAGE` trong tabs.js), tìm kiếm và bộ lọc vẫn chạy trên toàn bộ từ.
- Tab Học gom chặng theo cấp HSK (`drawRoad` trong learn.js): mỗi lần mở một cấp, chỉ bung chặng đang học. Tab Từ vựng lọc theo cấp rồi chọn chủ đề. Chặng mới tự vào đúng cấp nhờ `hskOf`.

## 19. Thi thử HSK và IELTS (v3.10.0, `exam.js`)

- Mở ở: Luyện tập → Thi thử HSK; tab IELTS → Lộ trình → Thi thử IELTS.
- Đề **tự soạn** theo khung đề thật. Không chép đề HSK/IELTS có sẵn (kể cả đề tải miễn phí) khi chưa có giấy phép; trong app chỉ đặt link tới trang chính thức.
- Đề HSK 1 theo khung **HSK 3.0** (thi từ 13/12/2026; đề khung 2.0 đã hết dùng, không đưa vào app): Nghe 20 + Đọc 20 câu, 35 phút, tính trên 200 điểm, đạt từ 120. Khung lấy từ các trang luyện thi trích đề mẫu CTI, chưa đối chiếu bản gốc; có bản gốc thì soát lại. Từ vựng theo đề cương 11/2025 cấp 1.
- Thêm đề: thêm một mục vào `EXAMS` (cùng cấu trúc), file nghe đặt ở `audio/ex/<mã đề>-<phần>.mp3`. HSK đọc mỗi câu 2 lần, IELTS phát 1 lần.
- Chấm: HSK theo tỉ lệ câu đúng; IELTS đổi band theo bảng `BL` (Listening), `BR` (Academic Reading) trong `exam.js`; mốc 5/6/7/8 theo ielts.org, các mốc xen giữa là ước lượng. Writing chỉ ước lượng thô, Speaking không chấm.
- XP: HSK, Listening, Reading 30; Writing 20; Speaking 12; làm lại 5 (mỗi bài 1 lần/ngày). Phải làm từ nửa số câu.
- Lưu: bài đang làm `exam_run`, bài làm gần nhất `exam_last` (chỉ trên máy); điểm cao nhất `S.exam.best` (có trong sao lưu).
