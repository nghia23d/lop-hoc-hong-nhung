import { $, $$ } from './dom.js';

/** "Tìm dòng sai": bấm trước dòng sai thì đi tiếp, sau dòng sai thì lùi lại, đúng dòng thì khoanh đỏ, viết lại và nói chỗ mất gốc. */
export function initBatLoi() {
  const root = $('#batLoi');
  if (!root) return;
  const noi = $('#blNoi'), chi = $('#blChi'), ke = $('#blKe'), dk = $('#blDk');
  const bai = $$('.bl-bai', root), giai = $$('template', root), chon = $$('[data-bai]', root);
  const dau = noi.innerHTML, dap0 = bai[0].dataset.dap;
  let k = 0;
  const xong = (on) => { chi.hidden = on; ke.hidden = dk.hidden = !on; };
  const mo = (n) => {
    k = n;
    bai.forEach((b, i) => {
      b.hidden = i !== k; b.classList.remove('xong'); $$('.bl-sua', b).forEach((x) => { x.hidden = true; });
      $$('ol button', b).forEach((x) => x.classList.remove('roi'));
    });
    chon.forEach((b, i) => b.setAttribute('aria-pressed', i === k));
    noi.innerHTML = dau.replace(dap0, bai[k].dataset.dap.replace('<', '&lt;')); xong(false);
  };
  const trung = () => {
    bai[k].classList.add('xong'); $$('.bl-sua', bai[k]).forEach((x) => { x.hidden = false; });
    noi.replaceChildren(giai[k].content.cloneNode(true)); xong(true);
  };
  chon.forEach((b, i) => b.addEventListener('click', () => mo(i)));
  chi.addEventListener('click', () => { trung(); $('b', noi).textContent = 'Sai ở dòng được khoanh.'; ke.focus(); });
  ke.addEventListener('click', () => { mo((k + 1) % bai.length); $('ol button', bai[k]).focus(); });
  bai.forEach((b) => $$('ol button', b).forEach((d, i) => d.addEventListener('click', () => {
    if (b.classList.contains('xong')) return;
    if (i === +b.dataset.sai) return trung();
    d.classList.add('roi');
    noi.innerHTML = i < +b.dataset.sai ? '<p>Dòng này còn đúng. Em xem tiếp dòng dưới.</p>' : '<p>Dòng này sai vì dòng ở trên đã sai rồi. Em lùi lên xem.</p>';
  })));
}
