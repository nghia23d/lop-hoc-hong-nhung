// Xuất tờ rơi A5 hai mặt (cần uv): PW=<đường dẫn playwright-core> CHROME=<đường dẫn Chrome> node tools/to-roi/tao-pdf.cjs
// to-roi-A5-xen-3mm.pdf gửi tiệm in (chừa xén 3 mm mỗi cạnh, có khai đường xén) · to-roi-A5.pdf cắt đúng khổ để xem hoặc tự in
const path = require('path'); const { chromium } = require(process.env.PW || 'playwright-core');
const F = (t) => path.join(__dirname, t);
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }); const p = await b.newPage();
  await p.goto('file://' + F('to-roi.html'), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: F('to-roi-A5-xen-3mm.pdf'), printBackground: true, preferCSSPageSize: true });
  await b.close();
  require('child_process').execFileSync('uv', ['run', '-q', '--with', 'pypdf', 'python', '-c', `
import sys; from pypdf import PdfReader, PdfWriter; from pypdf.generic import RectangleObject as R
xen, dung = sys.argv[1:]; m = 3 / 25.4 * 72
w = PdfWriter(clone_from=PdfReader(xen))
for g in w.pages:
    W, H = float(g.mediabox.width), float(g.mediabox.height); g.bleedbox = R((0, 0, W, H)); g.trimbox = R((m, m, W - m, H - m))
w.write(xen)
for g in w.pages: g.mediabox = g.cropbox = g.bleedbox = g.trimbox
w.write(dung)`, F('to-roi-A5-xen-3mm.pdf'), F('to-roi-A5.pdf')]);
})();
