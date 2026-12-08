// Tạo ảnh nhân vật (cô Nhung đứng giảng, anh Nghĩa) từ bộ Open Peeps, cùng nét với poster.
// Cách chạy (ngoài dự án, trong 1 thư mục tạm):
//   npm i react@17 react-dom@17 react-peeps && node tao-nhan-vat.js
// → ra co-nhung-dung.svg, nghia.svg. Mở bằng trình duyệt, chụp/xuất PNG → WebP vào public/assets/.
// Đổi dáng: body (VD BlazerPantsBW, CrossedArmsBW, PointingFingerBW), mặt: face (Smile, SmileBig…), tóc: hair.
// Danh sách: node_modules/react-peeps/lib/peeps/{pose/standing,pose/bust,face,hair,accessories}
const React = require('react'); const { renderToStaticMarkup } = require('react-dom/server'); const Peep = require('react-peeps').default; const fs = require('fs');
const NAVY = '#17203D';
const inner = (p) => renderToStaticMarkup(React.createElement(Peep, Object.assign({ style: {}, strokeColor: NAVY, backgroundColor: '#fff' }, p))).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const bg = (w, h) => `<defs><pattern id="d" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="7" fill="#FFE7A6"/></pattern></defs><rect width="${w}" height="${h}" fill="#FEC329"/><rect width="${w}" height="${h}" fill="url(#d)"/>`;
// Cô Nhung: đứng giảng, tay chỉ lên bảng, đeo tai nghe có mic
const co = inner({ accessory: 'GlassRound', face: 'Smile', hair: 'Long', body: 'BlazerPantsBW' });
const headset = `<path d="M372 380C372 250 420 150 500 118" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M372 380C372 250 420 150 500 118" fill="none" stroke="${NAVY}" stroke-width="5" stroke-linecap="round" stroke-dasharray="0"/><ellipse cx="368" cy="412" rx="26" ry="34" fill="#fff" stroke="${NAVY}" stroke-width="9"/><path d="M372 446C400 510 470 530 548 516" fill="none" stroke="${NAVY}" stroke-width="10" stroke-linecap="round"/><ellipse cx="560" cy="514" rx="20" ry="15" fill="${NAVY}"/>`;
fs.writeFileSync('co-nhung-dung.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200" width="900" height="1200">${bg(900, 1200)}
<rect x="455" y="70" width="400" height="300" rx="12" fill="#255C47" stroke="#784824" stroke-width="14"/>
<g font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="800" fill="#fff" text-anchor="middle"><text x="655" y="170" font-size="44">a² + b² = c²</text></g>
<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M500 250h110M500 285h70"/></g>
<ellipse cx="320" cy="1168" rx="250" ry="20" fill="${NAVY}" opacity=".16"/>
<svg x="-60" y="120" width="720" height="1080" viewBox="-450 -50 1800 2700">${co}${headset}</svg></svg>`);
// Anh Nghĩa: cùng bộ Open Peeps
const ng = inner({ accessory: 'None', face: 'Smile', hair: 'ShortVolumed', body: 'Hoodie' });
fs.writeFileSync('nghia.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900" width="900" height="900">${bg(900, 900)}
<g transform="translate(690 150)"><path d="M-130-62h260a30 30 0 0 1 30 30v64a30 30 0 0 1-30 30h-170l-46 40 8-40h-52a30 30 0 0 1-30-30v-64a30 30 0 0 1 30-30z" fill="#fff" stroke="${NAVY}" stroke-width="8" stroke-linejoin="round"/><text y="18" text-anchor="middle" font-family="Be Vietnam Pro,Arial,sans-serif" font-weight="900" font-size="50" fill="#E1272C">AI ✦ Data</text></g>
<svg x="60" y="70" width="700" height="830" viewBox="0 0 850 1010">${ng}</svg></svg>`);
