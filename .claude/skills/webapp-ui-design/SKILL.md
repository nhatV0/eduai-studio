---
name: webapp-ui-design
description: Thiết kế giao diện cho web app, website, landing page, tool, dashboard hoặc trang học liệu - chốt hướng thẩm mỹ theo người dùng thật, design tokens, component đủ trạng thái, responsive, chuyển động và a11y, rồi dựng ngay 1 màn trụ cột chạy thật để duyệt. Dùng sau webapp-director (mốc M1) hoặc khi người dùng chê giao diện xấu, rối, nhạt, muốn redesign. Không dùng cho đồ họa game.
---

# webapp-ui-design

Biến hướng giao diện trong APP_SPEC thành một hệ thiết kế cụ thể mà code bám theo được, và cho người dùng **nhìn thấy giao diện chạy thật** sớm, thay vì mô tả bằng chữ.

Nguyên tắc: mẫu duyệt là HTML/CSS chạy thật (artifact, file html, hoặc màn trong dự án), không phải ảnh mockup. Thứ người dùng duyệt chính là thứ sẽ được code.

## Đầu vào

- APP_SPEC (người dùng, thiết bị, màn hình, hướng giao diện). Thiếu thì đọc tin nhắn trước hoặc gọi `webapp-director`.
- Tài liệu người dùng đưa nếu có: ảnh chụp trang họ thích, logo, màu thương hiệu, file Figma (đọc qua connector Figma nếu đã kết nối), ảnh minh họa thật.
- Dự án có sẵn: đọc CSS/theme hiện tại, giữ nhận diện (logo, tên menu, route, cấu trúc form) trừ khi người dùng muốn làm mới toàn bộ.

## Quy trình

### 1. Chốt hướng (không hỏi nếu APP_SPEC đã đủ)

Nếu thiếu, hỏi gộp 1 lượt, tối đa 3 câu, có đề xuất mặc định: cảm xúc chủ đạo, sáng/tối/cả hai, có trang/sản phẩm nào muốn giống hoặc tuyệt đối không muốn giống.

Viết **Visual Thesis** 2-3 câu, cụ thể đến mức người khác vẽ ra được. Ví dụ tốt: "Nền giấy ngà ấm, chữ đen nâu, một màu nhấn xanh lục đậm cho hành động; thẻ phẳng viền mảnh, bo 12px; tiêu đề serif, nội dung sans; minh họa SVG nét đơn." Ví dụ kém: "hiện đại, đẹp, thân thiện".

Gợi ý theo người dùng:

| Người dùng | Cỡ chữ nội dung | Vùng chạm | Mật độ | Ghi chú |
|---|---|---|---|---|
| Trẻ 6-11 tuổi | ≥ 18-20px | ≥ 52px | thưa, 1 việc/màn | màu tươi nhưng ít màu, chữ to, phản hồi rõ, ít chữ |
| Học sinh THCS-THPT | 16-18px | ≥ 44px | vừa | tránh trẻ con hóa, có tiến độ/thành tích |
| Người đi làm, giáo viên | 15-16px | ≥ 40-44px | vừa đến dày | tốc độ thao tác, phím tắt, bảng rõ |
| Người lớn tuổi | ≥ 18px | ≥ 48px | thưa | tương phản cao, nhãn chữ thay vì chỉ icon |

### 2. Design tokens

Viết tokens thành biến CSS (Tailwind v4 thì đặt trong `@theme`; Tailwind v3 thì `theme.extend`; Lite thì `:root`). Tối thiểu:

```css
:root {
  /* màu - đặt tên theo vai trò, không theo sắc */
  --bg; --surface; --surface-2; --border;
  --text; --text-muted; --accent; --accent-contrast;
  --success; --warning; --danger; --focus-ring;
  /* chữ */
  --font-sans; --font-display;
  --text-xs .. --text-3xl;     /* thang tỉ lệ ~1.2-1.25 */
  /* khoảng cách, bo góc, bóng, chuyển động */
  --space-1 .. --space-12;     /* bội số 4px */
  --radius-sm; --radius-md; --radius-lg;
  --shadow-sm; --shadow-md;    /* bóng nhuộm sắc nền, không đen xám thuần */
  --dur-fast: 120ms; --dur-base: 200ms; --ease-out: cubic-bezier(.2,.8,.2,1);
}
```

Dark mode: khai báo lại cùng tên biến dưới `[data-theme="dark"]` hoặc `prefers-color-scheme`, không tạo bộ tên mới.

**Kiểm tương phản bằng tính toán, không ước lượng**: chữ thường ≥ 4.5:1, chữ lớn và viền focus ≥ 3:1. Có môi trường chạy lệnh thì tính bằng script nhỏ (công thức relative luminance WCAG) cho mọi cặp chữ/nền trong tokens và in bảng kết quả.

