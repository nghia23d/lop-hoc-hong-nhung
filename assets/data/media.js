/* ẢNH & VIDEO CỦA LỚP — sửa file này để cập nhật, không cần đụng code.
   Ô nào chưa có ảnh sẽ tự hiện khung "Sắp cập nhật".

   src có thể là:
   - Ảnh/video bỏ vào thư mục assets/media/      → 'assets/media/co-nhung-1.jpg'
   - File Google Drive (đã bật "Bất kỳ ai có link") → 'drive:ID_CUA_FILE'
     (ID là đoạn giữa /d/ và /view trong link Drive)
   - Video YouTube                               → 'https://youtu.be/XXXXXXXXXXX'

   cat (nhóm): 'co-giao' | 'chuyen-gia' | 'lop-hoc' | 'diem-thi' | 'video'
   ('chuyen-gia' = ảnh anh Lê Trọng Nghĩa, hiện ở trang Về cô Nhung)
*/
window.MEDIA = {
  items: [
    // { cat: 'co-giao', src: 'assets/media/co-nhung-1.jpg', caption: 'Cô Hồng Nhung trên lớp' },
    // { cat: 'lop-hoc', src: 'drive:1AbCdEf...', caption: 'Lớp Toán 9 – buổi luyện đề' },
    // { cat: 'video',   src: 'https://youtu.be/XXXXXXXXXXX', caption: 'Chữa đề thi vào 10 môn Toán' },
  ],
  // Bảng vàng — chỉ ghi kết quả thật, có sự đồng ý của học sinh/phụ huynh
  scores: [
    // { name: 'Nguyễn Minh A.', exam: 'Thi vào 10 · 2026', subject: 'Toán', score: '9.5', img: 'assets/media/diem-minh-a.jpg' },
  ],
  // Cảm nhận phụ huynh / học sinh — trích nguyên văn, có sự đồng ý
  reviews: [
    // { name: 'Chị Lan', role: 'Mẹ em Minh, lớp 9', text: '...', img: '' },
  ]
};
