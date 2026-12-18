// Xuất ảnh thương hiệu từ brand/template.html. Chạy: node brand/render.cjs
const { chromium } = require('playwright');
const path = require('path');
const T = 'file://' + path.join(__dirname, 'template.html');
const OUT = __dirname;
const jobs = [
  { file: 'fb-cover-1640x624.png', w: 1640, h: 624, q: 'type=cover' },
  { file: '../assets/og.jpg',      w: 1200, h: 630, q: 'type=og', jpeg: true },
  { file: 'post-square-code-combat.png', w: 1080, h: 1080, q: 'type=square&img=code-combat-shortquest&tag=Game&title=Code Combat&sub=Game luyện Python lớp 10 · đấu 1v1' },
  { file: 'post-portrait-wordquest.png', w: 1080, h: 1350, q: 'type=portrait&img=WORDQUESTKIDS&tag=Game&title=WordQuest Kids&sub=Đánh vần tiếng Anh tiểu học · 12 ải' },
  { file: 'post-launch-1080x1350.png', w: 1080, h: 1350, q: 'type=launch' },
  { file: 'post-launch-1080x1080.png', w: 1080, h: 1080, q: 'type=launch-sq' },
];
(async () => {
  const b = await chromium.launch();
  for (const j of jobs) {
    const p = await b.newPage({ viewport: { width: j.w, height: j.h } });
    await p.goto(`${T}?${encodeURI(j.q)}`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, j.file), type: j.jpeg ? 'jpeg' : 'png', quality: j.jpeg ? 86 : undefined });
    console.log('xuất', j.file); await p.close();
  }
  await b.close();
})();
