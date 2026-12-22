# Bộ nhận diện EduAI Studio

Đọc trước: **`EduAI-Studio-bo-nhan-dien.pdf`** (sổ tay 11 trang: logo, màu, chữ, hình ảnh, giọng nói).

| Thư mục / file | Có gì |
|---|---|
| `logo/` | Logo SVG và PNG nền trong suốt: ngang, dọc, biểu tượng; bản nền tối, nền sáng, đen, trắng. `hoa-tiet.svg` là họa tiết nền |
| `social/` | Bài đăng 1080×1350 và story 1080×1920 cho 6 demo; 3 ảnh dịch vụ |
| `an-pham/` | Khung mở đầu, kết thúc video 1920×1080; danh thiếp 90×54mm; bìa giáo án A4 |
| `avatar-1000.png`, `fb-cover-1640x624.png` | Ảnh đại diện, ảnh bìa fanpage |
| `post-launch-*.png`, `post-launch-caption.txt` | Bài ra mắt website |
| `mark.svg`, `avatar-180.png` | Favicon, icon màn hình điện thoại (trang web đang dùng, đừng đổi tên) |
| `tokens.css` | Màu, font, bo góc dạng biến CSS |

**Màu:** Xanh chanh `#D7FF3D` · Than `#0C0C0D` · Than nhạt `#1D1D20` · Ngà `#F2F1EC`
**Chữ:** Be Vietnam Pro (ExtraBold tiêu đề, SemiBold nhãn, Regular nội dung), file ở `assets/fonts/`
**Ba mảnh logo:** trang sách = Giáo án · ngôi sao = Game AI · nút play = Video AI

## Tạo ảnh mới
1. Thêm ảnh demo vào `assets/<ten>.webp` (960×600).
2. Thêm một dòng vào mảng `DEMOS` trong `brand/render.cjs`: `['ten', 'Game', 'Tên hiển thị', 'Mô tả ngắn']`.
3. Chạy `node brand/render.cjs ten` (cần Node và Playwright). Bỏ `ten` để xuất lại tất cả.

Khung mở đầu video cho từng bài: sửa `q` của `video-mo-dau.png` thành `type=video-mo&title=Tên bài&sub=Tin học · Lớp 10`.
Ảnh bìa fanpage: nội dung nằm trong vùng giữa rộng khoảng 1100px, điện thoại cắt hai bên cũng không mất chữ.
