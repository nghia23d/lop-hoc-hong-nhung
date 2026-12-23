# Quy tắc gõ lại tài liệu Toán từ ảnh trang sang chữ (để dựng file Word)

`W` là thư mục làm việc (mặc định `.lam/` cạnh file này, người giao việc có thể đưa đường dẫn khác), `CC` là thư mục chứa file này. Lệnh nào cũng để `LAM=W` ở trước.
Mỗi trang NNN có: `W/trang/pNNN.png` (ảnh trang, hình và bảng đã đóng khung đánh số, tên ghi ở lề phải), `W/trang/pNNN.txt` (chữ thô để tham khảo, công thức bị rời), `W/hinh/pNNN-k.png` (hình số k đã cắt sẵn).
Việc: đọc ẢNH trang, gõ lại đủ và đúng từng chữ, từng số vào `W/md/pNNN.md`, mỗi trang một file.

## Ký hiệu dòng (mỗi thứ một dòng, giữa các dòng không cần dòng trống)
    #ch 6 | HÀM SỐ $y=ax^2$ $(a\neq 0)$. PHƯƠNG TRÌNH BẬC HAI MỘT ẨN     tên chương
    #bai 18 | HÀM SỐ $y=ax^2$ $(a\neq 0)$                               tên bài học (ô lục giác đỏ có số)
    #on | ÔN TẬP CHƯƠNG VI                                             bài ôn tập, không có số
    #muc A | Trọng tâm kiến thức                                       mục có hình thoi tím A, B, C (viết thường như câu, không viết hoa hết)
    #de 1 | Hàm số $y=ax^2$                                            mục nhỏ có ô vuông xanh số 1, 2, 3
    #tieu 1.2 | Diện tích xung quanh của hình trụ                      mục con 1.2 chữ xanh
    #dang 1 | Xác định hàm số và một số yếu tố liên quan               thanh "Dạng 1." nền xanh (bỏ ô vàng trống bên dưới)
    @vd 1 | nội dung…        Ví dụ 1.      (không có chữ cùng dòng thì để trống sau dấu |)
    @bai 1 | nội dung…       Bài 1.
    @cau 1 | nội dung…       Câu 1.
    @nx | …                  Nhận xét.
    @cy | …                  chú ý có tam giác cảnh báo đỏ (không gõ dấu * nghiêng cho cả đoạn, máy tự nghiêng)
    @lg | …                  Lời giải.
    a) …                     ý a) b) c)… hoặc 1) 2)…, i) ii)…
    a) … || b) … || c) …     nhiều ý trên cùng một hàng: giữ đúng số cột như ảnh
    + …                      gạch đầu dòng có dấu tích tròn xanh
    - …                      gạch đầu dòng gạch ngang, chấm tròn nhỏ
    !A … || B … || C … || D …   đáp án trắc nghiệm; giữ số cột: 2 cột thì 2 dòng `!A … || B …` và `!C … || D …`
    >>>   và   <<<           mở, đóng khung lý thuyết (nền nhạt, vạch xanh hoặc cam bên trái). Khung bắt đầu ở trang trước còn kéo sang trang này thì trang này vẫn mở `>>>` rồi đóng `<<<`
    $$ … $$                  công thức đứng riêng canh giữa (một dòng)
    = …                      dòng chữ canh giữa          => …   dòng chữ canh phải
    [[h 3]]                  hình số 3 của trang này, canh giữa. Hai hình cạnh nhau: [[h 3 4]] theo thứ tự trái sang phải. Có chú thích: [[h 3 | Hình 3a]], [[h 3 4 | Hình 3a | Hình 3b]]
    {{ph 5                   khối có hình số 5 nằm bên PHẢI chữ: các dòng chữ bên trái, đóng bằng }} ở dòng riêng. Dòng `@vd 2 |` để NGOÀI, ngay trước khối
    …
    }}
    | a | b | c |            bảng, mỗi hàng một dòng, không cần dòng |---|. Ô gộp với ô bên trái: `<<`; gộp với ô bên trên: `^^`. Bảng nằm bên phải chữ thì cứ gõ bảng sau phần chữ
    ~ …                      dòng đầu trang là phần viết tiếp của đoạn cuối trang trước (câu bị ngắt giữa chừng)
    %% sửa: giá tri → giá trị     ghi lại mỗi lỗi chính tả của bản gốc mà bạn đã sửa
    %% nghi: …                    chỗ nghi đề sai, thiếu dữ kiện (không tự sửa số liệu)
