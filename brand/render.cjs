// Xuất toàn bộ ảnh thương hiệu. Chạy: node brand/render.cjs            (tất cả)
//                              hoặc: node brand/render.cjs story      (chỉ file có tên chứa "story")
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const url = (f, q = '') => pathToFileURL(path.join(__dirname, f)).href + (q && '?' + encodeURI(q));
const DEMOS = [
  ['code-combat-shortquest', 'Game', 'Code Combat', 'Game luyện Python lớp 10 · đấu 1v1'],
  ['nha-may-du-lieu-game', 'Game', 'Nhà Máy Dữ Liệu', 'Python lớp 10 · bản đồ 2.5D'],
  ['WORDQUESTKIDS', 'Game', 'WordQuest Kids', 'Đánh vần tiếng Anh tiểu học · 12 ải'],
  ['BAITUONGTACHOA11_BAI12', 'Tương tác', 'Phân Tử 3D', 'Hóa học 11 · Bài 12'],
  ['BienNienSuViet', 'Tương tác', 'Biên Niên Sử Việt', 'Lịch sử · dòng thời gian'],
  ['Ramdom-strudent_tool', 'Tương tác', 'Gọi Tên Học Sinh', 'Công cụ lớp học · 8 chủ đề'],
];
const jobs = [
  { file: 'fb-cover-1640x624.png', w: 1640, h: 624, q: 'type=cover' },
  { file: '../assets/og.jpg', w: 1200, h: 630, q: 'type=og', jpeg: true },
  { file: 'post-square-code-combat.png', w: 1080, h: 1080, q: 'type=square&img=code-combat-shortquest&tag=Game&title=Code Combat&sub=Game luyện Python lớp 10 · đấu 1v1' },
  { file: 'post-portrait-wordquest.png', w: 1080, h: 1350, q: 'type=portrait&img=WORDQUESTKIDS&tag=Game&title=WordQuest Kids&sub=Đánh vần tiếng Anh tiểu học · 12 ải' },
  { file: 'post-launch-1080x1350.png', w: 1080, h: 1350, q: 'type=launch' },
  { file: 'post-launch-1080x1080.png', w: 1080, h: 1080, q: 'type=launch-sq' },
  ...DEMOS.flatMap(([img, tag, title, sub]) => [
    { file: `social/post-${img}.png`, w: 1080, h: 1350, q: `type=portrait&img=${img}&tag=${tag}&title=${title}&sub=${sub}` },
    { file: `social/story-${img}.png`, w: 1080, h: 1920, q: `type=story&img=${img}&title=${title}&sub=${sub}` },
  ]),
  ...['giao-an', 'game', 'video'].map(s => ({ file: `social/dich-vu-${s}.png`, w: 1080, h: 1350, q: `type=dichvu&svc=${s}` })),
  { file: 'an-pham/video-mo-dau.png', w: 1920, h: 1080, q: 'type=video-mo' },
  { file: 'an-pham/video-ket-thuc.png', w: 1920, h: 1080, q: 'type=video-ket' },
  { file: 'an-pham/danh-thiep-truoc.png', w: 1063, h: 638, q: 'type=card-truoc' },
  { file: 'an-pham/danh-thiep-sau.png', w: 1063, h: 638, q: 'type=card-sau' },
  { file: 'an-pham/bia-giao-an-a4.png', w: 1240, h: 1754, q: 'type=bia-giao-an' },
  // logo PNG nền trong suốt, lấy từ các file SVG
  ...fs.readdirSync(path.join(__dirname, 'logo')).filter(f => f.endsWith('.svg') && f !== 'hoa-tiet.svg').map(f => ({ file: 'logo/' + f.replace('.svg', '.png'), svg: 'logo/' + f })),
  { file: 'EduAI-Studio-bo-nhan-dien.pdf', pdf: 'guidelines.html' },
];
(async () => {
  const only = process.argv[2] || '';
  const list = jobs.filter(j => j.file.includes(only));
  const b = await chromium.launch();
  const run = async j => {
    const out = path.join(__dirname, j.file);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const p = await b.newPage({ viewport: { width: j.w || 1600, height: j.h || 900 } });
    if (j.svg) {
      const src = fs.readFileSync(path.join(__dirname, j.svg), 'utf8');
      const [, w, h] = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
      const W = w / h > 2 ? 2000 : 1000, H = Math.round(W * h / w);
      await p.setViewportSize({ width: W, height: H });
      await p.setContent(`<style>*{margin:0}svg{display:block;width:${W}px;height:${H}px}</style>${src}`);
      await p.screenshot({ path: out, omitBackground: true });
    } else {
      await p.goto(j.pdf ? url(j.pdf) : url('template.html', j.q), { waitUntil: 'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      if (j.pdf) await p.pdf({ path: out, width: '1600px', height: '900px', printBackground: true });
      else await p.screenshot({ path: out, type: j.jpeg ? 'jpeg' : 'png', quality: j.jpeg ? 86 : undefined });
    }
    console.log('xuất', j.file);
    await p.close();
  };
  const queue = [...list];
  await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
  await b.close();
})();