Font: tối đa 2 họ font, có hỗ trợ tiếng Việt đầy đủ (ví dụ Be Vietnam Pro, Inter, Lexend, Nunito, Noto Sans/Serif). Kiểm hiển thị chữ "Tiếng Việt: ằ ẳ ẵ ặ ỡ ự ữ" trước khi chốt.

Icon: đúng **1 bộ** (Lucide mặc định; Phosphor/Tabler nếu hợp hơn), cùng độ dày nét. Không dùng emoji làm icon giao diện.

### 3. Component và trạng thái

Với mỗi component dùng trong APP_SPEC (button, input, select, card, table, modal, toast, tabs, empty state...), đặc tả ngắn:

- 5 trạng thái tương tác: `default`, `hover`, `focus-visible`, `active`, `disabled`.
- 3 trạng thái dữ liệu cho mỗi màn: `loading` (skeleton đúng hình nội dung), `empty` (lời hướng dẫn + 1 hành động), `error` (nói rõ chuyện gì, làm gì tiếp).
- Dùng thẻ ngữ nghĩa: `button`, `a`, `label`, `dialog`, `nav`, `main`.

### 4. Bố cục và responsive

- Thiết kế mobile trước, kiểm ở 360, 390, 768, 1280px.
- `min-height: 100dvh`; `overflow-x: clip` trên `html, body`; lưới dùng `minmax(0, 1fr)` để không tràn.
- Landing: lời hứa + nút chính nằm trong màn đầu; mỗi section 1 ý. App/tool: 1 tác vụ chính nổi bật nhất trên màn đầu.
- Mockup chỉ là tham khảo: không code khung điện thoại hay khung trình duyệt giả vào giao diện thật.

### 5. Chuyển động

- Liệt kê chuyển động sẽ làm (Motion list): micro-interaction (hover/tap/focus), vào/ra (trang, modal, toast, danh sách), phản hồi trạng thái (đang xử lý, xong, lỗi).
- Chỉ animate `transform` và `opacity`; 120-250ms cho UI; 1 thư viện duy nhất (CSS thuần cho Lite; `motion` cho React nếu cần vào/ra phức tạp).
- Tôn trọng `prefers-reduced-motion`: tắt toàn bộ chuyển động lặp và quãng đường lớn.

### 6. Hình ảnh và minh họa

- Mặc định: icon + minh họa SVG vẽ bằng code, hoa văn CSS, gradient nhẹ có chủ đích.
- Ảnh thật: chỉ dùng ảnh người dùng cung cấp, ảnh có giấy phép rõ (ghi nguồn), hoặc ảnh tạo qua connector người dùng đã kết nối. Không dùng ảnh hotlink không rõ nguồn.
- Có ảnh chạy thật thì lập **Asset Manifest**: tên | đường dẫn (`public/assets/...`) | kích thước hiển thị | định dạng (WebP/AVIF; PNG nếu cần alpha) | alt.

### 7. Dựng màn trụ cột để duyệt (bằng chứng của mốc M1)

- Dựng 1 màn quan trọng nhất (hero của landing, hoặc màn làm việc chính của tool) bằng tokens ở trên, dữ liệu mẫu thực tế (tiếng Việt, không lorem ipsum, không số liệu bịa kiểu "10.000+ khách hàng").
- Có môi trường chạy: chụp ảnh ở 390px và 1280px, tự xem lại trước khi gửi. Không có: giao artifact/file html để người dùng mở.
- Hỏi người dùng tối đa 3 câu cụ thể (màu, cỡ chữ, mật độ). Chỉnh trong tokens, không sửa lẻ từng chỗ.
- Khi duyệt xong: các màn còn lại phải dùng cùng tokens và component, không chế thêm màu/kích thước lẻ.

## Đầu ra bàn giao cho webapp-build-ship

1. File tokens (CSS/Tailwind theme) + bảng tương phản đã tính.
2. Danh sách component + trạng thái.
3. Motion list.
4. Asset Manifest (nếu có ảnh thật).
5. Màn trụ cột đã duyệt (code).

Với dự án Standard/Full-stack, ghi tóm tắt mục 1-4 vào `docs/DESIGN.md`.

## Chống giao diện "AI-slop"

Tự soát trước khi gửi:

- Không gradient tím-xanh mặc định, không glassmorphism tràn lan, không 3 thẻ tính năng y hệt nhau có icon trong ô tròn trừ khi thật hợp nội dung.
- Không emoji làm icon, không tiêu đề in nghiêng rập khuôn, không thẻ lồng thẻ nhiều lớp.
- Không số liệu, lời chứng thực, logo đối tác bịa.
- Không chữ xám nhạt trên nền trắng (kiểm tương phản), không nút chính nhiều hơn 1 trên một vùng.
- Mỗi màn có một điểm nhìn rõ ràng; khoảng trắng có chủ đích.
