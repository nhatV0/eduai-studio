// Smoke test: node scripts/smoke.cjs <url> [outDir]
// Kiểm: 0 lỗi console, 0 request lỗi, không tràn ngang (360/390/768/1280), luồng đặt hàng end-to-end.
const { chromium } = require('playwright');
const url = process.argv[2] || 'http://localhost:4173/';
const out = process.argv[3] || '.';
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  for (const [name, vp] of [['360', { width: 360, height: 780 }], ['mobile', { width: 390, height: 844 }], ['tablet', { width: 768, height: 1024 }], ['desktop', { width: 1280, height: 800 }]]) {
    const page = await browser.newPage({ viewport: vp });
    const skip = s => /favicon|fonts\.(googleapis|gstatic)/.test(s);
    page.on('console', m => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(`[${name}] ${m.text()}`));
    page.on('pageerror', e => errors.push(`[${name}] ${e.message}`));
    page.on('requestfailed', r => !skip(r.url()) && errors.push(`[${name}] FAILED ${r.url()}`));
    page.on('response', r => r.status() >= 400 && !skip(r.url()) && errors.push(`[${name}] ${r.status()} ${r.url()}`));
    await page.goto(url, { waitUntil: 'networkidle' });
    // cuộn hết trang để kích hoạt reveal + lazy images
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
    await page.waitForLoadState('networkidle');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) errors.push(`[${name}] tràn ngang`);
    const noLabel = await page.evaluate(() => [...document.querySelectorAll('a.icon-btn,button.icon-btn')].filter(b => !b.getAttribute('aria-label')).length);
    if (noLabel) errors.push(`[${name}] ${noLabel} nút icon thiếu aria-label`);
    const flat = await page.locator('.card').evaluateAll(c => c.filter(x => x.offsetHeight < 120).length);
    if (flat) errors.push(`[${name}] ${flat} thẻ demo bị xẹp`);
    const broken = await page.evaluate(() => [...document.querySelectorAll('img')].filter(i => i.complete && !i.naturalWidth).map(i => i.src));
    broken.forEach(s => errors.push(`[${name}] ảnh lỗi ${s}`));
    if (name === 'mobile' || name === 'desktop') await page.screenshot({ path: `${out}/smoke-${name}.png`, fullPage: true });

    if (name === 'desktop') {
      // cửa sổ sách tự đổi demo, nút dừng hoạt động
      const first = await page.locator('#winTitle').textContent();
      await page.waitForFunction(t => document.querySelector('#winTitle').textContent !== t, first, { timeout: 9000 }).catch(() => errors.push('[hero] không đổi demo'));
      await page.getByRole('button', { name: 'Dừng chuyển động' }).click();
      if (!(await page.getByRole('button', { name: 'Chạy chuyển động' }).count())) errors.push('[hero] nút dừng không đổi trạng thái');
      // bấm ô dịch vụ thì form chọn đúng loại
      await page.locator('a[data-pick="game"]').click();
      if (!(await page.getByRole('radio', { name: 'Game AI' }).isChecked())) errors.push('[dịch vụ] không chọn sẵn Game AI');
      // hỏi đáp mở được
      await page.getByText('Giá bao nhiêu?').click();
      if (!(await page.getByText('mình báo giá qua Zalo').isVisible())) errors.push('[hỏi đáp] không mở');
      // lọc demo
      await page.getByRole('button', { name: 'Game' }).click();
      const shown = await page.locator('.card:not([hidden])').count();
      if (shown !== 3) errors.push(`[filter] Game hiện ${shown} thẻ, cần 3`);
      await page.getByRole('button', { name: 'Tất cả' }).click();
      const total = await page.locator('.card:not([hidden])').count();
      if (total !== 7) errors.push(`[filter] Tất cả hiện ${total} thẻ, cần 7`);
      // Tin học THPT đứng đầu lưới, là thẻ lớn
      if (!(await page.locator('.card').first().getAttribute('href')).includes('tin-hoc-thpt')) errors.push('[demo] Tin học THPT không đứng đầu');
      // nút Công cụ dẫn tới mục Công cụ, có Gọi Tên Học Sinh và không còn trong lưới demo
      await page.getByRole('banner').getByRole('link', { name: 'Công cụ' }).click();
      await page.waitForFunction(() => Math.abs(document.querySelector('#cong-cu').getBoundingClientRect().top) < 120, null, { timeout: 4000 }).catch(() => errors.push('[công cụ] nút không cuộn tới mục'));
      if (!(await page.locator('#tools a[href$="/Ramdom-strudent_tool/"]').count())) errors.push('[công cụ] thiếu Gọi Tên Học Sinh');
      if (!(await page.locator('#tools a[href*="cau-hoi-tuong-tac"][href$="/gv"]').count())) errors.push('[công cụ] thiếu Câu Hỏi Tương Tác');
      if (!(await page.locator('#tools a[href="https://cham-phieu-pied.vercel.app/"]').count())) errors.push('[công cụ] thiếu Chấm Phiếu');
      if (await page.locator('#grid a[href$="/Ramdom-strudent_tool/"]').count()) errors.push('[công cụ] còn trong lưới demo');
      // bảng giá khóa học: 3 gói, bấm Đăng ký thì form chọn đúng gói và chỉ hỏi trường cần thiết
      const gia = (await page.locator('#plans .price').allTextContents()).join('|');
      if (gia !== '299ktrọn khóa|499kmỗi tháng|499kmỗi năm') errors.push('[khóa học] sai giá: ' + gia);
      await page.getByRole('link', { name: 'Đăng ký khóa Chuyên tin' }).click();
      if (await page.getByLabel('Gói học').inputValue() !== 'Chuyên tin (499k mỗi năm)') errors.push('[khóa học] không chọn đúng gói');
      if (await page.getByLabel('Bạn cần gì?').isVisible()) errors.push('[khóa học] còn hỏi mô tả');
      await page.getByLabel('Họ tên').fill('Trần Thị C');
      await page.getByLabel('SĐT / Zalo').fill('0901 234 567');
      await page.getByLabel('Lớp *', { exact: true }).selectOption('Lớp 11');
      await page.getByRole('button', { name: 'Gửi đơn' }).click();
      await page.locator('#doneDlg[open]').waitFor({ timeout: 3000 }).catch(() => errors.push('[khóa học] không gửi được đăng ký'));
      const dk = await page.locator('#dlgText').textContent();
      if (!/Loại: Khóa học Tin học THPT/.test(dk) || !/Gói học: Chuyên tin \(499k mỗi năm\)/.test(dk) || /Môn:|Mô tả:|Bộ sách:/.test(dk)) errors.push('[khóa học] nội dung đăng ký sai: ' + dk);
      console.log('Đăng ký mẫu:\n' + dk);
      await page.getByRole('button', { name: 'Đóng' }).click();
      // form: gửi trống -> báo lỗi tại chỗ
      await page.locator('#dat-hang').scrollIntoViewIfNeeded();
      await page.getByRole('button', { name: 'Gửi đơn' }).click();
      if (await page.locator('[aria-invalid="true"]').count() < 4) errors.push('[form] thiếu báo lỗi khi bỏ trống');
      await page.getByLabel('SĐT / Zalo').fill('123');
      await page.getByLabel('Họ tên').fill('Nguyễn Văn B');
      await page.getByRole('radio', { name: 'Video AI' }).check({ force: true });
      if (!(await page.getByLabel('Thời lượng').isVisible())) errors.push('[form] không hiện trường Video');
      await page.getByLabel('Môn *', { exact: true }).selectOption('Toán');
      await page.getByLabel('Lớp *', { exact: true }).selectOption('Lớp 10');
      await page.getByLabel('Bạn cần gì?').fill('Video giới thiệu bài Mệnh đề');
      await page.getByRole('button', { name: 'Gửi đơn' }).click();
      if (await page.locator('#doneDlg[open]').count()) errors.push('[form] chấp nhận SĐT sai');
      await page.getByLabel('SĐT / Zalo').fill('0901 234 567');
      await page.getByRole('button', { name: 'Gửi đơn' }).click();
      await page.locator('#doneDlg[open]').waitFor({ timeout: 3000 }).catch(() => errors.push('[form] không mở hộp thoại'));
      const txt = await page.locator('#dlgText').textContent();
      if (!/Loại: Video AI/.test(txt) || !/Thời lượng/.test(txt) || /Bộ sách/.test(txt)) errors.push('[form] nội dung đơn sai: ' + txt);
      await page.screenshot({ path: `${out}/smoke-dialog.png` });
      await page.getByRole('button', { name: 'Đóng' }).click();
      console.log('Đơn mẫu:\n' + txt);
    }
    await page.close();
  }
  await browser.close();
  console.log(errors.length ? errors.join('\n') : 'SMOKE OK');
  process.exit(errors.length ? 1 : 0);
})();
