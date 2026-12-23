# HANDOFF: tóm tắt dự án EduAI Studio (để chuyển sang phiên Claude Code mới)

> Cập nhật: 22/12/2026. Bạn chỉ cần đọc file này là nắm toàn bộ bối cảnh, không cần lịch sử chat cũ.

## 1. Chủ dự án và mục tiêu
- Chủ dự án: lập trình viên kiêm người soạn giáo án. GitHub: `nhatV0`.
- Fanpage: https://www.facebook.com/profile.php?id=61578508379232
- Zalo: 0852007710. Messenger: https://m.me/61578508379232
- Mục tiêu: một website để khách
  1. đặt hàng **Giáo án**, **Game AI**, **Video AI**;
  2. xem và chơi thử các dự án demo (chỉ để link demo, **không** để link mã nguồn).
- Phong cách đã chốt:
  - hiện đại, tối giản chữ, có chuyển động;
  - nút chủ yếu là icon, kích thước vừa;
  - chạy tốt trên cả PC và điện thoại.
- Người dùng giao tiếp bằng **tiếng Việt**.

## 2. Đường dẫn
| Mục | Giá trị |
|---|---|
| Link chính | https://eduaistudio.pages.dev (Cloudflare Pages, project `eduaistudio`, nối Git, tự deploy khi push lên `main`) |
| Link phụ | https://nhatv0.github.io/eduai-studio/ (GitHub Pages, nhánh `main`, thư mục gốc) |
| Repo | https://github.com/nhatV0/eduai-studio, nhánh `main` |
| Commit mới nhất | `c70ee26` (post ra mắt) |

Deploy rất đơn giản: `git push origin main` là cả hai nơi tự cập nhật sau khoảng 1 phút.
Rollback: dùng `git revert`, hoặc vào Cloudflare → Pages → eduaistudio → Deployments → Rollback.

## 3. Cấu trúc repo
```
index.html          Toàn bộ site (Lite, 1 file, CSS+JS inline, ~650 dòng). APP_SPEC nằm trong comment đầu file.
assets/fonts/       Be Vietnam Pro tự lưu, không gọi Google Fonts
assets/*.webp       ảnh chụp demo 960x600; assets/og.jpg 1200x630 (ảnh chia sẻ)
apps-script.gs      Google Apps Script nhận đơn vào Google Sheets (tuỳ chọn, chưa bật)
scripts/smoke.cjs   Smoke/E2E Playwright: node scripts/smoke.cjs <url>
robots.txt, sitemap.xml   trỏ về eduaistudio.pages.dev
README.md           Hướng dẫn sửa CONFIG/DEMOS, chạy local, deploy
.claude/skills/     webapp-director, webapp-ui-design, webapp-build-ship (skill người dùng cài vào dự án)
brand/              Bộ nhận diện (xem mục 5)
```

## 4. Website (index.html)
### Design tokens (người dùng yêu cầu GIỮ NGUYÊN màu)
| Token | Giá trị |
|---|---|
| `--bg` | `#0c0c0d` |
| `--surface` | `#151517` |
| `--surface-2` | `#1d1d20` |
| `--border` | `#2a2a2e` |
| `--text` | `#f2f1ec` |
| `--text-muted` | `#a3a3aa` |
| `--accent` (lime) | `#d7ff3d` |
| `--danger` | `#ff7a7a` |

Font: Be Vietnam Pro (400, 600, 800). Icon: Lucide, dạng SVG sprite inline.

### Các phần của trang
1. **Header sticky:**
   - logo `#i-logo` cùng chữ "EduAI *Studio*";
   - nút "Công cụ" (có chữ khi màn hình rộng hơn 600px) và 3 nút icon có tooltip (`data-tip`; nút sát mép phải dùng `data-tip-end` để không bị tràn ngang).
