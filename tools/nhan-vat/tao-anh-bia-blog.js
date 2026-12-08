const React = require('react'); const { renderToStaticMarkup } = require('react-dom/server'); const Peep = require('react-peeps').default; const fs = require('fs');
const poses = {
  '5-loi-mat-diem-oan-mon-toan': ['Explaining', 'Smile'],
  'cau-truc-de-toan-vao-10-tphcm': ['PointingUp', 'Smile'],
  'lop-nhom-hay-kem-1-1': ['Coffee', 'Cute'],
  'hoc-khtn-khong-hoc-vet': ['Paper', 'Smile'],
  'on-thi-vao-10-tu-lop-8': ['Explaining', 'Cute'],
  '100-ngay-on-thi-tot-nghiep-thpt-toan': ['Device', 'Smile'],
};
for (const [slug, [body, face]] of Object.entries(poses)) {
  const svg = renderToStaticMarkup(React.createElement(Peep, { style: { width: 850, height: 1200 }, accessory: 'GlassRound', face, hair: 'Long', body, strokeColor: '#17203D', backgroundColor: '#fff' }));
  fs.writeFileSync(`cover-${slug}.svg`, svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"'));
}
console.log('ok');
