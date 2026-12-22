import { $, $$ } from './dom.js';
import MEDIA from '../data/media.json';
import DEMO from '../data/media.demo.json';

// Đường dẫn bắt đầu bằng / được gắn thêm base (khi web chạy trong thư mục con, VD GitHub Pages)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
// Giao diện 'sang' dùng bộ ảnh minh họa mới trong /assets/v2/ (cùng tên file)
const V2 = ['co-nhung', 'co-nhung-dung', 'nghia', 'lop-hoc', 'demo/co-va-lop', 'demo/hoc-vui', 'demo/tuong-lai'].map((n) => '/assets/' + n + '.webp');
const v2 = (u) => (document.documentElement.dataset.theme === 'sang' && V2.includes(u) ? u.replace('/assets/', '/assets/v2/').replace('demo/', '') : u);
const withBase = (u) => { u = v2(u); return u && u[0] === '/' && u[1] !== '/' ? BASE + u : u; };
export function initMedia() {
  /* Ảnh, video, điểm thi, cảm nhận từ src/data/media.json.
     Nhóm nào chưa có dữ liệu thật thì hiện nội dung mẫu (media.demo.json, có nhãn “Mẫu minh họa”),
     trừ khi tắt showDemo trong trang quản trị. upload = ảnh tải lên; src = link (Drive/YouTube/đường dẫn). */
  var showDemo = MEDIA.showDemo !== false;
  var real = (MEDIA.items || []).map(function (x) { return Object.assign({}, x, { src: x.upload || x.src }); });
  var items = real.slice();
  if (showDemo) DEMO.items.forEach(function (d) { if (!real.some(function (x) { return x.cat === d.cat; })) items.push(d); });
  var M = {
    items: items,
    scores: (MEDIA.scores || []).length ? MEDIA.scores : showDemo ? DEMO.scores : [],
    reviews: (MEDIA.reviews || []).length ? MEDIA.reviews : showDemo ? DEMO.reviews : []
  };
  var BADGE = '<span class="demo-badge">Mẫu minh họa</span>';
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var yt = function (u) { var m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(u || ''); return m && m[1]; };
  var drive = function (u) { var m = /^drive:(.+)$/.exec(u || '') || /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/.exec(u || ''); return m && m[1]; };
  var imgUrl = function (u) { var d = drive(u); return d ? 'https://drive.google.com/thumbnail?id=' + d + '&sz=w1600' : withBase(u); };
  var thumbOf = function (it) { if (it.thumb) return imgUrl(it.thumb); var y = yt(it.src); if (y) return 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg'; var d = drive(it.src); return d ? 'https://drive.google.com/thumbnail?id=' + d + '&sz=w1000' : (it.type === 'video' ? '' : withBase(it.src)); };
  var LABEL = { 'chuyen-gia': 'Ảnh chuyên gia', 'co-giao': 'Ảnh cô Hồng Nhung', 'lop-hoc': 'Ảnh lớp học', 'diem-thi': 'Ảnh bảng điểm', 'video': 'Video bài giảng' };
  var ICON = { img: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg>', video: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>' };
  var isVideo = function (it) { return it.type === 'video' || it.cat === 'video' || !!yt(it.src) || /\.(mp4|webm|mov)$/i.test(it.src || ''); };
  var empty = function (cat, ar) { return '<div class="frame empty" style="--ar:' + (ar || '4/3') + '"><div>' + (cat === 'video' ? ICON.video : ICON.img) + '<span>' + (LABEL[cat] || 'Ảnh') + '</span><small>Sắp cập nhật</small></div></div>'; };
  var frame = function (it, ar) {
    var v = isVideo(it), t = thumbOf(it), n = M.items.indexOf(it);
    return '<figure class="frame' + (it.demo ? ' is-demo' : '') + '" style="--ar:' + (ar || '4/3') + '">' + (t ? '<img src="' + esc(t) + '" alt="' + esc(it.caption || LABEL[it.cat]) + '" loading="lazy">' : '<video src="' + esc(withBase(it.src)) + '#t=0.5" muted preload="metadata"></video>') +
      (v ? '<span class="play" aria-hidden="true"></span>' : '') + (it.demo ? BADGE : '') + (it.caption ? '<figcaption>' + esc(it.caption) + '</figcaption>' : '') +
      '<button class="open" type="button" data-n="' + n + '" aria-label="' + (v ? 'Xem video: ' : 'Phóng to ảnh: ') + esc(it.caption || LABEL[it.cat]) + '"></button></figure>';
  };
  /* <div data-media="co-giao" data-slots="3" data-ar="4/5"> → that many frames (real or placeholder) */
  $$('[data-media]').forEach(function (box) {
    var cat = box.dataset.media, n = +box.dataset.slots || 3, ar = box.dataset.ar;
    var list = M.items.filter(function (x) { return x.cat === cat; });
    if (box.dataset.pick) list = list.slice(+box.dataset.pick).concat(list.slice(0, +box.dataset.pick)); // chọn ảnh thứ mấy làm ảnh chính
    var html = list.slice(0, Math.max(n, list.length && box.dataset.all ? list.length : n)).map(function (x) { return frame(x, ar); });
    if (!list.length && box.dataset.fallback) html[0] = '<figure class="frame is-demo" style="--ar:' + (ar || '4/3') + '"><img src="' + withBase(box.dataset.fallback) + '" alt="' + esc(box.dataset.alt || '') + '"><span class="demo-badge">Hình minh họa</span></figure>';
    while (html.length < n) html.push(empty(cat, ar));
    box.innerHTML = html.join('');
  });
  /* gallery with filter tabs (thu-vien) */
  var gal = $('#gallery');
  if (gal) {
    var cur = 'all';
    var draw = function () {
      var cats = cur === 'all' ? ['co-giao', 'lop-hoc', 'diem-thi', 'video'] : [cur];
      var html = [];
      cats.forEach(function (c) {
        var list = M.items.filter(function (x) { return x.cat === c; });
        if (list.length) list.forEach(function (x) { html.push(frame(x, c === 'video' ? '16/9' : '4/3')); });
        else for (var k = 0; k < (cur === 'all' ? 1 : 3); k++) html.push(empty(c, c === 'video' ? '16/9' : '4/3'));
      });
      gal.innerHTML = html.join('');
    };
    $$('.tabs button').forEach(function (b) {
      var c = b.dataset.cat, cnt = c === 'all' ? M.items.length : M.items.filter(function (x) { return x.cat === c; }).length;
      if (cnt) b.insertAdjacentHTML('beforeend', '<span>' + cnt + '</span>');
      b.addEventListener('click', function () { cur = c; $$('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
    });
    draw();
  }
  /* exam scores + reviews (thanh-tich, home) */
  var scoreBox = $('#scores');
  if (scoreBox) {
    var s = M.scores.length ? M.scores : [{}, {}, {}, {}, {}, {}].slice(0, +scoreBox.dataset.slots || 6);
    scoreBox.innerHTML = s.map(function (x) {
      return '<article class="score-card">' + (x.demo ? BADGE : '') + (x.img ? '<figure class="frame"><img src="' + esc(imgUrl(x.img)) + '" alt="Bảng điểm của ' + esc(x.name) + '" loading="lazy"></figure>' : empty('diem-thi')) +
        '<div class="meta"><div><b>' + esc(x.name || 'Học sinh của lớp') + '</b><small>' + esc(x.exam || 'Kết quả sẽ cập nhật') + '</small></div><span class="pt">' + esc(x.score || '—') + '</span></div></article>';
    }).join('');
  }
  var revBox = $('#reviews');
  if (revBox) {
    var r = M.reviews.length ? M.reviews : [0, 0, 0];
    revBox.innerHTML = r.map(function (x) {
      if (!x) return '<article class="tcard empty"><blockquote>“Cảm nhận của ba mẹ và học sinh sẽ được cập nhật tại đây.”</blockquote><div class="who"><span class="avatar">♡</span><div><b>Phụ huynh lớp cô Nhung</b>Sắp cập nhật</div></div></article>';
      return '<article class="tcard' + (x.demo ? ' is-demo' : '') + '">' + (x.demo ? BADGE : '') + '<blockquote>“' + esc(x.text) + '”</blockquote><div class="who"><span class="avatar">' + (x.img ? '<img src="' + esc(imgUrl(x.img)) + '" alt="">' : x.demo ? '♡' : esc((x.name || '?').trim().split(' ').pop()[0])) + '</span><div><b>' + esc(x.name) + '</b>' + esc(x.role) + '</div></div></article>';
    }).join('');
  }
  /* notes shown only while there is no real data yet */
  if ((MEDIA.scores || []).length || (MEDIA.reviews || []).length) $$('[data-empty-note]').forEach(function (n) { n.hidden = true; });
  /* lightbox */
  if ($('.frame .open')) {
    document.body.insertAdjacentHTML('beforeend', '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh/video"><button class="x" type="button" aria-label="Đóng">×</button><div class="lb-in"></div></div>');
    var lb = $('.lightbox'), lbIn = $('.lb-in'), last;
    var close = function () { lb.classList.remove('on'); lbIn.innerHTML = ''; last && last.focus(); };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.frame .open');
      if (b) {
        var it = M.items[+b.dataset.n]; if (!it) return; last = b;
        var y = yt(it.src), d = drive(it.src), body;
        if (it.demo && !/\.(mp4|webm)$/i.test(it.src || '')) body = '<img src="' + esc(thumbOf(it)) + '" alt="' + esc(it.caption || '') + '">';
        else if (y) body = '<iframe src="https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="' + esc(it.caption || 'Video') + '"></iframe>';
        else if (d && isVideo(it)) body = '<iframe src="https://drive.google.com/file/d/' + d + '/preview" allow="autoplay; fullscreen" allowfullscreen title="' + esc(it.caption || 'Video') + '"></iframe>';
        else if (isVideo(it)) body = '<video src="' + esc(withBase(it.src)) + '" controls autoplay playsinline></video>';
        else body = '<img src="' + esc(imgUrl(it.src)) + '" alt="' + esc(it.caption || '') + '">';
        lbIn.innerHTML = body + (it.caption ? '<p>' + esc(it.caption) + '</p>' : '');
        lb.classList.add('on'); $('.x', lb).focus();
      } else if (e.target === lb || e.target.closest('.lightbox .x')) close();
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('on')) close(); });
  }
}
