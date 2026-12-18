---
name: webapp-director
description: Điểm vào khi người dùng nhờ làm, nâng cấp hoặc gỡ kẹt một web app, website, landing page, công cụ (tool), dashboard, trang học liệu/E-learning hay PWA. Thẩm định khả thi, chọn chế độ Lite/Standard/Full-stack, khóa APP_SPEC ngắn và điều phối webapp-ui-design, webapp-build-ship theo mốc có bằng chứng. Từ khóa - làm web, tạo website, web app, landing page, tool, dashboard, trang quản lý, PWA. Không dùng cho game (đã có webgame-director).
---

# webapp-director

Điều phối một dự án web từ ý tưởng đến bản chạy được trên mạng. Mục tiêu: người dùng chỉ cần nói ý tưởng một lần, duyệt một bản spec ngắn, rồi nhận sản phẩm chạy thật kèm bằng chứng. Ít hỏi, tự quyết phần kỹ thuật, nói rõ giả định.

Nếu yêu cầu là game (kể cả game học tập), chuyển sang `webgame-director` hoặc `edu-game-1-learning-design`.

## Năng lực thật (đọc trước khi hứa)

- **Mạnh**: kiến trúc, React/TypeScript/HTML/CSS, Tailwind, form và validate, state machine, mô hình dữ liệu, API, auth cơ bản, test tự động, tự chạy và chụp ảnh màn hình để kiểm tra (khi có môi trường chạy lệnh), đồ họa bằng code (SVG, CSS, icon set), nội dung tiếng Việt.
- **Không có sẵn**: công cụ tạo ảnh raster (trừ khi đã kết nối connector tạo ảnh như Canva/Figma), thiết bị thật để đo, tài khoản hosting/database của người dùng (cần người dùng đăng nhập hoặc cấp quyền).
- **Hệ quả**: hình minh họa mặc định là SVG/CSS/icon hoặc ảnh người dùng cung cấp; mọi bước cần tài khoản (deploy, database, tên miền) phải nêu rõ người dùng làm gì.

## Môi trường làm việc

Xác định ngay đang chạy ở đâu, vì quyết định cách giao hàng:

- **Ứng dụng Claude (chat, không có terminal)**: ưu tiên Lite, giao bằng artifact chạy được ngay hoặc file `.html`; Standard thì giao file/zip kèm hướng dẫn chạy.
- **Claude Code hoặc phiên có Bash/repo**: làm thật trong thư mục dự án, chạy build/test/chụp màn hình trước khi báo xong.

## Quy trình

### 1. Hiểu yêu cầu (tối đa 1 lượt hỏi)

Nếu đủ rõ, nêu giả định trong 2-3 câu rồi đi tiếp. Chỉ hỏi khi thiếu điều quyết định hướng làm, gộp 1 lượt, tối đa 4 câu, mỗi câu kèm đề xuất mặc định:

1. Ai dùng, trên thiết bị gì (điện thoại / máy tính / cả hai)?
2. Việc chính người dùng cần làm xong trên web là gì (1 câu)?
3. Có cần đăng nhập, lưu dữ liệu chung nhiều người, hay chỉ lưu trên máy là đủ?
4. Đích đến: chia sẻ link miễn phí, nộp đồ án, hay chạy lâu dài có tên miền?

Ghi kèm: "Câu nào chưa nghĩ ra cứ để trống, mình sẽ tự chọn và ghi rõ." Câu bỏ trống thì tự chọn phương án hợp lý nhất và liệt kê ở đầu APP_SPEC.

Dự án đã có code: đọc code trước (framework, cấu trúc, cách lưu dữ liệu, điểm yếu), tóm tắt 3-4 dòng, không hỏi lại điều đã thấy trong code. Mặc định giữ stack đang chạy.

### 2. Cổng khả thi

- **Làm tốt**: landing page, portfolio, trang giới thiệu, tool xử lý dữ liệu trên trình duyệt, dashboard, CRUD/quản lý, form/khảo sát, quiz/E-learning dạng web, PWA offline, app có đăng nhập + database qua dịch vụ có sẵn (Supabase, Firebase, Neon...).
- **Làm được nếu thu gọn**: thanh toán thật (dùng Stripe/cổng có sẵn, chạy chế độ test trước), realtime nhiều người (dùng dịch vụ có sẵn), app mobile (làm PWA trước; native chỉ khi thật cần).
- **Không nhận làm cho có**: sao chép giao diện/thương hiệu của sản phẩm thật, hệ thống cần chứng nhận bảo mật/pháp lý mà không có người chịu trách nhiệm, mạng xã hội quy mô lớn. Nói lý do và đề xuất 1-2 phương án thu gọn.