2. **Hero:** "cửa sổ sách" (`#win`): logo phóng to, ảnh 5 demo game/tương tác lần lượt hiện trong trang sách, bấm để chơi thử; nút `#motionBtn` dừng mọi chuyển động. Bên dưới là 1 dải marquee ảnh demo. Dải có `aria-hidden`, kèm `grid-template-columns:minmax(0,1fr);overflow:hidden` để chống tràn.
3. **Dịch vụ:** 3 ô màu, mỗi ô một mảnh logo (sách = Giáo án, sao = Game AI, play = Video AI). Cả ô là link `data-pick` chọn sẵn loại đơn.
   - Tiếp theo là mục **`#khoa-hoc`**: bảng giá 3 gói Tin học THPT (mảng `COURSES`, giá người dùng chốt 23/12/2026). Nút Đăng ký chọn sẵn loại "Khóa học" và gói trong form. Link đăng ký để dán ở nơi khác: `https://eduaistudio.pages.dev/#khoa-hoc`.
4. **`#demo`:** chip lọc (Tất cả / Game / Tương tác / Học liệu) và lưới 7 thẻ. Thẻ đầu là thẻ lớn.
   - Sau lưới là mục **`#cong-cu`** (mảng `TOOLS`): Gọi Tên Học Sinh (repo `Ramdom-strudent_tool`) và Câu Hỏi Tương Tác (repo `question`, 3 trò gồm Đường đua tử thần, `https://cau-hoi-tuong-tac.taplamsu.workers.dev`, nút mở trang giáo viên `/gv`), Chấm Phiếu (`https://cham-phieu-pied.vercel.app/`). Nút "Công cụ" trên đầu trang dẫn tới đây.
5. **`#dat-hang`:** form đặt hàng.
   - Chọn loại bằng tile.
   - Bắt buộc: tên, SĐT, môn, lớp, mô tả. Loại "Khóa học" chỉ hỏi tên, SĐT, gói, lớp (`data-not` để ẩn trường).
   - Có trường động `.dyn` và phần `<details>` "Thêm chi tiết".
   - Lỗi báo inline qua `aria-invalid`.
   - Cột trái có mục hỏi đáp `.faq` (4 câu; giáo án, game, video chưa có bảng giá vì chưa có số liệu giá).
6. **Dialog, toast, nút Zalo nổi** (nằm trong `<aside>`).

### Luồng gửi đơn
1. Tạo mã đơn `DHyymmdd-XXXX` và copy nội dung đơn vào clipboard.
2. Mở dialog có nút Zalo và Messenger để khách dán đơn vào.
3. Lưu bản nháp vào localStorage (`v:1`).
4. Nếu `CONFIG.sheetEndpoint` có URL Apps Script thì POST đơn vào Google Sheets. **Hiện để trống.** Người dùng nói form "tạm thời sài ổn".

### Cấu hình
```js
const CONFIG = { brand:"EduAI Studio", zalo:"0852007710",
  facebook:"https://www.facebook.com/profile.php?id=61578508379232",
  messenger:"https://m.me/61578508379232", sheetEndpoint:"" };
```

### DEMOS
Link dạng `https://nhatv0.github.io/<slug>/` (hoặc `url` riêng), ảnh tại `assets/<slug>.webp`.

| slug | loại |
|---|---|
| tin-hoc-thpt | lesson (thẻ lớn, mở đầu cửa sổ sách), `url` `https://tin-hoc-thpt.taplamsu.workers.dev/` |
| code-combat-shortquest | game |
| nha-may-du-lieu-game | game |
| WORDQUESTKIDS | game |
| BAITUONGTACHOA11_BAI12 | interactive |
| BienNienSuViet | interactive |
| TinCBT | lesson |
| SanphamhoctapMaiLe | lesson, `hidden:true` (người dùng chọn ẩn) |
| chialopne | lesson, `hidden:true` (người dùng chọn ẩn) |

Ảnh SanphamhoctapMaiLe được chụp ở phần "Sản phẩm" để tránh lộ ảnh chân dung người thật.

### Lưu ý kỹ thuật đã gặp
- Không đặt tên biến toàn cục `top` vì trùng `window.top`. Biến cuộn trang hiện tên là `header`.
- Kết quả đã kiểm tra:
  - không tràn ngang ở các khổ 360, 390, 768, 1280;
  - axe 0 lỗi;
  - tương phản đạt AA;
  - có hỗ trợ reduced-motion.

### Kiểm thử
```bash
python3 -m http.server 4173
node scripts/smoke.cjs http://localhost:4173/
node scripts/smoke.cjs https://eduaistudio.pages.dev/
```
Script smoke kiểm tra:
- lỗi console, request hỏng, tràn ngang, ảnh hỏng, nút icon thiếu aria-label;
- bộ lọc Game hiện 3 thẻ;
- lỗi khi gửi form trống và khi nhập SĐT sai;
- nội dung đơn Video tạo ra đúng.

