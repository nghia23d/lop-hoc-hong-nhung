# Đổi PDF đề, tài liệu Toán thành file Word

Đưa vào một file PDF đề, tài liệu. Ra file Word sửa được: chữ thật, công thức Word thật, hình cắt riêng, đầu trang có logo và số điện thoại của lớp, màu theo web, mục lục có số trang. Kèm bản PDF và danh sách những chỗ đã sửa trong đề.

Số điện thoại, địa chỉ, tên cô lấy từ `src/config.mjs`, đổi ở đó là file mới tự theo.

**Repo này công khai.** Không đưa lên git file PDF gốc, chữ đã gõ, hình đã cắt, file Word. Tất cả nằm trong `.lam/` (đã chặn ở `.gitignore`).

## Chỉ cần xoá tên trung tâm, giữ nguyên PDF

Hỏi trước cô cần bản nào. Nếu chỉ cần bỏ tên trung tâm, số điện thoại ở đầu và chân trang thì không phải làm file Word, chạy một lệnh (4 file, 700 trang mất 16 giây):

```
TIM="tên trung tâm|số điện thoại" uv run xoa-ten.py <file.pdf>…
```

File sạch nằm ở `.lam/sach/`, giữ tên cũ. Lệnh gỡ hẳn lớp chữ do Acrobat gắn chồng lên (không phải che trắng) rồi tự so từng trang với bản gốc. Xem ba dòng báo cuối: trang khác bản gốc, chữ bị mất, còn sót đều phải là "không có". Mở vài trang và các hình trong bài nhìn lại xem có logo nằm trong hình không. Báo "phải gỡ cách khác" là tên trung tâm in liền trong trang, khi đó mới tính tới che hoặc dựng lại.

## Chuẩn bị (một lần)

- `uv` (chạy các file `.py`, tự tải thư viện), Node.
- LibreOffice để ra PDF và xem trước: `brew install --cask libreoffice`. Để chỗ khác thì đặt `SOFFICE=<đường dẫn soffice>`.

## Các bước

Chạy trong thư mục này. Muốn để file làm việc chỗ khác thì thêm `LAM=<thư mục>` trước mọi lệnh, mặc định là `.lam/`.

| Bước | Lệnh | Lần đầu (154 trang) |
|---|---|---|
| 1. Đặt file | `mkdir -p .lam`, chép PDF thành `.lam/goc.pdf`, `cp cau-hinh.mau.json .lam/cau-hinh.json` rồi sửa: tên, dòng phụ, dòng nguồn, trang đầu, trang cuối, `tren` và `duoi` (lề trên, dưới của phần thân, tính bằng point, để bỏ đầu trang, chân trang cũ) | 1 phút |
| 2. Tách trang | `uv run tach.py`, mở vài ảnh `.lam/trang/pNNN.png` xem khung hình có đúng không | 12 giây |
| 3. Gõ lại | Workflow `go-lai.js`, `args: {cc: "<thư mục này>", lam: "<thư mục làm việc>", tu: 6, den: 159}` | 8,5 phút |
| 4. Kiểm chữ | `uv run kiem.py`, `uv run kiem2.py`. Chỗ lệch thì mở ảnh trang ra so | 1 phút |
| 5. Dựng bản nháp | `./lam.sh a 1,3,4 20,21` ra `.lam/ra.docx`, `.lam/pdf/ra.pdf`, ảnh `a1.jpg`, `a2.jpg`. **Gửi bản nháp cho Nghĩa ngay ở đây**, sửa tiếp sau | 2 phút |
| 6. Soát đề | Workflow `soat-de.js`, `args: {lam, tu, den}`: chín trợ lý giải thử từng bài | 3 phút |
| 7. Sửa đề | Tự kiểm lại từng lỗi trợ lý báo, chép những mục đúng vào `.lam/sua.json`, `python3 sua.py .lam/sua.json` để thử khớp, thêm `ghi` để sửa thật. Hình sai hay thiếu thì vẽ bằng `ve.py` | 10 phút |
| 8. Dựng bản cuối | `./lam.sh a <các trang vừa sửa>`, xem từng trang đó | 2 phút |
| 9. Danh sách đã sửa | Viết `.lam/ds.json` (mẫu ở đầu `ds.py`), `uv run ds.py` ra `.lam/ds.docx` | 3 phút |