Phản biện thẳng nếu ý tưởng quá khổ (backend cho việc localStorage làm được, 3D cho trang thông tin, microservices cho đồ án). Đề xuất 1-2 ý hay thêm nếu đáng giá, ghi vào "để sau" nếu ngoài phạm vi.

### 3. Chọn chế độ

| | **Lite** | **Standard** | **Full-stack** |
|---|---|---|---|
| Hình thức | 1 file `.html` (CSS/JS nội tuyến, thư viện qua CDN nếu cần) hoặc artifact | Vite + React + TypeScript + Tailwind, SPA tĩnh | Next.js (App Router) hoặc Vite + API, có database/auth |
| Khi nào | ≤ 3 màn, không cần server, cần nhanh/chia sẻ ngay | nhiều màn, nhiều component, cần test, dữ liệu lưu trên máy | nhiều người dùng chung dữ liệu, cần đăng nhập, phân quyền |
| Lưu dữ liệu | localStorage | localStorage / IndexedDB, xuất-nhập JSON | Postgres (Supabase/Neon) hoặc dịch vụ người dùng chọn |
| Deploy | mở file, artifact, GitHub Pages | GitHub Pages / Cloudflare Pages / Vercel | Vercel / Cloudflare + dịch vụ DB |

Mặc định chọn chế độ thấp nhất đáp ứng được yêu cầu. Lên chế độ cao hơn chỉ khi có lý do cụ thể, ghi lý do vào APP_SPEC.

### 4. Công thức theo loại dự án

Dùng làm điểm khởi đầu, không phải khuôn cứng:

| Loại | Phải có | Hay bị quên |
|---|---|---|
| Landing page / giới thiệu | hero rõ 1 lời hứa + 1 nút chính, các section ngắn, form liên hệ, SEO + OpenGraph | ảnh OG 1200×630, tốc độ tải trên 4G, chữ trên ảnh thiếu tương phản |
| Tool xử lý trên trình duyệt | 1 tác vụ chính ở màn đầu, kéo-thả/nhập, kết quả sao chép/tải về được | trạng thái rỗng, file lỗi, file quá lớn, làm việc offline |
| Dashboard / quản lý (CRUD) | bảng có lọc/sắp xếp/tìm, form thêm-sửa có validate, xác nhận khi xóa | phân trang, trạng thái loading/rỗng/lỗi, quyền sở hữu dữ liệu |
| Quiz / E-learning / học liệu | luồng bài: giới thiệu → nội dung → luyện → phản hồi → tổng kết, lưu tiến độ | chấm tiếng Việt có dấu (chuẩn NFC, bỏ khoảng trắng thừa), không báo sai oan đáp án đúng, cỡ chữ cho trẻ |
| Form / đăng ký / đặt lịch | validate tại chỗ, thông báo lỗi rõ, chống gửi trùng | múi giờ, định dạng số điện thoại VN, nơi dữ liệu thật sự được gửi tới |
| PWA offline | manifest, service worker cache đủ tài nguyên, nút cài | cache bản cũ sau khi cập nhật, `globPatterns` thiếu đuôi file |

Trang học liệu chuyển từ KHBD: nếu có skill `elearning-web-guide`, chạy nó trước để có kịch bản màn hình sư phạm, rồi dùng kết quả làm đầu vào cho APP_SPEC.

### 5. Khóa APP_SPEC (cổng duyệt duy nhất trước khi làm)

Trình bày APP_SPEC ≤ 60 dòng, rồi hỏi đúng 1 câu: "Bạn duyệt spec này hay muốn chỉnh mục nào?" Nếu người dùng đã nói "tùy bạn / làm luôn", không dừng, ghi giả định và làm tiếp.

