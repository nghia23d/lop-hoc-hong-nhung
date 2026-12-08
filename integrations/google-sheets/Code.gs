/**
 * Nhận đăng ký từ website → ghi vào Google Sheet → gửi email báo cho cô.
 * Cách cài: xem integrations/google-sheets/HUONG-DAN.md
 */
const NOTIFY_EMAIL = ''; // email nhận thông báo, để trống nếu không cần
const HEADERS = ['Thời gian', 'Học sinh', 'Ba mẹ', 'SĐT', 'Lớp', 'Môn', 'Hình thức', 'Ghi chú', 'Trang'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return ok_(); // bẫy spam: ô ẩn này người thật không điền
  const phone = String(p.phone || '').replace(/[^\d+]/g, '');
  if (!p.name || !/^(0|\+?84)\d{9}$/.test(phone)) return ok_(); // dữ liệu không hợp lệ thì bỏ qua

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    // Thêm dấu ' để Sheet giữ số 0 đầu SĐT; cắt độ dài để tránh dữ liệu rác
    const clean = (v) => String(v || '').slice(0, 500);
    sheet.appendRow([new Date(), clean(p.name), clean(p.parent), "'" + phone, clean(p.grade), clean(p.subject), clean(p.format), clean(p.note), clean(p.page)]);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, 'Đăng ký mới: ' + p.name + ' (' + (p.grade || '') + ')',
      'Học sinh: ' + p.name + '\nBa mẹ: ' + (p.parent || '') + '\nSĐT: ' + phone + '\n' + (p.grade || '') + ' · ' + (p.subject || '') + ' · ' + (p.format || '') + '\nGhi chú: ' + (p.note || ''));
  }
  return ok_();
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