## 5. Bộ nhận diện (brand/). Người dùng đã chốt: GIỮ LOGO VÀ TÊN
- **`mark.svg`:** logo hình vuông bo góc màu lime, trong có cuốn sách mở, tam giác play và ngôi sao nhỏ ở góc.
- **Ảnh đã xuất:**
  - `avatar-1000.png`, `avatar-180.png` (ảnh đại diện);
  - `fb-cover-1640x624.png` (ảnh bìa fanpage);
  - `brand-board.png`;
  - `post-square-code-combat.png`, `post-portrait-wordquest.png` (mẫu bài giới thiệu demo).
- **Post ra mắt:**
  - ảnh `post-launch-1080x1350.png` (bản dọc, nên đăng bản này) và `post-launch-1080x1080.png`;
  - caption trong `post-launch-caption.txt`.
- **`template.html`:** nhận tham số URL `type=cover|og|square|portrait|launch|launch-sq`, cùng `title`, `sub`, `img`, `tag`, `kicker`.
- **`render.cjs`:** chạy `node brand/render.cjs` để xuất lại tất cả ảnh bằng Playwright. Muốn thêm ảnh thì thêm một dòng vào mảng `jobs`.
- **`shots/`:** ảnh chụp thật của site (desktop và mobile), dùng cho post ra mắt.
- **`README.md`:** hướng dẫn thương hiệu.
  - Màu: #D7FF3D, #0C0C0D, #1D1D20, #F2F1EC.
  - Font: Be Vietnam Pro.

- **Bổ sung 22/12/2026** (chi tiết trong `brand/README.md`):
  - `EduAI-Studio-bo-nhan-dien.pdf` (sổ tay, nguồn `guidelines.html`), `tokens.css`;
  - `logo/` (SVG + PNG đủ bản), `social/` (bài đăng, story, ảnh dịch vụ), `an-pham/` (khung video, danh thiếp, bìa giáo án);
  - ảnh bìa, og, post ra mắt đã xuất lại theo giao diện web mới.

## 6. Việc người dùng còn phải TỰ làm
- [ ] Đổi ảnh đại diện fanpage sang `brand/avatar-1000.png` và ảnh bìa sang `brand/fb-cover-1640x624.png`.
- [ ] Đăng post ra mắt: ảnh `brand/post-launch-1080x1350.png`, caption `brand/post-launch-caption.txt`, rồi ghim bài.
- [ ] Xoá nhánh thừa `eduai-site` trong repo `nhatV0/danhthiep`, tại https://github.com/nhatV0/danhthiep/branches. Nhánh `main` của repo đó không bị đụng tới.
- [ ] (Tuỳ chọn) Bật lưu đơn vào Google Sheets: làm theo `apps-script.gs`, rồi dán URL vào `CONFIG.sheetEndpoint`.

## 7. Ý tưởng có thể làm tiếp
- Thêm demo mới: thêm phần tử vào mảng `DEMOS`, thêm ảnh `assets/<slug>.webp` (960×600), rồi push.
- Thêm bảng giá (cần người dùng cung cấp mức giá).
- Gắn tên miền riêng vào Cloudflare Pages (Custom domains).
- Làm thêm mẫu post cho từng demo bằng `brand/template.html` (type square hoặc portrait).
- Tích hợp Gemini API (cần API key do người dùng cung cấp).

## 8. Quy tắc làm việc / bảo mật
- Không đưa secret hay token vào chat, code hoặc biến môi trường.
  - Người dùng đã **từ chối** cấp Cloudflare API token. Không hỏi lại.
  - Repo đã nối Git nên chỉ cần push, không cần token.
- Cloudflare: chỉ dùng tài khoản cá nhân của người dùng. **Không** dùng tài khoản "CSET Software".
- Email người dùng là thông tin riêng, không đưa vào bất kỳ request ra ngoài nào.
- Thay đổi xong thì tự commit và push lên `main`; người dùng đã cho phép.
- Sau khi deploy, chạy smoke test trên link live.