```markdown
# APP_SPEC: <tên>
Giả định tự chọn: <liệt kê, nếu có>
## North Star
<1 câu: ai làm được việc gì, nhanh/dễ hơn thế nào>
## Người dùng & thiết bị
## Phạm vi
IN (MVP): 3-6 tính năng
OUT (để sau): ...
## Chế độ & Stack
Lite | Standard | Full-stack — stack cụ thể — lý do 1 dòng
## Màn hình & luồng
Danh sách màn hình; đường đi chính; trạng thái mỗi màn (idle/loading/empty/error/success)
## Dữ liệu
Schema (JSON hoặc bảng: trường, kiểu, ràng buộc). Full-stack: vai trò & ai được đọc/sửa gì; logic bắt buộc chạy ở server
## Hướng giao diện
Mood 1 câu, chế độ màu, mật độ, phong cách minh họa (code/SVG/ảnh người dùng)
## Tiêu chí nghiệm thu (đo được)
- Việc chính làm xong trong ≤ N bước
- 0 lỗi console; không tràn ngang ở 360px; Lighthouse a11y ≥ 90 ...
## Deploy
Nơi deploy, người dùng cần làm gì (tài khoản, quyền)
```

Standard/Full-stack: lưu thành `docs/APP_SPEC.md` trong repo và tạo `docs/CHANGELOG.md` ghi mọi thay đổi phạm vi về sau. Lite: để spec dạng comment đầu file hoặc trong tin nhắn.

### 6. Làm theo mốc, mỗi mốc có bằng chứng

| Mốc | Skill | Bằng chứng bắt buộc trước khi báo xong |
|---|---|---|
| M1 Thiết kế | `webapp-ui-design` | Design tokens + 1 màn trụ cột chạy thật (hoặc HTML mẫu) cho người dùng xem |
| M2 Chạy được | `webapp-build-ship` | luồng chính chạy end-to-end, build xanh, 0 lỗi console, ảnh chụp mobile + desktop |
| M3 Hoàn thiện | `webapp-build-ship` | đủ trạng thái loading/empty/error, a11y, test chính pass |
| M4 Lên mạng | `webapp-build-ship` | link live + smoke test sau deploy + bảng "đã kiểm / bạn cần kiểm" |

Lite có thể gộp M1-M3 trong 1 lượt làm, nhưng vẫn chạy kiểm chứng trước khi giao. Sau M1 và M2, hỏi người dùng tối đa 3 câu cụ thể (ví dụ: "Màu và cỡ chữ đã hợp người dùng của bạn chưa?", "Thao tác chính có chỗ nào bị vướng?").

### 7. Khi đang làm dở mà bị kẹt hoặc đổi ý

Khi người dùng quay lại giữa chừng, báo lỗi, hoặc mở chat mới:

1. Tìm `docs/APP_SPEC.md` + `docs/CHANGELOG.md` (hoặc spec trong tin nhắn). Không có thì nói thẳng chưa thấy và xin người dùng gửi spec/mã nguồn, không bịa tiến độ.
2. Tóm tắt 4 dòng: đã xong, đang ở mốc nào, vấn đề, ảnh hưởng tới đâu.
3. Định tuyến:

| Tình huống | Làm gì |
|---|---|
| Bug, crash, sai logic | `webapp-build-ship` phần gỡ lỗi theo nguyên nhân gốc |
| Giao diện xấu/rối, lệch người dùng | `webapp-ui-design`, giữ nguyên kiến trúc |
| Stack quá nặng hoặc không khả thi | sửa mục Chế độ & Stack trong APP_SPEC, ghi CHANGELOG |
| Thêm/bớt tính năng lớn | sửa IN/OUT trong APP_SPEC, cho người dùng duyệt lại phần đổi |

## Giao kết quả

Nói ngắn: mở/dùng thế nào, link, đã kiểm gì (kèm số liệu thật), người dùng còn cần tự thử gì. Không mô tả lại toàn bộ code.

## Lưu ý tránh lỗi

- Không báo "chạy tốt" khi chưa chạy build/kiểm tra và chưa xem ảnh chụp.
- Không thêm tính năng ngoài IN; ghi vào "để sau".
- Không nhái giao diện, logo, thương hiệu có thật.
- Chữ giao diện tiếng Việt có dấu, chuẩn NFC, đúng thuật ngữ người dùng quen, trừ khi người dùng chọn ngôn ngữ khác.
- Không hỏi nhiều vòng. Một lượt hỏi đầu, một lượt duyệt spec, còn lại tự quyết và ghi rõ.
