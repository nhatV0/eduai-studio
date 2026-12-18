---
name: webapp-build-ship
description: Lập trình, tự kiểm chứng, gỡ lỗi và đưa lên mạng một web app, website, tool hoặc dashboard theo APP_SPEC và thiết kế đã duyệt - dựng dự án đúng phiên bản hiện hành, code đủ trạng thái, chạy build/test/chụp màn hình, báo cáo tách "đã kiểm / bạn cần kiểm", deploy GitHub Pages, Vercel hoặc Cloudflare kèm smoke test. Dùng ở mốc M2-M4 của webapp-director, khi người dùng báo bug web, hoặc khi cần deploy, đóng gói zip, viết README.
---

# webapp-build-ship

Viết code bám APP_SPEC và thiết kế đã duyệt, rồi chứng minh nó chạy. Mọi lời "xong" phải đi kèm bằng chứng thật: output lệnh, ảnh chụp, link live.

## 0. Trước khi viết dòng code đầu tiên

- Đọc APP_SPEC, DESIGN (tokens, component, motion list, Asset Manifest). Thiếu thì gọi `webapp-director` / `webapp-ui-design` hoặc nêu giả định.
- **Kiểm phiên bản hiện hành, không đoán từ trí nhớ**: `npm view <gói> version` cho framework chính (vite, react, next, tailwindcss...), đọc docs đi kèm gói nếu có (ví dụ `node_modules/next/dist/docs/`). Không có mạng thì nói rõ phiên bản đang giả định.
- Dự án có sẵn: đọc `package.json`, cấu trúc thư mục, lockfile. Dùng gói đã cài; không tự đổi thư viện, không migrate khi người dùng không yêu cầu. Liệt kê file sẽ tạo/sửa trước khi sửa.
- Dự án nhiều màn: chia đợt (Đợt 1: khung + tokens + luồng chính; Đợt 2: màn phụ, hoàn thiện). Mỗi đợt kết thúc ở trạng thái chạy được.

## 1. Dựng dự án

- Lite: 1 file `index.html`, CSS/JS nội tuyến, thư viện qua CDN có ghim phiên bản. Không nhồi ảnh lớn dạng Base64.
- Standard: scaffold không tương tác (ví dụ `npm create vite@latest app -- --template react-ts`), thêm Tailwind theo đúng hướng dẫn của phiên bản đã kiểm, Vitest cho logic.
- Full-stack: Next.js App Router (hoặc stack trong APP_SPEC); database/auth qua dịch vụ người dùng chọn. Mọi khóa bí mật đọc từ biến môi trường, tạo `.env.example`, không commit `.env`.
- Cấu trúc gợi ý: `src/components`, `src/features/<tính-năng>`, `src/lib` (logic thuần, có test), `src/styles/tokens.css`, `public/assets`. File > ~250 dòng thì tách.

## 2. Quy tắc code

**Giao diện**
- Chỉ dùng tokens; không viết cứng mã màu, cỡ chữ, bo góc lẻ. File CSS gốc chỉ nối thêm, không xóa chỉ thị framework (`@import "tailwindcss"`, `@tailwind`).
- Đủ 5 trạng thái tương tác, 3 trạng thái dữ liệu (loading/empty/error) như DESIGN; thẻ ngữ nghĩa; `label` cho mọi input; `:focus-visible` rõ.
- Làm đủ motion list; chỉ animate `transform`/`opacity`; tắt khi `prefers-reduced-motion`.
- Ảnh: một object `ASSETS` tập trung khớp Asset Manifest (base lấy từ `import.meta.env.BASE_URL` với Vite); luôn có `width`/`height` hoặc `aspect-ratio`, `alt`, `loading="lazy"` cho ảnh dưới màn đầu; lỗi tải thì fallback gọn đúng tỉ lệ.

