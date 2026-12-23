# Bật bảng xếp hạng thật (Firebase Realtime Database, miễn phí)

App chỉ hiện bảng xếp hạng thật khi `config.js` có địa chỉ máy chủ. Để trống thì app dùng bảng đối thủ máy offline.

## Các bước (khoảng 10 phút, làm trên máy tính)
1. Vào https://console.firebase.google.com và đăng nhập bằng tài khoản Google của bạn.
2. Bấm **Create a project** (Tạo dự án), đặt tên (ví dụ `m-hoc-han-ngu`), có thể tắt Google Analytics, bấm Create.
3. Menu trái: **Build → Realtime Database → Create Database**.
   - Vị trí: chọn **Singapore (asia-southeast1)**.
   - Chế độ: chọn **Start in locked mode** (khoá), bấm Enable.
4. Mở tab **Rules** (Quy tắc), xoá nội dung cũ, dán đoạn dưới đây rồi bấm **Publish**:

```json
{
  "rules": {
    ".read": false,
    ".write": false,
    "ban": {
      ".read": true,
      "$id": {
        ".write": "newData.isString() && newData.val() === root.child('adminkey').val()",
        ".validate": "newData.isString()"
      }
    },
    "lb": {
      "$week": {
        ".read": true,
        "$id": {
          ".write": true,
          ".validate": "newData.hasChildren(['n','xp','t']) && newData.child('n').isString() && newData.child('n').val().length >= 2 && newData.child('n').val().length <= 30 && newData.child('xp').isNumber() && newData.child('xp').val() >= 0 && newData.child('xp').val() <= 20000 && newData.child('t').isNumber() && $id.length >= 8 && $id.length <= 16"
        }
      }
    }
  }
}
```

5. Mở tab **Data**, sao chép địa chỉ ở trên cùng, dạng `https://ten-du-an-default-rtdb.asia-southeast1.firebasedatabase.app` (bỏ dấu `/` ở cuối).
6. Gửi địa chỉ đó cho Claude để nối vào app, hoặc tự sửa `config.js`:
   `window.LB_CONFIG = { url: 'https://...firebasedatabase.app' };` rồi commit và push.

## App gửi gì lên máy chủ
Chỉ khi người dùng bấm **Tham gia**: tên tài khoản, XP tuần này, thời gian cập nhật và một mã ngẫu nhiên, lưu ở `lb/<tuần>/<mã>`. Bấm **Rời bảng** thì mục đó bị xoá.

## Lưu ý
- Điểm tính trên máy người dùng nên ai rành kỹ thuật có thể tự đặt điểm cao (quy tắc chỉ chặn số vô lý trên 20000 XP/tuần).
- Dữ liệu các tuần cũ vẫn nằm lại trên máy chủ, rất nhỏ. Có thể xoá tay nhánh `lb` cũ trong tab Data.
- Gói miễn phí Spark của Firebase đủ cho vài trăm đến vài nghìn người dùng nhẹ.

## Quản trị viên xoá tên rác (chỉ máy của chủ app)
1. Trong Firebase, tab **Data**, bấm dấu **+** ở nút gốc, thêm nhánh tên `adminkey` với giá trị là **mã quản trị bí mật do bạn tự đặt** (chữ và số, dài từ 10 ký tự; không gửi cho ai, kể cả Claude). Quy tắc ở trên không cho ai đọc nhánh này.
2. Dán lại bộ quy tắc mới ở trên (có thêm nhánh `ban`) và bấm **Publish**.
3. Trong app, vào tab **Cá nhân**, bấm nhanh 7 lần vào dòng “Học offline • vX.Y.Z” ở cuối trang, nhập mã quản trị. Mã chỉ lưu trên máy đó, không nằm trong file xuất tài khoản.
4. Ở bảng xếp hạng sẽ có nút 🗑 cạnh mỗi tên. Bấm để gỡ tên đó khỏi bảng của mọi người; người bị gỡ sẽ không gửi điểm lên được nữa. Bấm **Thoát** để tắt chế độ quản trị.

## Trường `b` và tab lọc (v2.9.0)
Mỗi dòng `lb/<tuần>/<id>` có thêm trường tuỳ chọn `b` (NEW, HSK_1_3, HSK_4_6, HSK_7_9). Luật hiện tại không giới hạn trường phụ nên không cần sửa luật. Nút admin "Dọn tên 0 XP" chỉ ghi vào `/ban` như xoá từng tên.
