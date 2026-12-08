import { $ } from './dom.js';

/** Bóng đổ khi cuộn + menu mobile (mở/đóng, Esc, bấm ra ngoài, trả focus về nút menu). */
export function initNav() {
  var nav = $('.nav'), burger = $('.burger'), menu = $('#menu');
  addEventListener('scroll', function () { nav && nav.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  if (!burger) return;
  var isOpen = function () { return menu.classList.contains('open'); };
  var setMenu = function (open, returnFocus) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    if (open) { var first = menu.querySelector('a'); first && first.focus(); }
    else if (returnFocus) burger.focus();
  };
  burger.addEventListener('click', function () { setMenu(!isOpen()); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) setMenu(false, true); });
  document.addEventListener('click', function (e) { if (isOpen() && !e.target.closest('.nav')) setMenu(false); });
}