Hai workflow chạy bằng công cụ Workflow của Claude Code với `scriptPath` trỏ tới file `.js`. Không có Workflow thì chia trang cho vài trợ lý, đưa đúng phần lời dặn trong file đó.

Lần đầu mất khoảng 50 phút vì vừa làm vừa viết công cụ. Có sẵn công cụ thì bản nháp khoảng 15 phút, xong hết khoảng 30 phút.

## Kinh nghiệm

**Để nhanh**
- Gõ lại và soát đề dùng model nhanh (Sonnet, mức medium), chín trợ lý chạy cùng lúc, mỗi người khoảng 17 trang. Không cần model mạnh.
- Gửi bản nháp sớm. Lần đầu chờ tới bản đẹp mới gửi nên người nhận phải hỏi.
- Sửa cách dựng thì thử vài trang trước: `NHANH=1 TU=40 DEN=45 ./lam.sh thu 1,2,3` mất vài giây. Dựng cả tập mất 2 phút, nên gom nhiều chỗ sửa rồi mới dựng.

**Để đúng**
- Tài liệu loại này có nhiều lỗi sẵn: đề thiếu x, thiếu hình, số liệu không khớp, trắc nghiệm không có đáp án đúng. Nghĩa muốn sửa hết và tự quyết, rồi liệt kê lại cho cô Nhung soát.
- Trước khi kết luận đề sai, tìm bài đó trên mạng (loigiaihay, vietjack) xem sách in thế nào. Ba bài từng bị nghi sai hóa ra đúng theo sách.
- Số nào phải tự chọn thì để lên đầu danh sách gửi cô.
- Bản gốc hay chép số hình của sách khác ("Hình 6", "Bảng 10.11"). Tìm hết rồi đổi thành "hình bên", "bảng sau".
- Máy không biết tử mẫu bị đảo, số mũ sai: phải nhìn ảnh.

**Để đẹp và mở được bằng Word**
- Nhãn "Bài 5" nằm chung ô với chữ khi có hình bên phải, không để nhãn trơ một dòng.
- LibreOffice vẽ dấu cung trên chữ bị xấu nên bản PDF dùng cách viết riêng (`PDF=1`, `lam.sh` tự lo). Bản Word giữ công thức thật.
- Sau khi dựng, kiểm file theo chuẩn Word (skill docx của Claude có `scripts/office/validate.py`). Word khó tính hơn LibreOffice: thứ tự thẻ sai là báo hỏng file.
- Số trang trong mục lục tính theo LibreOffice. Mở bằng Word lệch thì chuột phải vào mục lục, chọn cập nhật.

**Bản quyền**
- Tài liệu người khác soạn thì cô Nhung đứng tên giáo viên, không đứng tên tác giả, và giữ một dòng nguồn dưới mục lục (`nguon` trong `cau-hinh.json`). Chỉ dùng trong lớp. Muốn bán hay đăng công khai thì xin phép người soạn trước.

## File nào làm gì

| File | Việc |
|---|---|
| `chung.py` | Đường dẫn, đọc `cau-hinh.json`, chọn trang bằng `TU=` `DEN=` |
| `tach.py` | PDF ra ảnh trang, chữ thô, hình cắt sẵn. Ngưỡng tìm hình đo trên mẫu đề LaTeX, mẫu khác thì chỉnh |
| `xoa-ten.py` | Xoá tên trung tâm ở đầu, chân trang, giữ nguyên PDF |
| `cat.py` | Cắt lại một hình theo toạ độ trên ảnh trang |
| `QUY-TAC-GO.md` | Ký hiệu dòng và cách gõ công thức, trợ lý nào cũng phải đọc |
| `go-lai.js`, `soat-de.js` | Hai workflow: gõ lại, giải thử tìm lỗi |
| `kiem.py`, `kiem2.py` | So bản gõ với chữ, ký hiệu trong PDF. PDF quét ảnh thì không dùng được |
| `sua.py`, `ve.py` | Áp danh sách sửa, vẽ lại hình |
| `doc.py`, `dung.py` | Đọc bản gõ, dựng file Word (kiểu chữ, màu, đầu trang, mục lục, công thức) |
| `xem.py`, `lam.sh` | Ra PDF, ảnh xem trước, lấy số trang mục lục. `lam.sh` chạy cả chuỗi |
| `ds.py` | File Word "những chỗ đã sửa trong đề" |
| `phong/` | Font Be Vietnam Pro nhúng vào file Word |
