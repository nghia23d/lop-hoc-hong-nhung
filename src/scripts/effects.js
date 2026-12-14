import { $ } from './dom.js';
export function initEffects() {
  /* video tự chạy: mặc định có tiếng. Trình duyệt chặn tiếng khi chưa tương tác thì phát không tiếng
     và bật tiếng ở lần chạm/nhấn phím đầu tiên. Chỉ phát khi đang thấy; giảm chuyển động thì không tự chạy. */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[autoplay]').forEach(function (v) {
    var b = v.parentElement.querySelector('.vf-sound'), userOff = false;
    var show = function () { if (b) { b.setAttribute('aria-pressed', !v.muted); b.setAttribute('aria-label', v.muted ? 'Bật tiếng' : 'Tắt tiếng'); } };
    if (b) b.addEventListener('click', function () { v.muted = !v.muted; userOff = v.muted; if (!v.muted) v.play().catch(function () {}); show(); });
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; return; }
    var unlock = function (e) {
      if (b && b.contains(e.target)) return; // bấm thẳng nút tiếng thì để nút tự xử lý
      ['pointerdown', 'keydown'].forEach(function (t) { removeEventListener(t, unlock, true); });
      if (!userOff) { v.muted = false; show(); }
    };
    var start = function () {
      v.muted = userOff;
      v.play().then(show, function () {
        v.muted = true; show(); v.play().catch(function () {});
        ['pointerdown', 'keydown'].forEach(function (t) { addEventListener(t, unlock, true); });
      });
    };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : v.pause(); }, { threshold: .25 }).observe(v);
  });

  /* mobile action bar: hide while the registration form is on screen */
  var reg = $('#dang-ky');
  if (reg && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { document.body.classList.toggle('form-in-view', es[0].isIntersecting); }).observe(reg);
  /* ...and only show it once the footer comes into view */
  var foot = $('.foot');
  if (foot && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { document.body.classList.toggle('at-end', es[0].isIntersecting); }).observe(foot);

  /* hero card: gentle 3D tilt following the pointer (mouse only, respects reduced motion) */
  var hv = $('.hero-visual');
  if (hv && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    hv.addEventListener('pointermove', function (e) {
      var r = hv.getBoundingClientRect();
      hv.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg');
      hv.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg');
    });
    hv.addEventListener('pointerleave', function () { hv.style.removeProperty('--rx'); hv.style.removeProperty('--ry'); });
  }
}
