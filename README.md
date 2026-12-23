# Website Lớp học luyện thi Hồng Nhung

Web giới thiệu lớp Toán và Khoa học tự nhiên của cô Lê Hồng Nhung tại 71 Trương Quốc Dung, Phú Nhuận, TP.HCM. Astro 7, web tĩnh: không cần server, host miễn phí.

- Web đang chạy (GitHub Pages): https://nghia23d.github.io/lop-hoc-hong-nhung/
- Repo (public): https://github.com/nghia23d/lop-hoc-hong-nhung

## Tài liệu

| Cần gì | Đọc |
|---|---|
| Quy tắc cho AI, chỗ dễ sai | [CLAUDE.md](CLAUDE.md) |
| Bảng chấm giao diện, điểm các lần trước | [docs/CHAM-DIEM.md](docs/CHAM-DIEM.md) |
| Việc chờ cô Nhung, ý tưởng nội dung, chủ đề bài viết | [docs/Y-TUONG-NOI-DUNG.md](docs/Y-TUONG-NOI-DUNG.md) |
| Đổi PDF đề, tài liệu Toán thành file Word sửa được theo mẫu trang của lớp | [tools/pdf-sang-word/README.md](tools/pdf-sang-word/README.md) |
| Xoá tên trung tâm trong PDF, giữ nguyên phần còn lại | `tools/pdf-sang-word/xoa-ten.py`, một lệnh ([cách chạy](tools/pdf-sang-word/README.md#chỉ-cần-xoá-tên-trung-tâm-giữ-nguyên-pdf)) |
| Nhận đăng ký vào Google Sheet | [integrations/google-sheets/HUONG-DAN.md](integrations/google-sheets/HUONG-DAN.md) |

## Chạy và đưa lên web

```bash
npm install        # lần đầu, cần Node 22.22 trở lên
npm run dev        # http://localhost:4321
npm run build      # ra dist/
npm run preview    # xem bản vừa build
git pull && npm run deploy   # build + đẩy lên nhánh gh-pages, khoảng 1 phút sau web đổi
```

Đẩy `main` hay lưu trong Pages CMS **không** làm web đổi, phải deploy. Ngược lại, deploy lấy file trên máy kể cả khi chưa commit, nên sửa xong thì commit, `git pull`, push rồi mới deploy để `main` khớp với web. GitHub Actions đang bị khóa vì thanh toán, nên `.github/workflows/deploy.yml` chỉ chạy tay được khi mở khóa. `npm run deploy` build với thư mục con `/lop-hoc-hong-nhung/`; muốn xem `dist/` trên máy sau đó thì `npm run build` lại.

## Muốn sửa gì thì mở file nào

| Muốn sửa | File |
|---|---|
| Số điện thoại, Zalo, địa chỉ, fanpage, tên miền, menu, nhãn menu (`badge`), đợt khai giảng, ưu đãi | `src/config.mjs` |
| Số điện thoại, Zalo: những chỗ nằm ngoài `config.mjs` | `src/data/seo.json` (mô tả trang Liên hệ); tờ rơi: hai chân trang trong `tools/to-roi/to-roi.html` và mã QR (lệnh ở mục Tờ rơi) |
| Địa chỉ | `src/config.mjs`: `STREET`, `address`, `mapEmbed`, `mapLink`; rồi `seo.json` và hai chân trang trong `tools/to-roi/to-roi.html`. Đổi phường, quận thì `grep -rn "Phú Nhuận" src` và sửa từng chỗ |
| Màu, bo góc, font | `src/styles/sang.css` (bản đang chạy), `tokens.css` (bản `vui`), `themes.css` (`xanh`, `co-dien`). Màu chủ đạo còn viết thẳng ở vài chỗ: `grep -rnE "2563EB|37, ?99, ?235" src tools` |
| Thêm một mục ở trang chủ | Tạo `src/components/home/<Tên>.astro` và `src/styles/home/<Tên>.css` (component tự import CSS của nó), chèn vào `src/pages/index.astro`. Mục chỉ dành cho bản mới thì gắn class `v2` |
| Giao diện mặc định | `theme` trong `src/config.mjs`; xem thử bằng `?theme=vui` |
| Bảng "tìm dòng sai" ở trang chủ | `src/data/bat-loi.js` |
| Đề thi thử | `src/data/thi-thu.js` |
| Câu đố nhanh lớp 6–9 (trang Thi thử) | `src/data/quiz.js` |
| Hỏi đáp | CMS hoặc `src/data/faq.json` |
| Tiêu đề, mô tả trên Google | CMS hoặc `src/data/seo.json` |
| Lịch khai giảng (trang Khóa học) | CMS hoặc `src/data/schedule.json`. `isSample: true` là lịch dự kiến, cột "Tình trạng" (`seats`) bị ẩn; cô chốt lịch thì đổi thành `false` |
| Ảnh, video, điểm thi, cảm nhận thật | CMS hoặc `src/data/media.json` |
| Chữ trang Khóa học, Về cô Nhung | `src/pages/khoa-hoc.astro`, `gioi-thieu.astro` |
| Buổi học dài bao lâu, mấy buổi một tuần | `faq.json`, `khoa-hoc.astro`, `components/home/Method.astro` (cây thước chia theo số phút), tờ rơi |
| Số năm dạy, tên học kỳ | `config.mjs`, rồi `seo.json` và tờ rơi vì hai chỗ này viết thẳng: `grep -rnE "8 năm|[Hh]ọc kỳ" src tools/to-roi` |
| Tờ rơi in giấy: học phí, giờ học, chữ | `tools/to-roi/to-roi.html`, xem mục Tờ rơi |
| Bài Cẩm nang | CMS hoặc `src/content/blog/`, xem dưới |
| Thêm trang mới | `src/pages/<ten>.astro` với `<Base page="<id>">`, thêm mục cùng `id` vào `seo.json` và `.pages.yml`, thêm vào `NAV` trong `config.mjs` |

Nhóm ảnh, video, điểm thi, cảm nhận chưa có dữ liệu thật thì **ẩn hẳn**; thêm vào là tự hiện. Nội dung mẫu (`media.demo.json`, bật bằng `showDemo: true`) chỉ để xem bố cục, không bật trên web thật vì ba mẹ dễ tưởng là điểm thật. Ảnh nhận file tải lên, link Google Drive (`drive:ID`, bật "Bất kỳ ai có đường liên kết") hoặc YouTube.

## Mục lục code

| Trang | Code (`src/pages/`) | Ghép từ |
|---|---|---|
| `/` | `index.astro` | `components/home/`: Hero, Ribbon (chỉ bản cũ), BatLoi, WhySmallClass, Subjects, Method, AiRoadmap, Support, Steps, Faq; cuối là `components/RegisterSection.astro` |
| `/gioi-thieu/` | `gioi-thieu.astro` | |
| `/khoa-hoc/` | `khoa-hoc.astro` | `schedule.json` |
| `/thi-thu/` | `thi-thu.astro` | `components/home/Quiz.astro`, `ExamBank.astro`, `scripts/thi-thu.js` |
| `/goc-hoc-tap/` danh sách bài, thành tích, thư viện | `goc-hoc-tap.astro` | `scripts/media.js` |
| `/cam-nang/<slug>/` | `cam-nang/[id].astro` | `src/content/blog/<slug>.md` |
| `/lien-he/` | `lien-he.astro` | `scripts/form.js` |
| `/admin/` lối vào CMS, báo cáo từ Sheet | `admin.astro` | |

```
src/config.mjs            thông tin chung, menu
src/content.config.js     các trường của bài Cẩm nang
src/layouts/Base.astro    <head>, SEO, đổi giao diện (?theme=)
src/components/           Header, Footer, PageHero, SectionHead, RegisterSection, FeatureVideo, Icon (Lucide), Logo; home/ là các mục
src/data/                 nội dung dạng danh sách
src/scripts/              main.js gọi từng module: nav, form, media, tabs, quiz, bat-loi…; trang Thi thử tự nạp thi-thu, viz3d (Three.js)
src/styles/               sang.css ghi đè bản gốc; home/<Tên>.css theo từng mục; responsive.css là breakpoint chung
public/assets/            v2/ ảnh bản đang chạy · blog/ ảnh bìa · media/ ảnh thật tải lên qua CMS
tools/                    bia-blog/ tạo ảnh bìa · to-roi/ tờ rơi in A5 hai mặt · nhan-vat/ ghép nhân vật bản cũ · pdf-sang-word/ PDF tài liệu ra file Word
scripts/deploy.sh         lệnh deploy
```

## Viết bài Cẩm nang
1. Tạo `src/content/blog/<slug>.md`. Bắt buộc: `title`, `description`, `date`, `subject` (Toán, KHTN, Thi vào 10, THPT, Ba mẹ hỏi), `readTime`, `cover` gồm `big`, `text`, `color` (red, green, blue; ảnh bìa lấy màu theo `subject`, không theo `color`). Tùy chọn: `seoTitle`, `seoDescription`, `image`, `draft`.
2. Ảnh bìa: `PW=<đường dẫn playwright-core> CHROME=<đường dẫn Chrome> node tools/bia-blog/tao-bia.cjs <slug>` (tự điền `image`), rồi `node tools/bia-blog/anh-nho.mjs` tạo bản nhỏ cho danh sách. Playwright cài riêng, không có trong `package.json`.
3. `npm run build`, xem thử, deploy.

## Tờ rơi (`tools/to-roi/`)
1. Sửa chữ hai mặt trong `to-roi.html`, màu và cỡ chữ trong `to-roi.css`.
2. Đổi số Zalo thì tạo lại mã QR: `uv run --with segno python -c "import segno; segno.make('https://zalo.me/<số>', micro=False).save('tools/to-roi/qr-zalo.svg', dark='#17203d', border=0, omitsize=True, xmldecl=False)"`
3. Xuất PDF (cần uv): `PW=<đường dẫn playwright-core> CHROME=<đường dẫn Chrome> node tools/to-roi/tao-pdf.cjs`. Bản `to-roi-A5-xen-3mm.pdf` gửi tiệm in, `to-roi-A5.pdf` để xem hoặc tự in.
4. In thử một tờ, quét QR bằng điện thoại rồi mới in nhiều.

## Đề thi thử (`src/data/thi-thu.js`)
Khóa: `toan-6` … `toan-12`, `khtn-6` … `khtn-9`, `khoa-hoc-10` … `khoa-hoc-12`. Mỗi đề 15 câu, mỗi lần thi bốc 10. Mỗi câu: `q` câu hỏi, `o` bốn đáp án, `a` vị trí đúng (0 = A), `e` lời giải ngắn, `h` gợi ý không lộ đáp án, `s` các bước giải, `viz` mô hình 3D (tùy chọn, vẽ ở `scripts/viz3d.js`, khung ở `viz-html.js`). Thêm lớp hoặc môn mới thì thêm nút chọn trong `src/pages/thi-thu.astro`.

## Trang quản trị (không cần code)
Vào https://app.pagescms.org, đăng nhập GitHub, chọn repo. Sửa được: Cẩm nang, ảnh · video · điểm thi · cảm nhận, hỏi đáp, lịch khai giảng, SEO. Bấm **Save** là ghi vào GitHub; sau đó `git pull && npm run deploy`.

## Hình nhân vật
- **Bản đang chạy** (`sang`): ảnh 3D ở `public/assets/v2/`, tạo bằng AI (Codex). Là nhân vật minh họa, không phải ảnh thật. Thêm dáng mới thì tạo bằng Codex theo đúng nhân vật đang có.
- **Bản cũ** (`vui`): cắt từ poster gốc (`co-nhung.webp`, `lop-hoc.webp`, `co-nhung-avatar.webp`) và ghép từ Open Peeps (CC0) bằng `tools/nhan-vat/tao-nhan-vat.js`. Màu nét `#17203D`, nền vàng `#FEC329` chấm bi `#FFE7A6`.
- Đừng tự vẽ SVG tay.

## Form đăng ký

Đăng ký được gửi về **Google Sheet** (miễn phí, không cần server), kèm email báo cho cô nếu muốn. Cài đặt 5 phút theo `integrations/google-sheets/HUONG-DAN.md`, rồi dán link vào `sheetEndpoint` trong `src/config.mjs`.

Khi chưa cài Sheet, form tự chuyển sang chế độ soạn sẵn tin nhắn và mở Zalo (hoặc SMS) của cô. Code ở `src/scripts/form.js`. Có ô ẩn chống spam.

## Tên miền riêng (chưa làm)

### 1. Cloudflare Pages (miễn phí, nhanh hơn ở Việt Nam)

1. Tạo tài khoản https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → chọn repo này.
2. Build command: `npm run build` · Output directory: `dist`.
3. Bấm Deploy. Web chạy tại `https://<tên-project>.pages.dev`. Từ đó, mỗi lần push lên GitHub là web tự cập nhật.

### 2. Tên miền và Google Search Console

1. Mua tên miền: `.com` khoảng 300–450k/năm (Cloudflare Registrar, Mắt Bão, PA Việt Nam…), `.vn` khoảng 650k năm đầu (nhà đăng ký trong nước). `.edu.vn` chỉ dành cho tổ chức giáo dục có giấy phép.
2. Cloudflare Pages → project → **Custom domains** → thêm tên miền, làm theo hướng dẫn trỏ DNS.
3. Sửa `url` trong `src/config.mjs` thành tên miền thật, push lên. Canonical, sitemap và ảnh chia sẻ sẽ dùng tên miền này.
4. Google Search Console → thêm trang web → chọn xác minh bằng **thẻ HTML** → copy phần `content="..."` vào ô **Mã xác minh Google Search Console** ở mục SEO trong trang quản trị (hoặc `gscVerification` trong `src/data/seo.json`) → lưu → bấm Xác minh.
5. Trong Search Console, gửi sitemap: `https://<tên-miền>/sitemap-index.xml`.

Đã có sẵn: sitemap tự động, `robots.txt`, canonical, ảnh chia sẻ Facebook/Zalo, dữ liệu có cấu trúc cho Google (thông tin lớp học, hỏi đáp, breadcrumb, bài viết).