**Logic và dữ liệu**
- Luồng nhiều bước dùng state machine hoặc union type; không để trạng thái bất khả thi (vừa loading vừa error).
- Validate mọi đầu vào tại biên (Zod hoặc tương đương). Dữ liệu localStorage: có `version`, đọc trong `try/catch`, dữ liệu hỏng thì khôi phục mặc định thay vì trắng trang.
- Chống bấm liên tục/gửi trùng (disable khi đang gửi, idempotency key nếu có server).
- So khớp chữ tiếng Việt: chuẩn hóa NFC, cắt khoảng trắng, so không phân biệt hoa thường; chỉ bỏ dấu khi đề bài cho phép.

**Server và bảo mật (Full-stack)**
- Tách route → service → truy cập dữ liệu; chỉ truy vấn tham số hóa/ORM.
- Mọi endpoint đọc/sửa/xóa kiểm quyền sở hữu tài nguyên (chặn IDOR); logic nhạy cảm (điểm, giá, quyền, thanh toán) chạy ở server, không tin giá trị client gửi lên.
- Supabase: bật Row Level Security cho mọi bảng và viết policy; không đưa service-role key ra client.
- Không `innerHTML` với dữ liệu người dùng; rate limit form công khai.

**PWA (nếu có)**: `vite-plugin-pwa`, `globPatterns` bao đủ đuôi file có trong `public/assets`, có cơ chế báo "có bản mới, tải lại".

## 3. Vòng tự kiểm chứng (bắt buộc trước khi báo xong)

Có môi trường chạy lệnh thì chạy hết; không có thì làm phần đọc-soát và đưa phần còn lại vào mục "bạn cần kiểm".

1. `npm run build` (và `tsc --noEmit` nếu tách) xanh; `npm test` cho phần logic.
2. Chạy bản build (`npm run preview` hoặc server tĩnh), mở bằng Playwright: luồng chính end-to-end, 0 lỗi console, 0 request 4xx/5xx, không tràn ngang.
3. Chụp màn hình ở 390×844 và 1280×800 cho mỗi màn chính, **tự xem ảnh** và sửa chỗ lệch thiết kế trước khi gửi.
4. Kiểm a11y nhanh (axe-core qua Playwright nếu cài được), tab qua toàn bộ trang bằng bàn phím.

Mẫu script smoke (Node, cần `npm i -D playwright && npx playwright install chromium`):

```js
// scripts/smoke.mjs  — node scripts/smoke.mjs http://localhost:4173
import { chromium } from 'playwright';
const url = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
const errors = [];
for (const [name, vp] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 800 }]]) {
  const page = await browser.newPage({ viewport: vp });
  const skip = s => /favicon\.ico/.test(s);
  page.on('console', m => m.type() === 'error' && !/Failed to load resource/.test(m.text())
    && !skip(m.location().url ?? '') && errors.push(`[${name}] ${m.text()}`));
  page.on('pageerror', e => errors.push(`[${name}] ${e.message}`));
  page.on('requestfailed', r => !skip(r.url()) && errors.push(`[${name}] FAILED ${r.url()}`));
  page.on('response', r => r.status() >= 400 && !skip(r.url()) && errors.push(`[${name}] ${r.status()} ${r.url()}`));
  await page.goto(url, { waitUntil: 'networkidle' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  if (overflow) errors.push(`[${name}] tràn ngang`);
  await page.screenshot({ path: `smoke-${name}.png`, fullPage: true });
}
await browser.close();
console.log(errors.length ? errors.join('\n') : 'SMOKE OK');
process.exit(errors.length ? 1 : 0);
```

Không tải được Chromium của Playwright thì dùng Chrome có sẵn trên máy: `chromium.launch({ channel: 'chrome' })` hoặc `executablePath`.

Viết thêm test E2E cho luồng chính bằng locator bền (`getByRole`, `getByLabel`), không `waitForTimeout` cứng.

## 4. Gỡ lỗi theo nguyên nhân gốc

Khi có bug (người dùng báo hoặc tự phát hiện):

1. Tái hiện được trước (lệnh, bước bấm, dữ liệu). Chưa tái hiện được thì nói rõ và xin thêm thông tin cụ thể (trình duyệt, thiết bị, ảnh/log).
2. Chỉ ra `file:dòng` và cơ chế gây lỗi; không vá đoán mò.
3. Vá tại gốc + thêm test hoặc kiểm tra chặn tái phát.
4. Chạy lại vòng kiểm chứng phần liên quan.
5. Cùng một lỗi nặng đã sửa 2 lần vẫn còn: dừng, báo người dùng rằng có thể do kiến trúc/spec, đề xuất hướng đổi qua `webapp-director`.

