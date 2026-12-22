import { TESTS } from '../data/thi-thu.js';
import { viz3d } from './viz-html.js';
const SMOOTH = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; // tôn trọng giảm chuyển động

const N = 10; // số câu mỗi lượt, bốc ngẫu nhiên từ kho của đề
const root = document.getElementById('thi-thu');
if (root) {
  const $ = (s) => root.querySelector(s);
  const $$ = (s) => Array.from(root.querySelectorAll(s));
  const app = $('#ttApp');
  const base = import.meta.env.BASE_URL.replace(/\/$/, ''); // link tạo bằng JS phải tự gắn tiền tố khi web nằm trong thư mục con
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  let subj = 'toan', grade = 9, T, Q, i, picks, t0, timer, who = '', unmount = () => {}, busy = false;
  const say = (t) => { const s = $('#ttSay'); if (s) s.textContent = t; }; // thông báo ngắn cho trình đọc màn hình

  const press = (sel, b) => $$(sel).forEach((x) => x.setAttribute('aria-pressed', x === b));
  $$('[data-subj]').forEach((b) => b.addEventListener('click', () => { subj = b.dataset.subj; press('[data-subj]', b); }));
  $$('[data-grade]').forEach((b) => b.addEventListener('click', () => { grade = +b.dataset.grade; press('[data-grade]', b); }));

  const keyOf = () => (subj === 'toan' ? `toan-${grade}` : grade <= 9 ? `khtn-${grade}` : `khoa-hoc-${grade}`);
  const name = () => `${T.subject} lớp ${T.grade}`;
  const shuffle = (a) => { a = a.slice(); for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  const elapsed = () => Math.round((Date.now() - t0) / 1000);

  const show = () => {
    const q = Q[i], v = q.viz ? viz3d(q.viz, q.vizLabel) : '';
    app.innerHTML = `<div class="tt-card tt-enter">
      <div class="tt-top"><span class="tt-chip">${esc(name())}</span><span class="tt-clock">⏱ <b id="ttClock">${mmss(elapsed())}</b></span></div>
      <div class="tt-dots" role="progressbar" aria-valuemin="1" aria-valuemax="${Q.length}" aria-valuenow="${i + 1}" aria-label="Tiến độ bài làm">${Q.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'now' : ''}"></i>`).join('')}</div>
      <div class="tt-nav"><p class="tt-count" tabindex="-1">Câu ${i + 1}<span>/${Q.length}</span></p>${i ? '<button type="button" class="tt-back">← Câu trước</button>' : ''}</div>
      <div class="tt-body${v ? ' has-viz' : ''}"><div><p class="tt-q">${esc(q.q)}</p>
      <div class="tt-opts">${q.o.map((o, k) => `<button type="button" data-k="${k}"${picks[i] === k ? ' class="picked" aria-pressed="true"' : ''}><span>${'ABCD'[k]}</span>${esc(o)}</button>`).join('')}</div>
      <p class="tt-keys">Mẹo: bấm phím A, B, C, D (hoặc 1–4) để chọn nhanh.</p>
      ${q.h ? `<button type="button" class="tt-hint-btn" aria-expanded="false">💡 Gợi ý</button><p class="tt-hint" hidden>${esc(q.h)}</p>` : ''}</div>${v}</div></div>`;
    unmount(); unmount = () => {};
    if (v) import('./viz3d.js').then((m) => { if (Q && Q[i] === q) unmount = m.mountViz(app); }); // chỉ tải Three.js khi có hình 3D
    app.querySelector('.tt-count').focus({ preventScroll: true });
    say(`Câu ${i + 1} trên ${Q.length}`); busy = false;
  };

  // Ghi lượt thi vào Google Sheet (tab "Thi thử") để cô biết có bao nhiêu người làm. Chưa cài Sheet thì bỏ qua.
  const track = (right, score, secs) => {
    if (!root.dataset.endpoint) return;
    const d = new URLSearchParams({ type: 'thi-thu', name: who, test: name(), right, total: Q.length, score, secs, page: location.pathname });
    fetch(root.dataset.endpoint, { method: 'POST', mode: 'no-cors', body: d }).catch(() => {});
  };

  const result = () => {
    clearInterval(timer); unmount(); document.body.classList.remove('in-test');
    const secs = elapsed(), right = picks.filter((p, k) => p === Q[k].a).length;
    const score = Math.round((right / Q.length) * 100) / 10;
    track(right, score, secs);
    const [badge, msg] = score >= 8 ? ['Giỏi', 'Nền tảng rất chắc! Học với cô, em sẽ chinh phục được câu vận dụng cao.']
      : score >= 5 ? ['Khá', 'Khá ổn, nhưng còn vài phần chưa chắc. Lộ trình riêng sẽ giúp em theo kịp nhanh.']
      : ['Cần củng cố', 'Đừng lo, đây đúng là lúc nên học lại từ gốc. Cô giúp em học lại từng phần.'];
    const reg = `${base}/lien-he/?thi=${encodeURIComponent(name())}&diem=${score}${who ? '&ten=' + encodeURIComponent(who) : ''}#dang-ky`;
    app.innerHTML = `<div class="tt-res tt-enter">
      <div class="tt-card tt-sum">
        <div class="tt-ring" style="--p:${score * 10}"><b>${String(score).replace('.', ',')}</b><small>/10</small></div>
        <div class="tt-sum-r"><span class="tt-badge">${badge}</span><h2>${who ? esc(who) + ', ' : ''}${esc(name())}</h2><p class="sub">${msg}</p>
          <ul class="tt-stats"><li><b>${right}</b>câu đúng</li><li><b>${Q.length - right}</b>câu sai</li><li><b>${mmss(secs)}</b>thời gian</li></ul></div>
      </div>
      <div class="tt-offer"><span class="gift">🎁</span><div><small>Ưu đãi dành cho em</small><b>${esc(root.dataset.offer)}</b><span>Mã ưu đãi: <code>${esc(root.dataset.code)}</code></span></div>
        <a class="btn btn-yellow btn-lg" href="${reg}">Đăng ký nhận ưu đãi →</a></div>
      <div class="tt-review-head"><h2>Xem lại bài làm</h2><button class="btn btn-ghost" type="button" id="ttAgain">↻ Thi môn/lớp khác</button></div>
      <ol class="tt-review">${Q.map((q, k) => `<li class="${picks[k] === q.a ? 'ok' : 'no'}"><b>Câu ${k + 1}. ${esc(q.q)}</b>
        <p>${picks[k] === q.a ? '✓ Đúng' : `✗ Em chọn ${'ABCD'[picks[k]]}, đáp án đúng là ${'ABCD'[q.a]}`}: ${esc(q.o[q.a])}.</p>
        ${q.s ? `<details><summary>Xem lời giải từng bước</summary><ol class="tt-steps">${q.s.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></details>` : `<p>${esc(q.e)}</p>`}</li>`).join('')}</ol></div>`;
    app.querySelector('#ttAgain').addEventListener('click', () => { app.innerHTML = ''; $('#ttPick').hidden = false; $('#ttStart').focus(); });
    say(`Hoàn thành. Em được ${score} trên 10 điểm.`);
    const h2 = app.querySelector('.tt-sum h2'); h2.setAttribute('tabindex', '-1'); h2.focus({ preventScroll: true });
    root.scrollIntoView({ behavior: SMOOTH, block: 'start' });
  };

  $('#ttStart').addEventListener('click', () => {
    T = TESTS[keyOf()]; if (!T) return;
    who = $('#ttName').value.trim();
    Q = shuffle(T.questions).slice(0, N); i = 0; picks = []; t0 = Date.now();
    clearInterval(timer); timer = setInterval(() => { const c = document.getElementById('ttClock'); if (c) c.textContent = mmss(elapsed()); }, 1000);
    $('#ttPick').hidden = true; document.body.classList.add('in-test'); show(); root.scrollIntoView({ behavior: SMOOTH, block: 'start' });
  });
  app.addEventListener('click', (e) => {
    const h = e.target.closest('.tt-hint-btn');
    if (h) { const p = h.nextElementSibling; p.hidden = !p.hidden; h.setAttribute('aria-expanded', !p.hidden); return; }
    if (e.target.closest('.tt-back')) { if (i > 0) { i--; show(); } return; }
    const b = e.target.closest('.tt-opts button'); if (b) choose(+b.dataset.k);
  });
  const choose = (k) => {
    if (busy) return; busy = true;
    picks[i] = k; $$('.tt-opts button').forEach((x) => { const on = +x.dataset.k === k; x.classList.toggle('picked', on); x.setAttribute('aria-pressed', on); });
    setTimeout(() => { if (++i < Q.length) show(); else result(); }, 280); // khựng nhẹ để thấy mình đã chọn
  };
  // Phím tắt A–D / 1–4 khi đang làm bài
  addEventListener('keydown', (e) => {
    if (!$('.tt-opts') || e.ctrlKey || e.metaKey || e.altKey || /input|textarea/i.test(e.target.tagName)) return;
    const key = e.key.toLowerCase(), k = 'abcd'.indexOf(key) > -1 ? 'abcd'.indexOf(key) : '1234'.indexOf(key);
    if (k > -1 && key.length === 1) { e.preventDefault(); choose(k); }
  });
}
