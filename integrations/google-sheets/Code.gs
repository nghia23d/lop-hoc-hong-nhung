/**
 * Nhận đăng ký từ website → ghi vào Google Sheet → gửi email báo cho cô.
 * Lượt thi thử (trang /thi-thu/) được ghi vào tab "Thi thử" để biết có bao nhiêu người làm bài.
 * Cách cài: xem integrations/google-sheets/HUONG-DAN.md
 */
const NOTIFY_EMAIL = ''; // email nhận thông báo, để trống nếu không cần
const HEADERS = ['Thời gian', 'Học sinh', 'Ba mẹ', 'SĐT', 'Lớp', 'Môn', 'Hình thức', 'Ghi chú', 'Trang'];

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return ok_(); // bẫy spam: ô ẩn này người thật không điền
  if (p.type === 'thi-thu') { // lượt thi thử trên web → tab "Thi thử" (đếm số người làm bài)
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const t = ss.getSheetByName('Thi thử') || ss.insertSheet('Thi thử');
    if (t.getLastRow() === 0) t.appendRow(['Thời gian', 'Tên', 'Đề', 'Số câu đúng', 'Tổng câu', 'Điểm', 'Thời gian làm (giây)']);
    t.appendRow([new Date(), String(p.name || '').slice(0, 40), String(p.test || '').slice(0, 60), Number(p.right) || 0, Number(p.total) || 0, Number(p.score) || 0, Number(p.secs) || 0]);
    return ok_();
  }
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

/**
 * Báo cáo cho trang /admin/: chỉ trả số liệu tổng hợp (không tên, không SĐT).
 * Gọi: <URL ứng dụng web>?report=1
 */
function doGet(e) {
  if (!e || !e.parameter || !e.parameter.report) return ok_();
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const now = Date.now(), DAY = 86400000;
  const rows = (sh) => (sh && sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues() : []);
  const count = (list, i) => list.reduce((m, r) => { const k = String(r[i] || '—'); m[k] = (m[k] || 0) + 1; return m; }, {});
  const within = (list, days) => list.filter((r) => now - new Date(r[0]).getTime() <= days * DAY).length;

  const reg = rows(ss.getSheets()[0]); // Thời gian, Học sinh, Ba mẹ, SĐT, Lớp, Môn, Hình thức, Ghi chú, Trang
  const test = rows(ss.getSheetByName('Thi thử')); // Thời gian, Tên, Đề, Số câu đúng, Tổng câu, Điểm, Thời gian làm
  const byTest = {};
  test.forEach((r) => { const k = String(r[2]); (byTest[k] = byTest[k] || { n: 0, sum: 0 }); byTest[k].n++; byTest[k].sum += Number(r[5]) || 0; });
  const avg = test.length ? test.reduce((a, r) => a + (Number(r[5]) || 0), 0) / test.length : 0;
  return ContentService.createTextOutput(JSON.stringify({
    updated: new Date().toISOString(),
    reg: { total: reg.length, d7: within(reg, 7), d30: within(reg, 30), grade: count(reg, 4), subject: count(reg, 5), format: count(reg, 6) },
    test: { total: test.length, d7: within(test, 7), avg: Math.round(avg * 10) / 10,
      byTest: Object.keys(byTest).map((k) => ({ test: k, n: byTest[k].n, avg: Math.round((byTest[k].sum / byTest[k].n) * 10) / 10 })).sort((a, b) => b.n - a.n) },
  })).setMimeType(ContentService.MimeType.JSON);
}

function ok_() {
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
