/* Khung HTML cho mô hình 3D (nhẹ). Three.js chỉ được tải khi thật sự có mô hình (viz3d.js). */
export const LABEL = { cube: 'Hình lập phương', box: 'Hình hộp chữ nhật', pyramid: 'Hình chóp tứ giác đều', cylinder: 'Hình trụ', cone: 'Hình nón', sphere: 'Hình cầu', atom: 'Mô hình nguyên tử', h2o: 'Phân tử H₂O', co2: 'Phân tử CO₂' };
const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** HTML khung; gọi mountViz() sau khi đã gắn vào trang. */
export function viz3d(type, label) {
  if (!LABEL[type]) return '';
  const name = LABEL[type] + (label ? ': ' + label : '');
  return `<figure class="viz"><div class="stage" data-viz="${type}" data-dim="${esc(label)}" role="img" aria-label="${esc(name)}"></div>` +
    `<figcaption>${LABEL[type]}${label ? ` · <b>${esc(label)}</b>` : ''}</figcaption></figure>`;
}

