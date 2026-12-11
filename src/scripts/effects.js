import { $ } from './dom.js';
export function initEffects() {
  /* video lớn: trình duyệt chỉ cho tự chạy khi tắt tiếng, nên có nút bật tiếng */
  document.querySelectorAll('.vf-sound').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.parentElement.querySelector('video'); v.muted = !v.muted; if (!v.muted) v.play();
      b.setAttribute('aria-pressed', !v.muted); b.textContent = v.muted ? '🔇 Bật tiếng' : '🔊 Tắt tiếng';
    });
  });
  /* video tự chạy: chỉ phát khi đang thấy trên màn hình; tắt tự chạy nếu người dùng chọn giảm chuyển động */
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[autoplay]').forEach(function (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.controls = true; return; }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es[0].isIntersecting ? v.play().catch(function () {}) : v.pause(); }, { threshold: .25 }).observe(v);
  });

  /* mobile action bar: hide while the registration form is on screen */
  var reg = $('#dang-ky');
  if (reg && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { document.body.classList.toggle('form-in-view', es[0].isIntersecting); }).observe(reg);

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
