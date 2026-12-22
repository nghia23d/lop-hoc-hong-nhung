# Nhận đăng ký vào Google Sheet

Mất khoảng 5 phút, miễn phí, không cần server.

1. Tạo một Google Sheet mới, đặt tên ví dụ “Đăng ký lớp cô Nhung”.
2. Trong Sheet: **Tiện ích mở rộng → Apps Script**. Xóa code mẫu, dán toàn bộ nội dung file `Code.gs` này vào.
3. (Tùy chọn) Điền email nhận thông báo vào `NOTIFY_EMAIL`.
4. Bấm **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   Bấm Triển khai, cấp quyền khi Google hỏi.
5. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/.../exec`).
6. Dán URL đó vào `sheetEndpoint` trong `src/config.mjs`, commit, `git pull`, push rồi chạy `npm run deploy`. Xong.

Từ giờ, khi ba mẹ bấm “Gửi đăng ký”, một dòng mới xuất hiện trong Sheet (kèm email báo nếu đã điền).

Mỗi lượt **thi thử** trên web cũng được ghi vào tab **“Thi thử”** (thời gian, đề, số câu đúng, điểm, thời gian làm), nên đếm số dòng là biết có bao nhiêu người đã làm bài.
Nếu sửa `Code.gs`, nhớ **Triển khai → Quản lý triển khai → Chỉnh sửa → Phiên bản mới** thì thay đổi mới có hiệu lực.

Trang **/admin/** trên web đọc báo cáo tổng hợp (số đăng ký, số lượt thi thử, điểm trung bình…) từ chính ứng dụng web này qua `?report=1`. Báo cáo chỉ có con số tổng hợp, không có tên hay số điện thoại.
