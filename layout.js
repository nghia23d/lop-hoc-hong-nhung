/* Shared header / footer / mobile bar for every page.
   Loaded (not deferred) right after <body> so the header paints with the page — no flash.
   Each page sets <body data-page="home|gioi-thieu|khoa-hoc|thanh-tich|thu-vien|lien-he">. */
(function () {
  var PHONE = '0903064731', PHONE_TXT = '0903.064.731', ZALO = 'https://zalo.me/' + PHONE;
  var page = document.body.dataset.page || '';
  var home = page === 'home';
  var form = home ? '#dang-ky' : 'lien-he.html#dang-ky';
  var NAV = [['home', 'index.html', 'Trang chủ'], ['gioi-thieu', 'gioi-thieu.html', 'Về cô Nhung'], ['khoa-hoc', 'khoa-hoc.html', 'Khóa học'], ['thanh-tich', 'thanh-tich.html', 'Thành tích'], ['thu-vien', 'thu-vien.html', 'Thư viện'], ['lien-he', 'lien-he.html', 'Liên hệ']];
  var links = NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : '') + '>' + n[2] + '</a>'; }).join('');
  var brand = function (cls) { return '<a class="brand ' + cls + '" href="index.html" aria-label="Lớp học luyện thi Hồng Nhung – Trang chủ"><img src="assets/logo.svg" alt="" width="44" height="44"><span><small>Lớp học luyện thi</small><b>Hồng Nhung</b></span></a>'; };

  document.body.insertAdjacentHTML('afterbegin',
    '<a class="skip" href="#main">Bỏ qua, đến nội dung chính</a>' +
    '<div class="topbar"><span class="pulse" aria-hidden="true"></span><span><strong>Khai giảng Học kỳ 2 · Khóa 2027</strong> — mỗi lớp chỉ nhận tối đa 10 học sinh.</span><a href="' + form + '">Giữ chỗ ngay →</a></div>' +
    '<header class="nav" id="top"><div class="wrap nav-in">' + brand('') +
    '<nav id="menu" aria-label="Điều hướng chính">' + links + '<a class="btn btn-red btn-sm only-mobile" href="' + form + '">Đăng ký học thử</a></nav>' +
    '<div class="nav-cta"><a class="phone" href="tel:' + PHONE + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1z"/></svg>' + PHONE_TXT + '</a><a class="btn btn-red btn-sm" href="' + form + '">Đăng ký học thử</a></div>' +
    '<button class="burger" aria-controls="menu" aria-expanded="false" aria-label="Mở menu"><span></span><span></span></button></div></header>');

  function footer() {
    var band = (home || page === 'lien-he') ? '' :
      '<section class="cta-band"><div class="wrap cta-band-in"><div><p class="tag tag-light">Kiểm tra đầu vào miễn phí</p><h2>Sẵn sàng bắt đầu cùng cô?</h2><p>Mỗi lớp chỉ 10 chỗ. Nhắn cô hôm nay để giữ chỗ cho Học kỳ 2.</p></div>' +
      '<div class="cta-band-btns"><a class="btn btn-white btn-lg" href="lien-he.html#dang-ky">Đăng ký học thử →</a><a class="btn btn-yellow btn-lg" href="' + ZALO + '" target="_blank" rel="noopener">Nhắn Zalo cô Nhung</a></div></div></section>';
    document.body.insertAdjacentHTML('beforeend', band +
      '<footer class="foot"><div class="wrap foot-in"><div>' + brand('brand-light') +
      '<p class="slogan">Đồng hành cùng em đến điểm 10.</p>' +
      '<ul class="contact"><li><span>Hotline & Zalo</span><a href="tel:' + PHONE + '">' + PHONE_TXT + '</a></li><li><span>Fanpage</span>Lê Hồng Nhung</li><li><span>Địa chỉ</span>71 Trương Quốc Dung, P. Phú Nhuận, TP.HCM</li></ul>' +
      '<nav class="foot-links" aria-label="Liên kết cuối trang">' + links.replace(/ aria-current="page"/, '') + '</nav></div>' +
      '<div class="map"><iframe title="Bản đồ đường đến lớp: 71 Trương Quốc Dung, Phú Nhuận" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=71%20Tr%C6%B0%C6%A1ng%20Qu%E1%BB%91c%20Dung%2C%20Ph%C3%BA%20Nhu%E1%BA%ADn%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh&z=16&output=embed"></iframe></div></div>' +
      '<p class="copy">© ' + new Date().getFullYear() + ' Lớp học luyện thi Hồng Nhung · Toán & Khoa học tự nhiên · Phú Nhuận, TP.HCM</p></footer>' +
      '<div class="mbar" aria-label="Liên hệ nhanh"><a href="tel:' + PHONE + '">📞 Gọi cô</a><a href="' + ZALO + '" target="_blank" rel="noopener">💬 Zalo</a><a class="go" href="' + form + '">Đăng ký</a></div>');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', footer); else footer();
})();
