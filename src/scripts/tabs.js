import { $, $$ } from './dom.js';
export function initTabs() {
  /* tabs (khoa-hoc) */
  $$('[data-tabs]').forEach(function (box) {
    var btns = $$('[role=tab]', box);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
        if (box.hasAttribute('data-hash')) history.replaceState(null, '', '#' + b.getAttribute('aria-controls'));
      });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        var n = btns[(btns.indexOf(b) + d + btns.length) % btns.length]; n.click(); n.focus();
      });
    });
    // mở đúng tab theo #hash, cả khi bấm link #hash lúc đang ở trang
    var sync = function () { var h = location.hash.slice(1), hit = h && btns.filter(function (x) { return x.getAttribute('aria-controls') === h; })[0]; if (hit && hit.getAttribute('aria-selected') !== 'true') hit.click(); };
    sync(); addEventListener('hashchange', sync);
  });
}
