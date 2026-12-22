# Ghi chú cho AI agent (Claude Code) khi làm việc với repo này

Đọc `README.md` trước: cấu trúc thư mục, cách chạy, deploy, việc còn dang dở.

## Bối cảnh
- Web giới thiệu lớp học thêm: cô Lê Hồng Nhung (8 năm giảng dạy), Toán & KHTN lớp 6–12, lớp nhóm ≤10 học sinh và kèm 1-1 tận nhà, 71 Trương Quốc Dung, Phú Nhuận. Chuyên gia công nghệ & AI: Lê Trọng Nghĩa (10+ năm về AI).
- Người đọc: ba mẹ và học sinh. Toàn bộ nội dung tiếng Việt, xưng “cô – em”, gọi phụ huynh là “ba mẹ”.
- Astro 7, web tĩnh, deploy Cloudflare Pages. Không có backend.

## Quy tắc
- Thông tin chung (SĐT, địa chỉ, số năm kinh nghiệm, menu, tên miền) chỉ sửa ở `src/config.mjs`, không viết cứng vào trang.
- Nội dung dạng danh sách để ở `src/data/` (seo.json, faq.json, media.json, bat-loi.js, quiz.js); bài viết ở `src/content/blog/*.md`. Các file JSON và blog được sửa bằng Pages CMS (`.pages.yml`), nên giữ đúng tên trường. Tiêu đề/mô tả SEO lấy từ `seo.json` theo prop `page` của `Base`.
- Style riêng từng section trang chủ ở `src/styles/home/<Tên>.css`, import trong component cùng tên.
- CSS theo khu vực trong `src/styles/`, biến màu ở `tokens.css`, mọi breakpoint ở `responsive.css`. JS chia module trong `src/scripts/`, mỗi module tự thoát nếu trang không có phần tử của nó.
- Đường dẫn tuyệt đối (`/assets/...`, `/khoa-hoc/`).
- **Không bịa** đánh giá, điểm số, thành tích, bằng cấp. Dữ liệu thật chỉ vào `media.json` khi có sự đồng ý. Thẻ giao diện mô phỏng phải ghi “Minh họa”.
- Văn phong tự nhiên, không “mùi AI”: tránh câu sáo rỗng, tránh lạm dụng gạch ngang dài và liệt kê ba vế, không hứa điểm số.
- Hiệu ứng vừa phải, luôn tôn trọng `prefers-reduced-motion`. Giữ focus rõ ràng, chạm ≥44px trên mobile.

## Trang
- Menu: Trang chủ, Về cô Nhung, Khóa học, Thi thử (`/thi-thu/`), Góc học tập (`/goc-hoc-tap/`: #cam-nang; tab #thanh-tich và #thu-vien chỉ hiện khi `media.json` có dữ liệu thật), Liên hệ. Bài viết vẫn ở `/cam-nang/<slug>/`.
- Trang chủ: điểm nhấn duy nhất là bảng “tìm dòng sai” (`BatLoi`, đề ở `src/data/bat-loi.js`); đừng thêm hiệu ứng tự chạy cạnh nó. Đầu các trang con dùng `PageHero`.
- Thi thử: đề ở `src/data/thi-thu.js` (q, o, a, e, h = gợi ý, s = các bước, viz = mô hình 3D CSS trong `src/scripts/viz3d.js`).

## Hai giao diện (chưa chốt)
- `SITE.theme = 'sang'` là bản mới (trắng sáng, bảng phấn, bạn Bot), CSS ở `src/styles/sang.css`; bản cũ `'vui'` là các file CSS gốc. Nút “Xem giao diện cũ/mới” trong `Base.astro` đổi qua lại (nhớ ở localStorage `gd`), chỉ hiện khi mở bằng `?theme=vui`/`?theme=sang`, khách không thấy.
- Phần tử chỉ của một bản gắn class `.v1` (cũ) hoặc `.v2` (mới). Ảnh bản mới ở `public/assets/v2/` (Codex tạo, phong cách 3D, nhân vật minh họa chứ không phải ảnh thật); `media.js` tự đổi ảnh mẫu sang thư mục này khi theme là `sang`.
- Sửa giao diện thì kiểm tra cả hai bản.

## Hình ảnh nhân vật
- Hình cô Nhung trên poster và ảnh poster: `co-nhung.webp`, `lop-hoc.webp`, `co-nhung-avatar.webp` (cắt từ poster gốc).
- Nhân vật thêm (cô đứng toàn thân `co-nhung-dung.webp`, anh Nghĩa `nghia.webp`, `nghia-avatar.webp`) ghép từ bộ **Open Peeps** (CC0) qua `react-peeps`, script ở `tools/nhan-vat/tao-nhan-vat.js`. Muốn thêm dáng mới thì dùng lại script này, đừng tự vẽ SVG tay (người dùng chê xấu) và không có khóa API tạo ảnh AI.
- Màu nét `#17203D`, nền vàng `#FEC329` chấm bi `#FFE7A6` để khớp poster.

## Kiểm tra trước khi push
- `npm run build` không lỗi.
- Chụp màn hình desktop 1440px và mobile 390px (Playwright): không tràn ngang, không lỗi console.
- Muốn chấm lại giao diện: bảng chấm và kết quả các lần trước ở `docs/CHAM-DIEM.md`.
