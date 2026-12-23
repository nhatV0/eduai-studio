# EduAI Studio

Trang giới thiệu và nhận đặt hàng **Giáo án, Game AI, Video AI**, có lưới demo để khách chơi thử.

**Link chính:** https://eduaistudio.pages.dev/ (Cloudflare Pages, tự deploy từ nhánh `main`)

Link phụ: https://nhatv0.github.io/eduai-studio/ (GitHub Pages)

## Có gì trong trang
- Hero "cửa sổ sách": logo phóng to, các demo lần lượt hiện trong trang sách, bấm vào để chơi thử. Kèm băng ảnh demo chạy ngang. Có nút dừng chuyển động, và tự tắt khi máy bật "giảm chuyển động".
- 3 dịch vụ, mỗi ô mang một mảnh của logo: bấm vào ô thì form tự chọn đúng loại.
- Hỏi đáp cạnh form đặt hàng.
- Mục Công cụ (nút "Công cụ" trên đầu trang): sửa ở mảng `TOOLS`.
- 6 demo, lọc theo Game, Tương tác, Học liệu. Bấm vào thẻ để mở bản chơi thử.
- Form đặt hàng: kiểm tra lỗi ngay tại ô, tạo mã đơn, sao chép nội dung đơn, gửi qua Zalo hoặc Messenger. Nếu cài thêm thì đơn tự lưu vào Google Sheets.

## Cấu trúc
```
index.html          toàn bộ trang (CSS/JS nội tuyến, 18 icon Lucide)
assets/*.webp       ảnh chụp demo (960×600)
assets/fonts/       Be Vietnam Pro tự lưu (giấy phép OFL)
assets/og.jpg       ảnh chia sẻ mạng xã hội (1200×630)
apps-script.gs      mã Google Apps Script lưu đơn vào Google Sheets
scripts/smoke.cjs   kiểm tra tự động (Playwright)
robots.txt, sitemap.xml
.claude/skills/     webapp-director, webapp-ui-design, webapp-build-ship
```

## Sửa nội dung
Trong `index.html`, tìm khối `CONFIG` và `DEMOS` ở cuối file:
- `CONFIG`: tên thương hiệu, số Zalo, Facebook, Messenger, `sheetEndpoint`.
- `DEMOS`: mỗi demo có `slug` (tên repo, link là `https://nhatv0.github.io/<slug>/`), `cat` (`game`, `interactive` hoặc `lesson`), `title`, `sub`. Dự án không nằm ở GitHub Pages thì thêm `url`. Thêm `feature:true` để thẻ hiện cỡ lớn, `hidden:true` để ẩn khỏi trang.
- Ảnh của demo đặt ở `assets/<slug>.webp`, kích thước 960×600.

## Lưu đơn vào Google Sheets
Làm theo hướng dẫn ở đầu file `apps-script.gs`, sau đó dán URL Web App vào `CONFIG.sheetEndpoint`.

## Chạy và kiểm tra trên máy
```bash
python3 -m http.server 4173
```
```bash
node scripts/smoke.cjs http://localhost:4173/
```
Script kiểm tra: không có lỗi console hay request lỗi, không tràn ngang ở 360, 390, 768 và 1280px, nút icon có nhãn, bộ lọc chạy đúng, luồng đặt hàng chạy trọn vẹn.

## Deploy và quay về bản cũ
Đẩy code lên nhánh `main` thì cả Cloudflare Pages (project `eduaistudio`, nối GitHub) và GitHub Pages đều tự cập nhật sau 1–2 phút.
Muốn quay về bản trước: chạy `git revert <commit>` rồi đẩy lên, hoặc vào Cloudflare → Workers & Pages → eduaistudio → Deployments, chọn bản cũ và bấm Rollback.
