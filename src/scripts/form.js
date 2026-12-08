import { $, $$ } from './dom.js';
import { SITE } from '../config.mjs';

const PHONE = SITE.phone;

export function initForm() {
  /* subject buttons preselect the form */
  $$('[data-format]').forEach(function (a) {
  a.addEventListener('click', function () { var r = $('input[name=format][value="' + a.dataset.format + '"]'); if (r) r.checked = true; });
});
$$('[data-subject]').forEach(function (a) {
    a.addEventListener('click', function () { var r = $('input[name=subject][value="' + a.dataset.subject + '"]'); if (r) r.checked = true; });
  });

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
        err.textContent = bad.indexOf('phone') > -1 && bad.length === 1 ? 'Số điện thoại chưa đúng, vui lòng kiểm tra lại (10 số).' : 'Vui lòng điền họ tên học sinh, số điện thoại và lớp.';
        f[bad[0]].focus(); return;
      }
      err.textContent = '';
      var parent = f.parent ? f.parent.value.trim() : '';
      var msg = 'Chào cô Nhung, gia đình muốn đăng ký kiểm tra đầu vào miễn phí:\n- Học sinh: ' + f.name.value.trim() + (parent ? '\n- Ba mẹ: ' + parent : '') + '\n- SĐT: ' + phone + '\n- ' + f.grade.value + ' · Môn: ' + f.subject.value + '\n- Hình thức: ' + f.format.value + (f.note.value.trim() ? '\n- Ghi chú: ' + f.note.value.trim() : '');
      var via = e.submitter && e.submitter.value === 'sms' ? 'sms' : 'zalo';
      if (via === 'sms') { location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(msg); okMsg.textContent = 'Đang mở ứng dụng tin nhắn, chỉ cần bấm Gửi là xong!'; return; }
      var open = function () { window.open('https://zalo.me/' + PHONE, '_blank', 'noopener'); };
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(function () { okMsg.textContent = '✓ Đã sao chép thông tin. Trong Zalo, dán vào khung chat (Ctrl/⌘ + V hoặc nhấn giữ → Dán) rồi bấm Gửi cho cô nhé!'; open(); }, function () { okMsg.textContent = 'Zalo đang mở, gửi cô nội dung: ' + msg; open(); });
      else { okMsg.textContent = 'Zalo đang mở, gửi cô nội dung: ' + msg; open(); }
    });
  }
}
