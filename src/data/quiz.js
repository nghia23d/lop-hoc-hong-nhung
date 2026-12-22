// Câu hỏi “Thử sức 30 giây” ở trang Thi thử, chia theo lớp.
// Mỗi câu: s = nhãn môn, q = câu hỏi, o = 4 lựa chọn, a = vị trí đáp án đúng (0 = A), e = lời giải.
// Mỗi lớp nên có 4 câu: 3 câu kiến thức + 1 câu đố mẹo.
export const QUIZ = {
  6: [
    { s: 'Toán 6', q: 'Số nào dưới đây chia hết cho cả 2, 3 và 5?', o: ['25', '30', '18', '45'], a: 1, e: 'Chia hết cho 2 và 5 thì tận cùng phải là 0. Tổng các chữ số của 30 là 3, chia hết cho 3. Vậy chọn 30.' },
    { s: 'KHTN 6', q: 'Đơn vị đo khối lượng trong hệ đo lường chính thức của nước ta là gì?', o: ['Niutơn (N)', 'Lít (l)', 'Kilôgam (kg)', 'Mét (m)'], a: 2, e: 'Khối lượng đo bằng kilôgam. Niutơn là đơn vị của lực, lít đo thể tích, mét đo độ dài.' },
    { s: 'KHTN 6 · Sinh học', q: 'Đơn vị cơ bản cấu tạo nên mọi cơ thể sống là gì?', o: ['Mô', 'Tế bào', 'Cơ quan', 'Nguyên tử'], a: 1, e: 'Mọi cơ thể sống đều được cấu tạo từ tế bào. Nhiều tế bào tạo thành mô, nhiều mô tạo thành cơ quan.' },
    { s: 'Câu đố mẹo', q: 'Ốc sên leo cột cao 10 m. Ban ngày leo lên 3 m, ban đêm tụt xuống 2 m. Sau mấy ngày ốc sên lên tới đỉnh?', o: ['10 ngày', '7 ngày', '8 ngày', '9 ngày'], a: 2, e: 'Sau 7 ngày đêm, ốc sên ở độ cao 7 m. Sang ngày thứ 8 leo thêm 3 m là chạm đỉnh, không kịp tụt nữa!' },
  ],
  7: [
    { s: 'Toán 7', q: 'Số nào dưới đây là số vô tỉ?', o: ['0,5', '−3', '1/3', '√2'], a: 3, e: '√2 = 1,41421356… là số thập phân vô hạn không tuần hoàn, nên là số vô tỉ. 1/3 = 0,333… là vô hạn tuần hoàn, vẫn là số hữu tỉ.' },
    { s: 'Toán 7', q: 'Tổng ba góc trong của một tam giác bằng bao nhiêu?', o: ['90°', '180°', '270°', '360°'], a: 1, e: 'Tổng ba góc trong của mọi tam giác luôn bằng 180°, dù tam giác to hay nhỏ.' },
    { s: 'KHTN 7 · Vật lý', q: 'Âm thanh KHÔNG truyền được trong môi trường nào?', o: ['Nước', 'Không khí', 'Chân không', 'Thép'], a: 2, e: 'Âm thanh cần môi trường vật chất (rắn, lỏng, khí) để truyền. Trong chân không không có gì để dao động nên âm không truyền được.' },
    { s: 'Câu đố mẹo', q: 'Bố của An có 5 người con: Một, Hai, Ba, Bốn. Người con thứ năm tên gì?', o: ['Năm', 'Sáu', 'Út', 'An'], a: 3, e: 'Đề nói “Bố của An”, vậy người con còn lại chính là An. Đọc kỹ đề cũng là một kỹ năng làm bài đó!' },
  ],
  8: [
    { s: 'Toán 8', q: '(a + b)² bằng biểu thức nào?', o: ['a² + b²', 'a² + 2ab + b²', 'a² − 2ab + b²', '2a + 2b'], a: 1, e: 'Đây là hằng đẳng thức bình phương của một tổng: (a + b)² = a² + 2ab + b². Lỗi hay gặp là quên số hạng 2ab.' },
    { s: 'KHTN 8 · Hóa học', q: 'Nhúng giấy quỳ tím vào dung dịch nào thì quỳ chuyển sang màu đỏ?', o: ['NaOH', 'Nước cất', 'NaCl', 'HCl'], a: 3, e: 'HCl là axit, axit làm quỳ tím hóa đỏ. Bazơ như NaOH làm quỳ hóa xanh, còn nước cất và NaCl không đổi màu quỳ.' },
    { s: 'KHTN 8 · Vật lý', q: 'Đơn vị đo áp suất là gì?', o: ['Niutơn (N)', 'Jun (J)', 'Paxcan (Pa)', 'Oát (W)'], a: 2, e: 'Áp suất đo bằng paxcan: 1 Pa = 1 N/m². Jun là đơn vị năng lượng, oát là đơn vị công suất.' },
    { s: 'Câu đố mẹo', q: 'Trên bàn có 3 quả táo. Em lấy đi 2 quả. Hỏi em có mấy quả táo?', o: ['1 quả', '2 quả', '3 quả', '0 quả'], a: 1, e: 'Em lấy 2 quả thì em đang có 2 quả. Còn 1 quả là số táo còn trên bàn. Đề hỏi gì, trả lời đúng cái đó!' },
  ],
  9: [
    { s: 'Toán 9', q: 'Phương trình x² − 5x + 6 = 0 có hai nghiệm x₁, x₂. Tổng x₁ + x₂ bằng bao nhiêu?', o: ['5', '−5', '6', '−6'], a: 0, e: 'Theo hệ thức Vi-ét: x₁ + x₂ = −b/a = 5. Không cần giải phương trình vẫn tính được!' },
    { s: 'KHTN 9 · Vật lý', q: 'Tia sáng đi từ không khí vào nước bị gãy khúc tại mặt nước. Hiện tượng này gọi là gì?', o: ['Phản xạ ánh sáng', 'Khúc xạ ánh sáng', 'Tán sắc ánh sáng', 'Tán xạ ánh sáng'], a: 1, e: 'Đó là khúc xạ ánh sáng. Nhờ nó mà chiếc ống hút cắm trong cốc nước trông như bị gãy.' },
    { s: 'KHTN 9 · Sinh học', q: 'Phân tử nào mang thông tin di truyền của sinh vật?', o: ['DNA', 'Protein', 'Glucose', 'Lipid'], a: 0, e: 'DNA (ADN) lưu giữ thông tin di truyền dưới dạng trình tự các nucleotide, được truyền từ thế hệ này sang thế hệ sau.' },
    { s: 'Câu đố mẹo', q: 'Lớp cô Nhung có 10 bạn. Mỗi bạn bắt tay mỗi bạn khác đúng một lần. Có tất cả bao nhiêu cái bắt tay?', o: ['100', '90', '45', '20'], a: 2, e: 'Mỗi bạn bắt tay 9 bạn còn lại: 10 × 9 = 90, nhưng mỗi cái bắt tay bị đếm 2 lần. Vậy có 90 : 2 = 45 cái.' },
  ],
};
export const GRADES = [6, 7, 8, 9];
