// Tạo ảnh bìa 1200×630 cho mọi bài trong src/content/blog (có hình cô Nhung), lưu vào public/assets/blog/<slug>.jpg
// và điền `image:` vào bài nếu chưa có. Chạy: PW=<đường dẫn playwright-core> CHROME=<đường dẫn Chrome> node tools/bia-blog/tao-bia.cjs [slug...]
const fs = require('fs'), path = require('path');
const { chromium } = require(process.env.PW || 'playwright-core');
const ROOT = path.join(__dirname, '../..'), BLOG = path.join(ROOT, 'src/content/blog'), OUT = path.join(ROOT, 'public/assets/blog');
const F = (p) => 'file://' + path.join(ROOT, p);
const BG = { blue: ['#BFE2FF', '#EAF5FF', '#2563EB'], green: ['#C9F0DB', '#EEFBF3', '#0E7C50'], red: ['#FFD9D2', '#FFF3F0', '#E1272C'], yellow: ['#FFE48F', '#FFF8DF', '#8A5A00'] };
// mỗi chủ đề một màu
const MAU = { 'Toán': 'blue', 'KHTN': 'green', 'Thi vào 10': 'red', 'THPT': 'red', 'Ba mẹ hỏi': 'yellow' };
const POSE = ['co-chi', 'co-sach', 'co-like', 'co-nghi'];
const esc = (s) => s.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const html = (d, i) => { const [a, b, c] = BG[MAU[d.subject] || d.color] || BG.blue, pose = d.subject === 'Ba mẹ hỏi' ? 'co-nghi' : POSE[i % 4];
  return `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${F('node_modules/@fontsource/baloo-2/800.css')}"><link rel="stylesheet" href="${F('node_modules/@fontsource/be-vietnam-pro/700.css')}"><style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:'Be Vietnam Pro',sans-serif;color:#17203D;background:linear-gradient(180deg,${a},${b})}
.t{position:absolute;left:64px;top:56px;width:640px;z-index:2}
.s{display:inline-block;background:#FFC21F;border-radius:99px;padding:8px 22px;font-size:24px;font-weight:700}
.big{font-family:'Baloo 2';font-size:${d.big.length > 3 ? 120 : 168}px;line-height:1;color:${c};margin:18px 0 6px;white-space:nowrap}
h1{font-family:'Baloo 2';font-size:${d.title.length > 60 ? 44 : 52}px;line-height:1.12;text-wrap:balance}
.br{position:absolute;left:64px;bottom:44px;display:flex;align-items:center;gap:14px;font-size:22px;font-weight:700}
.br img{width:46px;height:46px;border-radius:11px}
.o{position:absolute;right:40px;bottom:-190px;width:520px;height:520px;border-radius:50%;background:#fff;opacity:.75}
.c{position:absolute;right:70px;bottom:-40px;height:600px}
</style><div class="t"><span class="s">${esc(d.subject)}</span><div class="big">${esc(d.big)}</div><h1>${esc(d.title)}</h1></div>
<div class="br"><img src="${F('public/assets/logo.svg')}">Lớp học luyện thi Hồng Nhung</div><i class="o"></i><img class="c" src="${F('public/assets/v2/' + pose + '.webp')}">`; };
(async () => { const only = process.argv.slice(2), b = await chromium.launch({ executablePath: process.env.CHROME }), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const files = fs.readdirSync(BLOG).filter((f) => f.endsWith('.md')).sort();
  for (const [i, f] of files.entries()) { const slug = f.slice(0, -3); if (only.length && !only.includes(slug)) continue;
    let md = fs.readFileSync(path.join(BLOG, f), 'utf8'); const g = (k) => (md.match(new RegExp('^' + k + ':\\s*(.+)$', 'm')) || [])[1] || '';
    const fm = md.split('---')[1], cv = (fm.match(/^cover:[\s\S]*/m) || [''])[0], d = { title: g('title').replace(/^["']|["']$/g, ''), subject: g('subject'), big: ((m) => (m[1] ?? m[2] ?? '').trim())(cv.match(/\bbig:\s*(?:"([^"]*)"|([^\n]*))/) || []), color: (cv.match(/\bcolor:\s*["']?(\w+)/) || [])[1] };
    const tmp = path.join(OUT, '.bia.html'); fs.writeFileSync(tmp, html(d, i)); await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(OUT, slug + '.jpg'), type: 'jpeg', quality: 84 }); fs.unlinkSync(tmp);
    if (!/^image:/m.test(md)) fs.writeFileSync(path.join(BLOG, f), md.replace(/^cover:/m, `image: /assets/blog/${slug}.jpg\ncover:`));
    console.log(slug); }
  await b.close(); })();
