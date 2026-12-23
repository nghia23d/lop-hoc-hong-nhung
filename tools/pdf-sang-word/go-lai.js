export const meta = {
  name: 'go-lai-tai-lieu',
  description: 'Gõ lại tài liệu Toán từ ảnh trang thành chữ và công thức để dựng file Word',
  phases: [{ title: 'Gõ lại', detail: 'chín trợ lý, mỗi người khoảng 17 trang liền nhau, tự đối chiếu với chữ trong PDF' }],
}
// args: { cc: '<thư mục tools/pdf-sang-word>', lam: '<thư mục làm việc>', tu: 6, den: 159, mau: [7, 101] } (mau: vài trang gõ sẵn làm mẫu, có thể bỏ)
const { cc, lam, tu, den, mau = [] } = args
const so = n => String(n).padStart(3, '0')
const KQ = { type: 'object', required: ['xong', 'conLech', 'nghi'], properties: {
  xong: { type: 'array', items: { type: 'integer' }, description: 'các trang đã gõ xong' },
  conLech: { type: 'array', items: { type: 'object', required: ['trang', 'lyDo'], properties: { trang: { type: 'integer' }, lyDo: { type: 'string' } } }, description: 'trang kiem.py còn báo lệch vì lý do KHÁC lỗi chính tả đã sửa' },
  nghi: { type: 'array', items: { type: 'object', required: ['trang', 'cho', 'viSao'], properties: { trang: { type: 'integer' }, cho: { type: 'string' }, viSao: { type: 'string' } } }, description: 'chỗ nghi đề gốc sai hoặc thiếu dữ kiện' } } }
const moi = Math.max(8, Math.ceil((den - tu + 1) / 9)), NHOM = []
for (let a = tu; a <= den; a += moi) NHOM.push([a, Math.min(den, a + moi - 1)])
const r = await parallel(NHOM.map(([a, b]) => () => agent(`Bạn gõ lại các trang ${a} tới ${b} của một tập tài liệu Toán (từ ảnh trang) thành chữ và công thức LaTeX theo quy tắc có sẵn, để máy dựng thành file Word cho một cô giáo dạy Toán.

1. Đọc kỹ ${cc}/QUY-TAC-GO.md trước (ký hiệu, cách viết công thức, cách cắt hình, cách kiểm tra). Thư mục làm việc: ${lam}.${mau.length ? ` Trang mẫu đã gõ xong, xem khi cần, đừng sửa: ${mau.map(n => `${lam}/md/p${so(n)}.md`).join(', ')}.` : ''}
2. Làm lần lượt từng trang: mở ảnh ${lam}/trang/pNNN.png (NNN là số trang ba chữ số), gõ vào ${lam}/md/pNNN.md. Gõ đủ mọi dòng trên trang, kể cả dòng dở dang ở đầu và cuối trang (dòng đầu trang là phần nối của câu trước thì bắt đầu bằng ~).
3. Cứ khoảng 4 trang thì chạy LAM=${lam} uv run -q ${cc}/kiem.py <các trang vừa gõ> rồi sửa ngay chỗ thiếu, thừa. Số mũ, tử mẫu, dấu trừ, dấu so sánh, dấu căn máy không kiểm được nên nhìn ảnh soát lại từng công thức.
4. Hình nào bị cụt nhãn hoặc dính chữ đề thì cắt lại bằng cat.py và mở ảnh cắt ra xem lại.
5. Xong hết thì chạy kiem.py cho cả đoạn ${a} tới ${b} một lần nữa.

Chỉ ghi file trong ${lam}/md và ${lam}/hinh (qua cat.py). Độ chính xác quan trọng hơn tốc độ: đây là đề Toán cho học sinh, sai một con số là hỏng cả bài. Trả về danh sách trang đã xong, trang còn lệch và vì sao, chỗ nghi đề gốc sai hoặc thiếu dữ kiện.`, { label: `trang ${a}-${b}`, phase: 'Gõ lại', schema: KQ, model: 'sonnet', effort: 'medium' })))
return r.map((x, i) => ({ trang: NHOM[i], kq: x }))
