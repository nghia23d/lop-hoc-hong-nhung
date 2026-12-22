// "Tìm dòng sai" ở trang chủ: mỗi bài là một lời giải có lỗi hay gặp.
// de = đề, dong = các dòng trên bảng, sai = dòng sai đầu tiên (đếm từ 0), dap = đáp số đúng, sua = dòng cô viết lại, tiep = các dòng sau đó viết lại cho đúng (nếu có), giai = cô giải thích, goc = chỗ hổng nằm ở đâu
export const BAI = [
  {
    ten: 'Toán 8',
    de: 'Giải phương trình 2(x + 3) = 5x − 9',
    dong: ['2x + 6 = 5x − 9', '2x − 5x = −9 + 6', '−3x = −3', 'x = 1'],
    sai: 1,
    dap: 'x = 5',
    sua: '2x − 5x = −9 − 6',
    tiep: ['−3x = −15', 'x = 5'],
    giai: 'Chuyển số 6 sang vế kia mà quên đổi dấu. Hai dòng sau tính không sai, mà đáp số vẫn sai theo.',
    goc: 'Bài lớp 8, chỗ hổng nằm ở lớp 7: quy tắc chuyển vế.',
  },
  {
    ten: 'Toán 9',
    de: 'Giải bất phương trình −2x + 3 > 11',
    dong: ['−2x > 11 − 3', '−2x > 8', 'x > −4'],
    sai: 2,
    dap: 'x < −4',
    sua: 'x < −4',
    giai: 'Chia hai vế cho số âm thì dấu lớn phải đổi thành dấu bé.',
    goc: 'Bài lớp 9, chỗ hổng nằm ở lớp 6: 2 < 3 nhưng −2 > −3.',
  },
  {
    ten: 'KHTN 7',
    de: 'Xe đi 18 km trong 15 phút. Tính tốc độ.',
    dong: ['s = 18 km, t = 15 phút', 'v = s : t', 'v = 18 : 15 = 1,2 km/h'],
    sai: 2,
    dap: '72 km/h',
    sua: 'v = 18 : 0,25 = 72 km/h',
    giai: 'Công thức đúng, nhưng 15 phút phải đổi ra 0,25 giờ. Xe mà chạy 1,2 km/h thì đi bộ còn nhanh hơn.',
    goc: 'Bài lớp 7, chỗ hổng nằm ở tiểu học: đổi đơn vị thời gian.',
  },
];
