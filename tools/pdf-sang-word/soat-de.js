export const meta = {
  name: 'soat-de',
  description: 'Giải thử từng bài của tập đã gõ lại để tìm đề sai, thiếu dữ kiện, trắc nghiệm không có đáp án đúng',
  phases: [{ title: 'Soát đề', detail: 'chín trợ lý, mỗi người khoảng 17 trang, giải nhanh từng bài' }],
}
// args: { lam: '<thư mục làm việc>', tu: 6, den: 159, dung: 'các bài đã đối chiếu sách là đúng, đừng báo (có thể bỏ)' }
const { lam, tu, den, dung = '' } = args
const KQ = { type: 'object', required: ['soBai', 'loi'], properties: {
  soBai: { type: 'integer', description: 'số ví dụ, bài, câu đã giải thử' },
  loi: { type: 'array', items: { type: 'object', required: ['trang', 'nhan', 'nguon', 'chac', 'vanDe', 'cu', 'moi'], properties: {
    trang: { type: 'integer', description: 'số NNN của file md' },
    nhan: { type: 'string', description: 'Ví dụ 5, Bài 3, Câu 7, hoặc Lý thuyết mục 1' },
    nguon: { type: 'string', enum: ['go-lai', 'ban-goc'], description: 'go-lai: ảnh trang gốc đúng nhưng bản gõ sai; ban-goc: bản gốc cũng sai như vậy' },
    chac: { type: 'string', enum: ['chac', 'ngo'] },
    vanDe: { type: 'string', description: 'sai ở đâu, kèm phép tính ngắn chứng minh' },
    cu: { type: 'string', description: 'đoạn chữ đang có trong file md, chép đúng từng ký tự, đủ dài để chỉ xuất hiện một lần' },
    moi: { type: 'string', description: 'đoạn chữ thay vào' } } } } } }
const moi = Math.max(8, Math.ceil((den - tu + 1) / 9)), NHOM = []
for (let a = tu; a <= den; a += moi) NHOM.push([a, Math.min(den, a + moi - 1)])
const r = await parallel(NHOM.map(([a, b]) => () => agent(`Bạn là giáo viên Toán soát đề trước khi in cho học sinh. Phần của bạn: các trang ${a} tới ${b}.

Bản gõ: ${lam}/md/pNNN.md (NNN ba chữ số). Ký hiệu: @vd = Ví dụ, @bai = Bài, @cau = Câu trắc nghiệm (dòng !A … || B … là đáp án), >>> <<< = khung lý thuyết, [[h k]] và {{ph k … }} = hình số k nằm ở ${lam}/hinh/pNNN-k.png, ~ = nối tiếp trang trước. Dòng bắt đầu bằng %% là ghi chú nội bộ, bỏ qua. Ảnh trang gốc: ${lam}/trang/pNNN.png.

Việc: đọc hết các trang, GIẢI THỬ NHANH từng ví dụ, bài, câu, đủ để biết:
1. Đề có giải được không, có thiếu dữ kiện, có mâu thuẫn số liệu không (cỡ mẫu không khớp tổng tần số, phần trăm cộng không ra 100, hình nói khác đề, độ dài vô lý…).
2. Câu trắc nghiệm có ĐÚNG MỘT đáp án đúng không. Tính ra kết quả rồi đối chiếu bốn đáp án.
3. Lý thuyết, công thức có sai kiến thức không.
4. Còn lỗi chính tả, công thức gõ hỏng, chữ dính, thiếu dấu không.
Bài có hình thì mở hình ra xem khi đề cần số liệu trong hình.

Chỉ báo LỖI THẬT, có phép tính hoặc bằng chứng. Không báo: cách diễn đạt chưa hay, thiếu dấu chấm cuối câu, bài khó, bài mở, số liệu thực tế ước lượng, phương trình vô nghiệm (đó là một dạng hợp lệ), biến cố không thể hay chắc chắn (hợp lệ).${dung ? ` Đã đối chiếu sách là đúng, đừng báo: ${dung}.` : ''}
Với mỗi lỗi, mở ảnh trang gốc để biết lỗi do gõ lại hay bản gốc đã sai, rồi đề nghị cách sửa ÍT NHẤT để đề đúng và đáp số đẹp: "cu" chép đúng từng ký tự đoạn đang có trong file md, "moi" là đoạn thay vào.

Không sửa file nào. Trả về số bài đã giải thử và danh sách lỗi.`, { label: `soát ${a}-${b}`, phase: 'Soát đề', schema: KQ, model: 'sonnet', effort: 'medium' })))
return { soBai: r.filter(Boolean).reduce((t, x) => t + x.soBai, 0), thieu: NHOM.filter((_, i) => !r[i]), loi: r.filter(Boolean).flatMap(x => x.loi) }
