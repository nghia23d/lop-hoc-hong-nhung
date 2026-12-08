import { $, $$ } from './dom.js';

let io, observe = () => {};

/** Hiện dần các phần tử .reveal khi cuộn tới. Gọi lại revealIn(root) sau khi chèn nội dung mới. */
export function initReveal() {
  /* reveal on scroll */
  io = 'IntersectionObserver' in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  observe = function (root) { $$('.reveal:not(.in)', root).forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io ? io.observe(el) : el.classList.add('in'); }); };
  observe();
  observe();
}
export const revealIn = (root) => observe(root);
