/* Interactions for all pages. Each block runs only if its elements exist. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var PHONE = '0903064731';

  /* nav: shadow on scroll + mobile menu */
  var nav = $('.nav'), burger = $('.burger'), menu = $('#menu');
  addEventListener('scroll', function () { nav && nav.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  if (burger) {
    var setMenu = function (open) { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu'); };
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  /* reveal on scroll */
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  var observe = function (root) { $$('.reveal:not(.in)', root).forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io ? io.observe(el) : el.classList.add('in'); }); };
  observe();

  /* subject buttons preselect the form */
  $$('[data-subject]').forEach(function (a) {
    a.addEventListener('click', function () { var r = $('input[name=subject][value="' + a.dataset.subject + '"]'); if (r) r.checked = true; });
  });

  /* quiz */
  var Q = [
    { s: 'Toán 9', q: 'Phương trình x² − 5x + 6 = 0 có hai nghiệm x₁, x₂. Tổng x₁ + x₂ bằng bao nhiêu?', o: ['5', '−5', '6', '−6'], a: 0, e: 'Theo hệ thức Vi-ét: x₁ + x₂ = −b/a = 5. Không cần giải phương trình vẫn tính được!' },
    { s: 'KHTN · Vật lý', q: 'Đứng gần bếp lửa, em thấy nóng dù không chạm vào lửa. Nhiệt truyền tới em chủ yếu bằng cách nào?', o: ['Dẫn nhiệt', 'Đối lưu', 'Bức xạ nhiệt', 'Ma sát'], a: 2, e: 'Bức xạ nhiệt truyền được cả trong chân không, giống cách Mặt Trời sưởi ấm Trái Đất.' },
    { s: 'KHTN · Hóa học', q: 'Nhỏ vài giọt phenolphtalein vào dung dịch NaOH, dung dịch chuyển sang màu gì?', o: ['Hồng', 'Xanh lam', 'Không màu', 'Vàng'], a: 0, e: 'NaOH là bazơ. Phenolphtalein không màu trong môi trường axit, trung tính và chuyển hồng trong môi trường bazơ.' },
    { s: 'KHTN · Sinh học', q: 'Bào quan nào được gọi là “nhà máy năng lượng” của tế bào?', o: ['Nhân tế bào', 'Ti thể', 'Lục lạp', 'Ribôxôm'], a: 1, e: 'Ti thể thực hiện hô hấp tế bào, tạo năng lượng (ATP) cho mọi hoạt động sống.' }
  ];
  var quiz = $('#quiz');
  if (quiz) {
    var i = 0, score = 0, tpl = quiz.innerHTML;
    var show = function () {
      var c = Q[i];
      $('#qSub').textContent = c.s; $('#qStep').textContent = 'Câu ' + (i + 1) + '/' + Q.length;
      $('#qBar').style.width = ((i + 1) / Q.length * 100) + '%';
      $('#qText').textContent = c.q; $('#qExp').hidden = true; $('#qNext').hidden = true;
      $('#qOpts').innerHTML = c.o.map(function (o, k) { return '<button type="button" data-k="' + k + '">' + 'ABCD'[k] + '. ' + o + '</button>'; }).join('');
    };
    quiz.addEventListener('click', function (e) {
      var b = e.target.closest('#qOpts button');
      if (b && !b.disabled) {
        var c = Q[i], k = +b.dataset.k, ok = k === c.a; if (ok) score++;
        $$('#qOpts button').forEach(function (x, j) { x.disabled = true; if (j === c.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        var exp = $('#qExp'); exp.innerHTML = '<b>' + (ok ? '🎉 Chính xác!' : '😅 Chưa đúng rồi, đáp án là ' + 'ABCD'[c.a] + '.') + '</b>' + c.e; exp.hidden = false;
        var nx = $('#qNext'); nx.textContent = i < Q.length - 1 ? 'Câu tiếp theo →' : 'Xem kết quả →'; nx.hidden = false; nx.focus();
      } else if (e.target.closest('#qNext')) {
        if (++i < Q.length) return show();
        var msg = score === 4 ? 'Xuất sắc! Nền tảng của em rất chắc. Lên lớp cô, mình chinh phục câu vận dụng cao nhé!' : score >= 2 ? 'Khá lắm! Vài chỗ còn lấn cấn, học hiểu bản chất là sẽ hết sai ngay.' : 'Không sao cả! Đây đúng là lý do nên học lại từ gốc. Cô giúp em lấp từng lỗ hổng.';
        quiz.innerHTML = '<div class="q-done"><p class="muted">Kết quả của em</p><div class="score">' + score + '/4</div><p>' + msg + '</p><a class="btn btn-red btn-lg" href="#dang-ky">Đăng ký kiểm tra đầu vào miễn phí →</a><br><button type="button" class="btn btn-ghost btn-sm" id="qAgain">Làm lại từ đầu</button></div>';
        $('#qAgain').focus();
      } else if (e.target.closest('#qAgain')) {
        quiz.innerHTML = tpl; i = 0; score = 0; show(); $('#qOpts button').focus();
      }
    });
    show();
  }

  /* registration form → prefilled Zalo / SMS message (no backend) */
  var form = $('#form');
  if (form) {
    var err = $('#formErr'), okMsg = $('#formOk');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = [];
      var phone = f.phone.value.replace(/[\s.\-()]/g, '');
      [['name', f.name.value.trim().length >= 2], ['phone', /^(0|\+?84)\d{9}$/.test(phone)], ['grade', !!f.grade.value]].forEach(function (c) {
        f[c[0]].setAttribute('aria-invalid', !c[1]); if (!c[1]) bad.push(c[0]);
      });
      if (bad.length) {
        err.textContent = bad.indexOf('phone') > -1 && bad.length === 1 ? 'Số điện thoại chưa đúng, vui lòng kiểm tra lại (10 số).' : 'Vui lòng điền đủ họ tên, số điện thoại và lớp của em.';
        f[bad[0]].focus(); return;
      }
      err.textContent = '';
      var msg = 'Chào cô Nhung, em muốn đăng ký kiểm tra đầu vào.\n- Họ tên: ' + f.name.value.trim() + '\n- SĐT: ' + phone + '\n- ' + f.grade.value + ' · Môn: ' + f.subject.value + (f.note.value.trim() ? '\n- Ghi chú: ' + f.note.value.trim() : '');
      var via = e.submitter && e.submitter.value === 'sms' ? 'sms' : 'zalo';
      if (via === 'sms') { location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(msg); okMsg.textContent = 'Đang mở ứng dụng tin nhắn, em chỉ cần bấm Gửi nhé!'; return; }
      var open = function () { window.open('https://zalo.me/' + PHONE, '_blank', 'noopener'); };
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(function () { okMsg.textContent = '✓ Đã sao chép thông tin. Trong Zalo, em dán (Ctrl/⌘ + V hoặc nhấn giữ → Dán) rồi bấm Gửi cho cô nhé!'; open(); }, function () { okMsg.textContent = 'Zalo đang mở, em gửi cô nội dung: ' + msg; open(); });
      else { okMsg.textContent = 'Zalo đang mở, em gửi cô nội dung: ' + msg; open(); }
    });
  }

  /* tabs (khoa-hoc) */
  $$('[data-tabs]').forEach(function (box) {
    var btns = $$('[role=tab]', box);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = !on; });
      });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
        var n = btns[(btns.indexOf(b) + d + btns.length) % btns.length]; n.click(); n.focus();
      });
    });
  });

  /* ===== media: photos & videos from assets/data/media.js ===== */
  var M = window.MEDIA || { items: [], scores: [], reviews: [] };
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var yt = function (u) { var m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(u || ''); return m && m[1]; };
  var drive = function (u) { var m = /^drive:(.+)$/.exec(u || '') || /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/.exec(u || ''); return m && m[1]; };
  var imgUrl = function (u) { var d = drive(u); return d ? 'https://drive.google.com/thumbnail?id=' + d + '&sz=w1600' : u; };
  var thumbOf = function (it) { if (it.thumb) return imgUrl(it.thumb); var y = yt(it.src); if (y) return 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg'; var d = drive(it.src); return d ? 'https://drive.google.com/thumbnail?id=' + d + '&sz=w1000' : (it.type === 'video' ? '' : it.src); };
  var LABEL = { 'chuyen-gia': 'Ảnh chuyên gia', 'co-giao': 'Ảnh cô Hồng Nhung', 'lop-hoc': 'Ảnh lớp học', 'diem-thi': 'Ảnh bảng điểm', 'video': 'Video bài giảng' };
  var ICON = { img: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m4 18 5-5 4 4 3-3 4 4"/></svg>', video: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></svg>' };
  var isVideo = function (it) { return it.type === 'video' || it.cat === 'video' || !!yt(it.src) || /\.(mp4|webm|mov)$/i.test(it.src || ''); };
  var empty = function (cat, ar) { return '<div class="frame empty" style="--ar:' + (ar || '4/3') + '"><div>' + (cat === 'video' ? ICON.video : ICON.img) + '<span>' + (LABEL[cat] || 'Ảnh') + '</span><small>Sắp cập nhật</small></div></div>'; };
  var frame = function (it, ar) {
    var v = isVideo(it), t = thumbOf(it), n = M.items.indexOf(it);
    return '<figure class="frame" style="--ar:' + (ar || '4/3') + '">' + (t ? '<img src="' + esc(t) + '" alt="' + esc(it.caption || LABEL[it.cat]) + '" loading="lazy">' : '<video src="' + esc(it.src) + '#t=0.5" muted preload="metadata"></video>') +
      (v ? '<span class="play" aria-hidden="true"></span>' : '') + (it.caption ? '<figcaption>' + esc(it.caption) + '</figcaption>' : '') +
      '<button class="open" type="button" data-n="' + n + '" aria-label="' + (v ? 'Xem video: ' : 'Phóng to ảnh: ') + esc(it.caption || LABEL[it.cat]) + '"></button></figure>';
  };
  /* <div data-media="co-giao" data-slots="3" data-ar="4/5"> → that many frames (real or placeholder) */
  $$('[data-media]').forEach(function (box) {
    var cat = box.dataset.media, n = +box.dataset.slots || 3, ar = box.dataset.ar;
    var list = M.items.filter(function (x) { return x.cat === cat; });
    var html = list.slice(0, Math.max(n, list.length && box.dataset.all ? list.length : n)).map(function (x) { return frame(x, ar); });
    if (!list.length && box.dataset.fallback) html[0] = '<figure class="frame" style="--ar:' + (ar || '4/3') + '"><img src="' + box.dataset.fallback + '" alt="' + esc(box.dataset.alt || '') + '"></figure>';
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
        else for (var k = 0; k < (cur === 'all' ? 2 : 6); k++) html.push(empty(c, c === 'video' ? '16/9' : '4/3'));
      });
      gal.innerHTML = html.join('');
    };
    $$('.tabs button').forEach(function (b) {
      var c = b.dataset.cat, cnt = c === 'all' ? M.items.length : M.items.filter(function (x) { return x.cat === c; }).length;
      b.insertAdjacentHTML('beforeend', '<span>' + cnt + '</span>');
      b.addEventListener('click', function () { cur = c; $$('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); });
    });
    draw();
  }
  /* exam scores + reviews (thanh-tich, home) */
  var scoreBox = $('#scores');
  if (scoreBox) {
    var s = M.scores.length ? M.scores : [{}, {}, {}, {}, {}, {}].slice(0, +scoreBox.dataset.slots || 6);
    scoreBox.innerHTML = s.map(function (x) {
      return '<article class="score-card">' + (x.img ? '<figure class="frame"><img src="' + esc(imgUrl(x.img)) + '" alt="Bảng điểm của ' + esc(x.name) + '" loading="lazy"></figure>' : empty('diem-thi')) +
        '<div class="meta"><div><b>' + esc(x.name || 'Học sinh của lớp') + '</b><small>' + esc(x.exam || 'Kết quả sẽ cập nhật') + '</small></div><span class="pt">' + esc(x.score || '—') + '</span></div></article>';
    }).join('');
  }
  var revBox = $('#reviews');
  if (revBox) {
    var r = M.reviews.length ? M.reviews : [0, 0, 0];
    revBox.innerHTML = r.map(function (x) {
      if (!x) return '<article class="tcard empty"><blockquote>“Cảm nhận của ba mẹ và học sinh sẽ được cập nhật tại đây.”</blockquote><div class="who"><span class="avatar">♡</span><div><b>Phụ huynh lớp cô Nhung</b>Sắp cập nhật</div></div></article>';
      return '<article class="tcard"><blockquote>“' + esc(x.text) + '”</blockquote><div class="who"><span class="avatar">' + (x.img ? '<img src="' + esc(imgUrl(x.img)) + '" alt="">' : esc((x.name || '?').trim().split(' ').pop()[0])) + '</span><div><b>' + esc(x.name) + '</b>' + esc(x.role) + '</div></div></article>';
    }).join('');
  }
  /* notes shown only while there is no real data yet */
  if (M.scores.length || M.reviews.length) $$('[data-empty-note]').forEach(function (n) { n.hidden = true; });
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
        if (y) body = '<iframe src="https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen title="' + esc(it.caption || 'Video') + '"></iframe>';
        else if (d && isVideo(it)) body = '<iframe src="https://drive.google.com/file/d/' + d + '/preview" allow="autoplay; fullscreen" allowfullscreen title="' + esc(it.caption || 'Video') + '"></iframe>';
        else if (isVideo(it)) body = '<video src="' + esc(it.src) + '" controls autoplay playsinline></video>';
        else body = '<img src="' + esc(imgUrl(it.src)) + '" alt="' + esc(it.caption || '') + '">';
        lbIn.innerHTML = body + (it.caption ? '<p>' + esc(it.caption) + '</p>' : '');
        lb.classList.add('on'); $('.x', lb).focus();
      } else if (e.target === lb || e.target.closest('.lightbox .x')) close();
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('on')) close(); });
  }
  observe();
})();
