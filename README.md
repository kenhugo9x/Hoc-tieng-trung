# M-学汉语 – App học tiếng Trung (PWA)

Developed by Nguyễn Mùa · AI-Assisted Development

Kiểu Duolingo (lộ trình, tim, chuỗi ngày, bài ngắn) + Hello Chinese (pinyin màu thanh điệu, SRS, hội thoại, tập viết).

## Chạy thử trên máy tính
    cd thư-mục-này
    python3 -m http.server 8000
Mở http://localhost:8000 (localhost được phép cài PWA).

## Đưa lên mạng để cài vào điện thoại (cần https)
- Netlify Drop (kéo thả thư mục tại app.netlify.com/drop), hoặc
- GitHub Pages / Cloudflare Pages / Vercel (upload cả thư mục).
Sau đó mở link trên điện thoại:
- Android/Chrome: menu ⋮ → "Cài đặt ứng dụng".
- iPhone/Safari: Chia sẻ → "Thêm vào Màn hình chính".
Mở file index.html trực tiếp (file://) vẫn học được, nhưng không cài được và không có chế độ offline.

## Cập nhật nội dung
- Từ vựng, câu, hội thoại: sửa data.js
- Sau khi sửa bất kỳ file nào, đổi VERSION trong sw.js (vd 'hanyu-v2.0.1') để máy người dùng tải bản mới.
