import { TESTS } from '../data/thi-thu.js';
import { viz3d } from './viz3d.js';

const root = document.getElementById('thi-thu');
if (root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => Array.from(root.querySelectorAll(s));
  const app = $('#ttApp');
  const base = import.meta.env.BASE_URL.replace(/\/$/, ''); // link tạo bằng JS phải tự gắn tiền tố khi web nằm trong thư mục con
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  let subj = 'toan', grade = 9, T, i, picks;

  const press = (sel, b) => $$(sel).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-subj]').forEach((b) => b.addEventListener('click', () => { subj = b.dataset.subj; press('[data-subj]', b); }));
  $$('[data-grade]').forEach((b) => b.addEventListener('click', () => { grade = +b.dataset.grade; press('[data-grade]', b); }));

  const keyOf = () => (subj === 'toan' ? `toan-${grade}` : grade <= 9 ? `khtn-${grade}` : `khoa-hoc-${grade}`);
  const name = () => `${T.subject} lớp ${T.grade}`;

  const show = () => {
    const q = T.questions[i], v = q.viz ? viz3d(q.viz, q.vizLabel) : '';
    app.innerHTML = `<div class="tt-card">
      <div class="tt-top"><span class="t">${esc(name())}</span><span>Câu ${i + 1}/${T.questions.length}</span></div>
      <div class="q-bar"><i style="width:${((i + 1) / T.questions.length) * 100}%"></i></div>
      <div class="tt-body${v ? ' has-viz' : ''}"><div><p class="tt-q">${esc(q.q)}</p>
      <div class="q-opts">${q.o.map((o, k) => `<button type="button" data-k="${k}">${'ABCD'[k]}. ${esc(o)}</button>`).join('')}</div>
      ${q.h ? `<button type="button" class="tt-hint-btn" aria-expanded="false">💡 Gợi ý</button><p class="tt-hint" hidden>${esc(q.h)}</p>` : ''}</div>${v}</div></div>`;
    app.querySelector('.q-opts button').focus();
  };

  const result = () => {
    const right = picks.filter((p, k) => p === T.questions[k].a).length;
    const score = Math.round((right / T.questions.length) * 100) / 10;
    const msg = score >= 8 ? 'Nền tảng rất chắc! Học với cô, em sẽ chinh phục được câu vận dụng cao.'
      : score >= 5 ? 'Khá ổn, nhưng còn vài chỗ hổng. Lộ trình riêng sẽ giúp em lấp nhanh.'
      : 'Đừng lo, đây đúng là lúc nên học lại từ gốc. Cô giúp em lấp từng lỗ hổng.';
    const reg = `${base}/lien-he/?thi=${encodeURIComponent(name())}&diem=${score}#dang-ky`;
    app.innerHTML = `<div class="tt-res">
      <div class="tt-card"><div class="tt-score"><div class="big">${String(score).replace('.', ',')}<small>/10</small></div>
      <div><b>${esc(name())}: đúng ${right}/${T.questions.length} câu</b><p class="sub" style="margin-top:6px">${msg}</p></div></div>
      <div class="tt-offer"><span>🎁 Ưu đãi dành cho em</span><b>${esc(root.dataset.offer)}</b><span>Mã ưu đãi: <code>${esc(root.dataset.code)}</code></span></div>
      <div class="cta-row"><a class="btn btn-red btn-lg" href="${reg}">Đăng ký nhận ưu đãi →</a><button class="btn btn-ghost btn-lg" type="button" id="ttAgain">Thi môn/lớp khác</button></div></div>
      <h2 class="mt-l" style="font-size:28px">Xem lại bài làm</h2>
      <ol class="tt-review">${T.questions.map((q, k) => `<li class="${picks[k] === q.a ? 'ok' : 'no'}"><b>Câu ${k + 1}. ${esc(q.q)}</b>
        <p>${picks[k] === q.a ? '✓ Đúng' : `✗ Em chọn ${'ABCD'[picks[k]]}, đáp án đúng là ${'ABCD'[q.a]}`}: ${esc(q.o[q.a])}.</p>
        ${q.s ? `<details><summary>Xem lời giải từng bước</summary><ol class="tt-steps">${q.s.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>` : `<p>${esc(q.e)}</p>`}</li>`).join('')}</ol></div>`;
    app.querySelector('#ttAgain').addEventListener('click', () => { app.innerHTML = ''; $('#ttPick').hidden = false; $('#ttStart').focus(); });
    app.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  $('#ttStart').addEventListener('click', () => {
    T = TESTS[keyOf()]; if (!T) return;
    i = 0; picks = []; $('#ttPick').hidden = true; show();
  });
  app.addEventListener('click', (e) => {
    const h = e.target.closest('.tt-hint-btn');
    if (h) { const p = h.nextElementSibling; p.hidden = !p.hidden; h.setAttribute('aria-expanded', !p.hidden); return; }
    const b = e.target.closest('.q-opts button'); if (!b) return;
    picks[i] = +b.dataset.k;
    if (++i < T.questions.length) show(); else result();
  });
}