Trong câu: **đậm**, *nghiêng*. Dấu sao thật như (*) phải gõ `$(*)$`, không thì máy hiểu là chữ nghiêng.

## Công thức
- Viết LaTeX trong $…$: `\frac{1}{2}`, `\sqrt{3}`, `x^2`, `x_1`, `\neq`, `\leq`, `\geq`, `\Delta`, `\widehat{ABC}`, `90^\circ`, `\triangle ABC`, `\parallel`, `\perp`, `\in \mathbb{R}`, `\begin{cases} … \\ … \end{cases}`, cung `\overset{\frown}{AB}`, `\left( … \right)` khi trong ngoặc có phân số. KHÔNG dùng `\dfrac`, `\text` chỉ dùng cho đơn vị hay chữ trong công thức: `S_{\text{xq}}`.
- Tên điểm, biến, biểu thức đều để trong $…$ ($ABC$, $x$, $y=2x$, $(O)$). Số thường trong câu văn (30 học sinh, năm 2018) và đơn vị (cm, m/s) gõ chữ thường, không cần $. Đơn vị bình phương gõ `cm²`, `m²`, `cm³`, `dm³`.
- Số thập phân gõ liền `0,75` (bản gốc in rời "0, 75" thì cũng gõ liền). Số lớn giữ dấu cách như gốc `31 309 161`.
- Trong bảng, giá trị tuyệt đối dùng `\vert`, không dùng dấu |.
- Dấu nhân `\cdot`, dấu ba chấm `\ldots`.

## Hình
- Ô đỏ là hình, ô xanh lá thường là BẢNG: bảng thì gõ lại thành bảng, không chèn hình. Bảng nào chứa hình vẽ, biểu tượng (người, thanh đếm…) không gõ được thì chèn như hình `[[h k]]`.
- Bỏ qua khung quanh hình thoi A/B/C và ô số bài.
- Khung hình bị thiếu nhãn (tên trục, chữ A, B, tiêu đề biểu đồ, "a > 0") hoặc dính chữ của đề: cắt lại bằng
  `LAM=W uv run -q CC/cat.py <trang> <số hình> x0 y0 x1 y1` (toạ độ pixel trên ảnh trang; có thể gộp hai hình vào một số), rồi mở `W/hinh/pNNN-k.png` xem đã đủ và không dính chữ thừa. Hình chưa có khung thì đặt số mới (vd 20).
- Chữ đã nằm trong hình thì KHÔNG gõ lại. Chú thích dưới hình ("Hình 3a") nằm ngoài khung thì gõ ở phần chú thích.

## Chính tả
Bản gốc có lỗi gõ (giá tri → giá trị, vât → vật, hinh → hình, hăm số → hàm số…): sửa cho đúng và ghi `%% sửa:`. Không đổi câu chữ, không đổi số liệu, không thêm bớt gì khác. Không gõ phần đầu trang, chân trang.

## Kiểm tra (bắt buộc)
`LAM=W uv run -q CC/kiem.py <các trang>` so bản gõ với chữ thật trong PDF. Sửa cho tới khi KHỚP; còn LỆCH thì chỉ được do lỗi chính tả đã ghi `%% sửa:` hoặc chữ nằm trong hình. Thứ tự số mũ, tử mẫu máy không kiểm được: tự nhìn ảnh soát lại từng công thức một lượt.
