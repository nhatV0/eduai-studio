# Bộ nhận diện EduAI Studio

| File | Dùng cho | Kích thước |
|---|---|---|
| `mark.svg` | Logo gốc (vector), favicon web | bất kỳ |
| `avatar-1000.png` | Ảnh đại diện fanpage / Zalo | 1000×1000 |
| `avatar-180.png` | Icon khi lưu web ra màn hình điện thoại | 180×180 |
| `fb-cover-1640x624.png` | Ảnh bìa fanpage | 1640×624 |
| `post-square-*.png` | Bài đăng vuông | 1080×1080 |
| `post-portrait-*.png` | Bài đăng dọc (hiện to hơn trên điện thoại) | 1080×1350 |
| `../assets/og.jpg` | Ảnh xem trước khi chia sẻ link web | 1200×630 |
| `brand-board.png` | Bảng tổng hợp logo, màu, chữ | 1600×1000 |

**Màu:** Xanh chanh `#D7FF3D` · Than `#0C0C0D` · Than nhạt `#1D1D20` · Ngà `#F2F1EC`
**Chữ:** Be Vietnam Pro (ExtraBold cho tiêu đề, Regular cho nội dung)

## Tạo bài đăng mới
1. Thêm ảnh demo vào `assets/<ten>.webp` (960×600).
2. Thêm 1 dòng vào mảng `jobs` trong `brand/render.cjs`, ví dụ:
   `{ file: 'post-square-ten.png', w: 1080, h: 1080, q: 'type=square&img=ten&tag=Game&title=Tên game&sub=Mô tả ngắn' }`
   Dùng `type=portrait` và `h: 1350` cho bài đăng dọc.
3. Chạy `node brand/render.cjs` (cần Node và Playwright).

Ảnh bìa: nội dung chính nằm trong vùng giữa rộng khoảng 1100px, nên điện thoại cắt hai bên cũng không mất chữ.
