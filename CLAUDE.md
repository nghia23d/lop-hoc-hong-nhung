# Ghi chú cho AI agent khi làm việc với repo này

Web lớp học thêm của cô Lê Hồng Nhung (Astro 7, tĩnh). `README.md` có mục lục: muốn sửa gì mở file nào.

## Bốn điều dễ sai nhất
1. Đẩy `main` không làm web đổi. Lên web: `git pull`, rồi `npm run deploy` (nhánh gh-pages). Bỏ `git pull` là đè mất bài cô vừa sửa qua Pages CMS.
2. Giao diện đang chạy là `sang` (`SITE.theme`). CSS của nó ở `src/styles/sang.css`, **ghi đè** `tokens.css`, và ở đó biến `--red` là **xanh dương** `#2563EB`.
3. Phần tử chỉ thuộc bản mới gắn class `.v2`, chỉ thuộc bản cũ (`vui`, `xanh`, `co-dien`) gắn `.v1`. Sửa giao diện thì xem cả `?theme=vui`.
4. **Không bịa** đánh giá, điểm số, thành tích, bằng cấp. Dữ liệu thật chỉ vào `media.json` khi có sự đồng ý. Thẻ mô phỏng phải ghi "Minh họa".

## Việc hay làm → sửa ở đâu

| Việc | Sửa |
|---|---|
| SĐT, Zalo, địa chỉ, năm kinh nghiệm, menu, ưu đãi | `src/config.mjs` (địa chỉ còn nằm trong mô tả ở `src/data/seo.json`) |
| Màu, bo góc, font bản đang chạy | `src/styles/sang.css` |
| Một mục ở trang chủ | `src/components/home/<Tên>.astro` + `src/styles/home/<Tên>.css`; thứ tự ở `src/pages/index.astro` |
| Bảng "tìm dòng sai" | `src/data/bat-loi.js` |
| Đề thi thử, lời giải, mô hình 3D | `src/data/thi-thu.js` |
| Hỏi đáp, SEO, lịch khai giảng, ảnh thật | `src/data/faq.json`, `seo.json`, `schedule.json`, `media.json` (CMS đang dùng: giữ đúng tên trường) |
| Bài Cẩm nang | `src/content/blog/<slug>.md`, xem README mục "Viết bài Cẩm nang" |
| Tờ rơi in giấy (học phí, giờ học, chữ hai mặt) | `tools/to-roi/to-roi.html`, xong chạy lệnh ở đầu `tao-pdf.cjs`; số điện thoại đổi thì tạo lại `qr-zalo.svg` (lệnh ở README, mục Tờ rơi) |
| Chỉ xoá tên trung tâm trong PDF, giữ nguyên hết | `tools/pdf-sang-word/xoa-ten.py`, cách chạy ở README cạnh nó. Không đưa PDF lên git |
| PDF đề, tài liệu Toán → file Word theo mẫu trang của lớp | đọc `tools/pdf-sang-word/README.md` rồi làm theo từng bước. Không đưa PDF gốc, file Word lên git |
| Menu điện thoại | `src/components/Header.astro`, `src/scripts/nav.js`, khối `#menu` trong `responsive.css`, phần ghi đè trong `sang.css` |

## Nội dung
- Cô Nhung: 8 năm giảng dạy, Toán và KHTN lớp 6–12, lớp nhóm tối đa 10 học sinh, kèm 1-1 tận nhà. Lê Trọng Nghĩa phụ trách phần công nghệ, AI (hơn 10 năm).
- Người đọc: ba mẹ và học sinh, phần lớn xem bằng điện thoại. Xưng "cô – em", gọi "ba mẹ".
- Văn phong tự nhiên, câu ngắn. Tránh câu sáo rỗng, gạch ngang dài, liệt kê ba vế. Không hứa điểm số.

## Code
- Đường dẫn viết tuyệt đối (`/assets/...`, `/khoa-hoc/`); `astro.config.mjs` tự gắn thư mục con khi build.
- JS chia module trong `src/scripts/`, mỗi module tự thoát nếu trang không có phần tử của nó.
- Tiêu đề, mô tả SEO lấy từ `seo.json` theo prop `page` của `Base`.
- Điểm nhấn duy nhất của trang chủ là bảng "tìm dòng sai" (`BatLoi`); đừng thêm hiệu ứng tự chạy cạnh nó. Hiệu ứng tôn trọng `prefers-reduced-motion`. Focus rõ, vùng chạm ≥ 44px trên điện thoại.
- Đầu các trang con dùng `PageHero`. Tab `#thanh-tich`, `#thu-vien` ở Góc học tập chỉ hiện khi `media.json` có dữ liệu thật.

## Kiểm tra trước khi deploy
- `npm run build` không lỗi.
- Chụp 1440px và 390px (Playwright, cài riêng, không có trong repo): không tràn ngang, không lỗi console, cả `?theme=vui`.
- Đổi giao diện lớn: chấm theo `docs/CHAM-DIEM.md`.
