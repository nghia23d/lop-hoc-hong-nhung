import { $, $$ } from './dom.js';
import { SITE } from '../config.mjs';

const PHONE = SITE.phone;

export function initForm() {
  /* subject buttons preselect the form */
  $$('[data-format]').forEach(function (a) {
    a.addEventListener('click', function () { var r = $('input[name=format][value="' + a.dataset.format + '"]'); if (r) r.checked = true; });
  });
$$('[data-subject]').forEach(function (a) {
    a.addEventListener('click', function () { var r = $('input[name=subject][value^="' + a.dataset.subject + '"]'); if (r) r.checked = true; });
  });

  /* registration form → prefilled Zalo / SMS message (no backend) */
  var form = $('#form');
  if (form) {
    var qs = new URLSearchParams(location.search); // đến từ trang thi thử: điền sẵn kết quả + mã ưu đãi
    if (qs.get('ten') && form.name) form.name.value = qs.get('ten');
    if (qs.get('thi') && form.note) form.note.value = 'Em vừa thi thử ' + qs.get('thi') + ': ' + qs.get('diem') + '/10. Em muốn nhận ưu đãi ' + SITE.offer.code + '.';
    var err = $('#formErr'), okMsg = $('#formOk');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements, bad = [];
      var phone = f.phone.value.replace(/[\s.\-()]/g, '');
      [['name', f.name.value.trim().length >= 2], ['phone', /^(0|\+?84)\d{9}$/.test(phone)], ['grade', !!f.grade.value]].forEach(function (c) {
        f[c[0]].setAttribute('aria-invalid', !c[1]); if (!c[1]) bad.push(c[0]);
      });
      if (bad.length) {
        var NAMES = { name: 'họ tên học sinh', phone: 'số điện thoại', grade: 'lớp' };
      err.textContent = bad.length === 1 && bad[0] === 'phone' && f.phone.value.trim() ? 'Số điện thoại chưa đúng. Kiểm tra lại giúp cô (đủ 10 số, bắt đầu bằng số 0).' : 'Còn thiếu: ' + bad.map(function (k) { return NAMES[k]; }).join(', ') + '.';
        f[bad[0]].focus(); return;
      }
      err.textContent = '';
      var parent = f.parent ? f.parent.value.trim() : '';
      var msg = 'Chào cô Nhung, gia đình muốn đăng ký kiểm tra đầu vào miễn phí:\n- Học sinh: ' + f.name.value.trim() + (parent ? '\n- Ba mẹ: ' + parent : '') + '\n- SĐT: ' + phone + '\n- ' + f.grade.value + ' · Môn: ' + f.subject.value + '\n- Hình thức: ' + f.format.value + (f.note.value.trim() ? '\n- Ghi chú: ' + f.note.value.trim() : '');
      var via = (e.submitter && e.submitter.value) || (form.dataset.endpoint ? 'sheet' : 'zalo');
      if (via === 'sheet') {
        var btn = e.submitter; btn.disabled = true; btn.textContent = 'Đang gửi…';
        var data = new URLSearchParams(new FormData(form)); data.set('phone', phone); data.set('page', location.pathname);
        // Apps Script không trả CORS → gửi no-cors; lỗi mạng mới tính là thất bại
        fetch(form.dataset.endpoint, { method: 'POST', mode: 'no-cors', body: data }).then(function () {
          form.reset(); okMsg.textContent = '✓ Cô đã nhận được đăng ký. Cô sẽ gọi hoặc nhắn Zalo cho gia đình để hẹn lịch kiểm tra trình độ.';
        }, function () {
          err.textContent = 'Chưa gửi được (mạng chập chờn). Bấm “Nhắn Zalo” để gửi cho cô nhé.';
        }).then(function () { btn.disabled = false; btn.textContent = 'Gửi đăng ký →'; });
        return;
      }
      if (via === 'sms') { location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(msg); okMsg.textContent = 'Đang mở ứng dụng tin nhắn, chỉ cần bấm Gửi là xong!'; return; }
      var open = function () { window.open('https://zalo.me/' + PHONE, '_blank', 'noopener'); };
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(function () { okMsg.textContent = '✓ Đã sao chép thông tin. Trong Zalo, dán vào khung chat (Ctrl/⌘ + V hoặc nhấn giữ → Dán) rồi bấm Gửi cho cô nhé!'; open(); }, function () { okMsg.textContent = 'Zalo đang mở, gửi cô nội dung: ' + msg; open(); });
      else { okMsg.textContent = 'Zalo đang mở, gửi cô nội dung: ' + msg; open(); }
    });
  }
}
