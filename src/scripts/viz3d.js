/* Mô hình 3D bằng CSS (không thư viện) cho câu hỏi hình học, hóa học. viz: cube | box | pyramid | cylinder | cone | sphere | atom | h2o | co2 */
const faces = (cls, list) => list.map((t) => `<i class="${cls}" style="transform:${t}"></i>`).join('');

const SHAPES = {
  cube: () => faces('f', ['translateZ(60px)', 'rotateY(180deg) translateZ(60px)', 'rotateY(90deg) translateZ(60px)', 'rotateY(-90deg) translateZ(60px)', 'rotateX(90deg) translateZ(60px)', 'rotateX(-90deg) translateZ(60px)']),
  box: () =>
    faces('f fw', ['translateZ(40px)', 'rotateY(180deg) translateZ(40px)']) +
    faces('f fd', ['rotateY(90deg) translateZ(80px)', 'rotateY(-90deg) translateZ(80px)']) +
    faces('f fh', ['rotateX(90deg) translateZ(40px)', 'rotateX(-90deg) translateZ(40px)']),
  pyramid: () =>
    `<i class="f base" style="transform:rotateX(90deg) translateZ(-55px)"></i>` +
    [0, 90, 180, 270].map((a) => `<i class="tri" style="transform:rotateY(${a}deg) translateZ(60px) rotateX(27deg)"></i>`).join(''),
  cylinder: () => {
    let s = '';
    for (let i = 0; i < 24; i++) s += `<i class="strip" style="transform:rotateY(${i * 15}deg) translateZ(55px)"></i>`;
    return s + '<i class="cap" style="transform:rotateX(90deg) translateZ(65px)"></i><i class="cap" style="transform:rotateX(90deg) translateZ(-65px)"></i>';
  },
  cone: () => {
    let s = '';
    for (let i = 0; i < 24; i++) s += `<i class="slice" style="transform:rotateY(${i * 15}deg) translateZ(28px) rotateX(-23deg)"></i>`;
    return s + '<i class="cap" style="transform:translateY(60px) rotateX(90deg)"></i>';
  },
  sphere: () => {
    let s = '';
    for (let i = 0; i < 9; i++) s += `<i class="ring" style="transform:rotateY(${i * 20}deg)"></i>`;
    return s + '<i class="ring eq" style="transform:rotateX(90deg)"></i>';
  },
  atom: () =>
    '<i class="ball nucleus"></i>' +
    [0, 60, -60].map((a, k) => `<i class="orbit" style="transform:rotateZ(${a}deg) rotateX(72deg)"><b class="e" style="animation-delay:${-k * 0.8}s"></b></i>`).join(''),
  h2o: () =>
    '<i class="ball o"></i><i class="bond" style="transform:translate(-50%,-50%) rotateZ(52deg) translateX(30px)"></i><i class="bond" style="transform:translate(-50%,-50%) rotateZ(128deg) translateX(30px)"></i>' +
    '<i class="ball h" style="transform:translate(-50%,-50%) translate(38px,48px)"></i><i class="ball h" style="transform:translate(-50%,-50%) translate(-38px,48px)"></i>',
  co2: () =>
    '<i class="ball c"></i><i class="bond dbl" style="transform:translate(-50%,-50%) translateX(-34px)"></i><i class="bond dbl" style="transform:translate(-50%,-50%) translateX(34px)"></i>' +
    '<i class="ball o" style="transform:translate(-50%,-50%) translateX(-68px)"></i><i class="ball o" style="transform:translate(-50%,-50%) translateX(68px)"></i>',
};

const LABEL = { cube: 'Hình lập phương', box: 'Hình hộp chữ nhật', pyramid: 'Hình chóp tứ giác đều', cylinder: 'Hình trụ', cone: 'Hình nón', sphere: 'Hình cầu', atom: 'Mô hình nguyên tử', h2o: 'Phân tử H₂O', co2: 'Phân tử CO₂' };

export function viz3d(type, label) {
  if (!SHAPES[type]) return '';
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  return `<figure class="viz" aria-label="${LABEL[type]}${label ? ': ' + esc(label) : ''}"><div class="stage"><div class="spin v-${type}">${SHAPES[type]()}</div></div>` +
    `<figcaption>${LABEL[type]}${label ? ` · <b>${esc(label)}</b>` : ''}</figcaption></figure>`;
}