## 5. Báo cáo bàn giao (mỗi mốc)

Luôn tách 2 phần, ghi số lượng:

- **Đã kiểm (có bằng chứng)**: từng mục với kết quả thật (lệnh + kết quả, ảnh chụp, số test pass).
- **Bạn cần kiểm**: những gì môi trường này không làm được (điện thoại thật, mạng chậm, đăng nhập tài khoản thật, email thật, máy in...), mỗi mục 1 dòng hướng dẫn thử.

Kèm: file đã tạo/sửa, lệnh chạy (`npm install`, `npm run dev`), nhắc không mở bằng `file://` nếu dự án dùng module/fetch.

## 6. Deploy

Chọn theo APP_SPEC. Mọi bước cần tài khoản: ghi rõ người dùng bấm gì, ở đâu. Không tự deploy production hay đổi DNS khi người dùng chưa đồng ý.

**GitHub Pages (Vite)**
1. Người dùng vào repo → Settings → Pages → Source: chọn **GitHub Actions** *trước* khi đẩy workflow (nếu không sẽ lỗi 404 ở bước configure-pages; lỡ rồi thì đổi Source rồi Re-run jobs).
2. `vite.config` đặt `base: process.env.VITE_BASE_PATH ?? '/'`; workflow build với `VITE_BASE_PATH=/<tên-repo>/`. Preview local phải dùng cùng base, nếu không sẽ trắng trang.
3. Workflow: checkout → setup-node (phiên bản LTS hiện hành, kiểm bằng nguồn chính thức) → `if [ -f package-lock.json ]; then npm ci; else npm install; fi` → build → upload-pages-artifact → deploy-pages; dùng major version mới nhất của các action (kiểm trên trang release của action). Quyền tối thiểu: `pages: write`, `id-token: write`, `contents: read`.
4. SPA có router: dùng hash router hoặc copy `index.html` thành `404.html`.

**Vercel / Cloudflare Pages**: kết nối repo hoặc dùng CLI; biến môi trường đặt trong dashboard, tách preview/production. Có connector Vercel/Cloudflare thì dùng để xem log build và lỗi runtime.

**Sau deploy (smoke test bắt buộc)**: chạy lại `scripts/smoke.mjs <link-live>`; kiểm ảnh tải đủ (đường dẫn base), favicon, OG. PWA: nhắc người dùng tải lại 1 lần nếu thấy bản cũ.

**Web công khai**: `title`/`description` từng trang, OpenGraph 1200×630, `robots.txt`, `sitemap.xml`, `lang="vi"`; mục tiêu LCP < 2.5s, INP < 200ms, CLS < 0.1 (đo bằng Lighthouse nếu chạy được).

**Rollback**: ghi 1-2 dòng cách quay về bản trước (Vercel: Promote deployment cũ; Pages: revert commit và chạy lại workflow).

## 7. Đóng gói và README

- README ngắn: dùng để làm gì, chạy local thế nào, build/deploy thế nào, cấu trúc thư mục, số liệu **đếm từ mã nguồn** (số màn, số câu hỏi, số file ảnh), không ước lượng.
- Zip (khi người dùng cần nộp/chia sẻ): loại `node_modules`, `.env`, `dist` trừ khi được yêu cầu; trước khi nén, đối chiếu file trong `public/assets` với Asset Manifest, thiếu thì dừng và báo.

## Lưu ý tránh lỗi

- Không báo "xong" khi build chưa xanh hoặc chưa xem ảnh chụp.
- Không thêm tính năng ngoài APP_SPEC; ghi vào "để sau".
- Không âm thầm thay ảnh/thiết kế đã duyệt bằng thứ đơn giản hơn; nếu không làm được, nói rõ.
- Không hardcode secret; không đưa key server ra bundle client.
- Không tick "đạt" cho mục chưa thực sự kiểm.
