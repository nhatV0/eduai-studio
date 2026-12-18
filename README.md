# EduAI Studio – Trang đặt hàng Giáo án, Game AI, Video AI

Trang web tĩnh (1 file `index.html`) gồm: giới thiệu dịch vụ, danh mục dự án để khách dùng thử, form đăng ký đơn hàng, liên hệ Zalo/Facebook.

## Sửa thông tin
Mở `index.html`, tìm khối `CONFIG` và `PROJECTS` trong thẻ `<script>` cuối file:
- `brand`, `zalo`, `facebook`, `messenger`, `github`: thông tin liên hệ.
- `sheetEndpoint`: URL Google Apps Script để đơn tự lưu vào Google Sheets (xem `apps-script.gs`).
- `PROJECTS`: thêm/bớt dự án. `demo: true` nghĩa là link dùng thử `https://nhatv0.github.io/<repo>/`.

## Đơn hàng đi đâu?
1. Khách điền form → web tạo **mã đơn** và nội dung đơn, tự sao chép vào bộ nhớ tạm.
2. Khách bấm **Gửi qua Zalo** / **Messenger** và dán nội dung.
3. Nếu đã cài `sheetEndpoint`, đơn còn được lưu tự động vào Google Sheets (kể cả khi khách không nhắn).

## Đưa lên mạng bằng GitHub Pages
Đẩy các file lên một repo công khai → Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
Trang sẽ có địa chỉ `https://nhatv0.github.io/<tên-repo>/`.
