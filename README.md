# Website Lớp học luyện thi Hồng Nhung

Website giới thiệu lớp Toán & Khoa học tự nhiên của cô Lê Hồng Nhung (8 năm giảng dạy) tại 71 Trương Quốc Dung, Phú Nhuận, TP.HCM. Có hai hình thức học: lớp nhóm nhỏ tối đa 10 học sinh và kèm 1-1 tận nhà. Phần ứng dụng AI do chuyên gia công nghệ Lê Trọng Nghĩa phụ trách.

Web là **web tĩnh**: không cần VPS, không cần server riêng, host miễn phí. Chi phí duy nhất là tên miền.

---

## 1. Chạy trên máy

Yêu cầu: Node.js 20 trở lên.

```bash
npm install        # cài lần đầu
npm run dev        # chạy thử tại http://localhost:4321 (sửa file là trang tự cập nhật)
npm run build      # build ra thư mục dist/ (đây là bản đưa lên mạng)
npm run preview    # xem thử bản build
```

## 2. Cấu trúc thư mục

```
├── astro.config.mjs        Cấu hình Astro + sitemap
├── .pages.yml              Cấu hình trang quản trị (Pages CMS)
├── public/                 File tĩnh, giữ nguyên đường dẫn khi build
│   └── assets/             Logo, ảnh chia sẻ (og.jpg), ảnh minh họa
│       └── media/          Ảnh/video thật của lớp (tải lên qua trang quản trị)
└── src/
    ├── config.mjs          ★ Thông tin chung: tên miền, SĐT, Zalo, địa chỉ, menu, số năm kinh nghiệm
    ├── layouts/Base.astro  Khung HTML chung: <head>, SEO, header, footer
    ├── components/
    │   ├── Header.astro, Footer.astro, SectionHead.astro, PageHero.astro, RegisterSection.astro
    │   └── home/           Từng section của trang chủ (Hero, BatLoi, Method, AiRoadmap, Faq…)
    ├── pages/              Mỗi file = một trang (gioi-thieu.astro → /gioi-thieu/)
    │   ├── cam-nang/       Danh sách bài viết + trang chi tiết bài
    │   └── admin.astro     Hướng dẫn vào trang quản trị (/admin/)
    ├── content/blog/       ★ Bài viết Cẩm nang, mỗi bài 1 file .md
    ├── data/
    │   ├── seo.json        ★ Tiêu đề, mô tả Google từng trang, ảnh chia sẻ, mã Search Console
    │   ├── faq.json        ★ Câu hỏi thường gặp (mục Hỏi đáp)
    │   ├── media.json      ★ Ảnh, video, bảng vàng điểm thi, cảm nhận
    │   ├── schedule.json   ★ Lịch khai giảng
    │   ├── media.demo.json Nội dung mẫu (có nhãn “Mẫu minh họa”) khi chưa có ảnh thật
    │   ├── bat-loi.js      ★ Bảng “tìm dòng sai” ở trang chủ
    │   └── quiz.js         Câu đố nhanh theo lớp 6–9 (trang Thi thử)
    ├── scripts/            JS chia theo chức năng: menu, quiz, form, ảnh/video, tab, hiệu ứng
    └── styles/             CSS chia theo khu vực: tokens (màu), base, layout, home, pages, blog, responsive
```

★ = file hay sửa nhất.

## 3. Muốn sửa gì thì mở file nào

| Muốn sửa | File |
|---|---|
| Số điện thoại, Zalo, địa chỉ, link fanpage, tên miền, menu | `src/config.mjs` |
| Giao diện (`sang` là mặc định; `vui` là bản cũ; `xanh`, `co-dien` là hai bản học thuật) | `theme` trong `src/config.mjs`; xem thử bằng `?theme=vui`. Mở bằng link này thì nút đổi giao diện mới hiện, khách vào bình thường không thấy |
| Màu thương hiệu, bo góc, font | `src/styles/sang.css` (bản đang dùng), `src/styles/tokens.css` (bản `vui`), `src/styles/themes.css` (2 bản học thuật) |
| Nội dung một section trang chủ | `src/components/home/<Tên>.astro` |
| Câu hỏi thường gặp | Trang quản trị, hoặc `src/data/faq.json` |
| Tiêu đề, mô tả trên Google (SEO) | Trang quản trị, hoặc `src/data/seo.json` |
| SEO riêng cho bài viết | Trường `seoTitle`, `seoDescription`, `image` trong bài |
| Bảng “tìm dòng sai” ở trang chủ | `src/data/bat-loi.js` (đề, các dòng, dòng sai, cách sửa, chỗ hổng) |
| Câu đố nhanh lớp 6–9 ở trang Thi thử | `src/data/quiz.js` |
| Lịch khai giảng (trang Khóa học) | Trang quản trị, hoặc `src/data/schedule.json` |
| Nội dung mẫu khi chưa có ảnh thật | `src/data/media.demo.json` (đang tắt; bật bằng `showDemo: true` trong `media.json`) |
| Ảnh, video, điểm thi, cảm nhận | Trang quản trị, hoặc `src/data/media.json` |
| Bộ đề Thi thử (Toán, KHTN lớp 6–12; gợi ý, lời giải từng bước, mô hình 3D) | `src/data/thi-thu.js`; ưu đãi sau khi thi: `offer` trong `src/config.mjs` |
| Viết bài Cẩm nang | Trang quản trị, hoặc thêm file `.md` vào `src/content/blog/`; thêm ảnh bìa xong chạy `node tools/bia-blog/anh-nho.mjs` để có bản nhỏ cho danh sách bài |
| Thêm trang mới | Tạo `src/pages/ten-trang.astro`, thêm vào `NAV` trong `src/config.mjs` |
| Nhãn nổi bật trên menu (vd “Miễn phí” ở Thi thử) | Trường `badge` của mục đó trong `NAV`, xóa đi để tắt |

Nhóm ảnh/video/điểm thi/cảm nhận nào chưa có dữ liệu thật thì **ẩn hẳn** (kể cả tab Thành tích, Thư viện ở Góc học tập); thêm dữ liệu thật vào là nhóm đó tự hiện. Nội dung mẫu chỉ để xem thử bố cục, đừng bật trên web thật vì ba mẹ dễ tưởng là điểm thật. Ảnh có thể là file tải lên, link Google Drive (dạng `drive:ID`, file phải bật “Bất kỳ ai có đường liên kết”) hoặc link YouTube.

## 4. Trang quản trị (không cần code)

Dùng [Pages CMS](https://pagescms.org), miễn phí, đăng nhập bằng GitHub:

1. Vào https://app.pagescms.org, đăng nhập GitHub, cài Pages CMS cho repo này.
2. Chọn mục cần sửa: **Cẩm nang** (viết bài, có ô SEO riêng), **Ảnh · Video · Điểm thi · Cảm nhận**, **Hỏi đáp**, **SEO** (tiêu đề và mô tả trên Google của từng trang).
3. Bấm **Save**. Thay đổi được ghi vào GitHub, Cloudflare Pages tự build lại sau 1–2 phút.

Trên web có trang `/admin/` hướng dẫn nhanh (đã ẩn khỏi Google).

## 5. Đưa web lên mạng

### Đang chạy: GitHub Pages (miễn phí)

Web đang chạy tại **https://nghia23d.github.io/lop-hoc-hong-nhung/**.

Cập nhật web: sửa xong, chạy `npm run deploy`. Lệnh này build và đẩy bản web lên nhánh `gh-pages`, khoảng 1 phút sau web đổi. (Code vẫn push lên `main` như bình thường để lưu lại.)

Ghi chú: tài khoản GitHub hiện bị khóa GitHub Actions do vấn đề thanh toán, nên workflow `.github/workflows/deploy.yml` chỉ để chạy tay. Khi xử lý xong thanh toán ở github.com/settings/billing, có thể bật lại tự deploy khi push (hướng dẫn trong file workflow). Nội dung sửa qua trang quản trị cũng cần chạy `npm run deploy` (hoặc bật lại Actions) thì web mới cập nhật.

Vì web nằm trong thư mục con `/lop-hoc-hong-nhung/`, workflow truyền `SITE_URL` và `BASE_PATH` khi build; `astro.config.mjs` tự gắn tiền tố này vào mọi đường dẫn. Khi chuyển sang tên miền riêng thì không cần làm gì thêm.

### Khi có tên miền: Cloudflare Pages (miễn phí, nhanh hơn ở Việt Nam)

1. Tạo tài khoản https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → chọn repo này.
2. Build command: `npm run build` · Output directory: `dist`.
3. Bấm Deploy. Web chạy tại `https://<tên-project>.pages.dev`. Từ đó, mỗi lần push lên GitHub là web tự cập nhật.

Lý do chọn Cloudflare Pages: miễn phí, CDN nhanh ở Việt Nam, SSL và tên miền riêng miễn phí, repo được để private.

## 6. Tên miền + Google Search Console

1. Mua tên miền: `.com` khoảng 300–450k/năm (Cloudflare Registrar, Mắt Bão, PA Việt Nam…), `.vn` khoảng 650k năm đầu (nhà đăng ký trong nước). `.edu.vn` chỉ dành cho tổ chức giáo dục có giấy phép.
2. Cloudflare Pages → project → **Custom domains** → thêm tên miền, làm theo hướng dẫn trỏ DNS.
3. Sửa `url` trong `src/config.mjs` thành tên miền thật, push lên. Canonical, sitemap và ảnh chia sẻ sẽ dùng tên miền này.
4. Google Search Console → thêm trang web → chọn xác minh bằng **thẻ HTML** → copy phần `content="..."` vào ô **Mã xác minh Google Search Console** ở mục SEO trong trang quản trị (hoặc `gscVerification` trong `src/data/seo.json`) → lưu → bấm Xác minh.
5. Trong Search Console, gửi sitemap: `https://<tên-miền>/sitemap-index.xml`.

Đã có sẵn: sitemap tự động, `robots.txt`, canonical, ảnh chia sẻ Facebook/Zalo, dữ liệu có cấu trúc cho Google (thông tin lớp học, hỏi đáp, breadcrumb, bài viết).

## 7. Form đăng ký

Đăng ký được gửi về **Google Sheet** (miễn phí, không cần server), kèm email báo cho cô nếu muốn. Cài đặt 5 phút theo `integrations/google-sheets/HUONG-DAN.md`, rồi dán link vào `sheetEndpoint` trong `src/config.mjs`.

Khi chưa cài Sheet, form tự chuyển sang chế độ soạn sẵn tin nhắn và mở Zalo (hoặc SMS) của cô. Code ở `src/scripts/form.js`. Có ô ẩn chống spam.

Sau này nếu cần quản lý học sinh, tiến độ học tập: Cloudflare Pages Functions + D1 (vẫn miễn phí, không VPS).

## 8. Công nghệ sử dụng

| Thành phần | Công nghệ | Ghi chú |
|---|---|---|
| Khung web | [Astro](https://astro.build) 7 | Build ra HTML tĩnh, tải nhanh, tốt cho SEO |
| Giao diện | HTML + CSS thuần, chia file theo khu vực | Không dùng framework CSS, không phụ thuộc thư viện ngoài |
| Tương tác | JavaScript thuần (ES modules) | Menu, bảng tìm dòng sai, câu đố, form, thư viện ảnh, lightbox, hiệu ứng |
| Nhận đăng ký | Google Sheets + Apps Script | Miễn phí, có email báo, dự phòng mở Zalo |
| Font | Be Vietnam Pro, Baloo 2, Pangolin (tự host qua Fontsource) | Hỗ trợ tiếng Việt đầy đủ, không phụ thuộc Google Fonts |
| Bài viết | Astro Content Collections (Markdown) | Mỗi bài 1 file `.md`, có kiểm tra dữ liệu |
| Quản trị nội dung | Pages CMS | Sửa trên web, lưu thẳng vào GitHub |
| SEO | @astrojs/sitemap, robots.txt, canonical, Open Graph, JSON-LD (tổ chức giáo dục, hỏi đáp, breadcrumb, bài viết) | Chỉnh trong trang quản trị, sẵn sàng cho Google Search Console |
| Lưu trữ code | GitHub | |
| Hosting | GitHub Pages (hiện tại) · Cloudflare Pages (khi có tên miền) | Miễn phí, tự build khi push |
| Video giới thiệu mẫu | HyperFrames (HTML → video) | `public/assets/demo/gioi-thieu.mp4` |
| Bản đồ | Google Maps embed | Không cần API key |
| Nhân vật minh họa | Open Peeps (Pablo Stanley, miễn phí bản quyền CC0), ghép qua thư viện react-peeps | Cùng nét với poster: cô Nhung đứng giảng, anh Nghĩa |
| Logo | SVG vẽ lại | `public/assets/logo.svg`, có bản PNG 1024px |

Khả năng tiếp cận: có link “bỏ qua đến nội dung”, focus rõ ràng, tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`), kích thước chạm đủ lớn trên điện thoại.

## 9. Việc cần làm tiếp

Danh sách đầy đủ và ý tưởng nội dung: `docs/Y-TUONG-NOI-DUNG.md`.


- [ ] Link fanpage Facebook → `fanpageUrl` trong `src/config.mjs`
- [ ] Ảnh thật của cô, lớp học, video, bảng điểm, cảm nhận (qua trang quản trị)
- [ ] Cài Google Sheet nhận đăng ký (mục 7)
- [ ] Xác nhận các chi tiết đang ghi mặc định: kiểm tra đầu vào + học thử 1 buổi miễn phí, buổi học 90 phút, báo cáo hằng tháng, hỏi bài Zalo buổi tối, khu vực nhận kèm 1-1
- [ ] Mua tên miền, kết nối Cloudflare Pages, Google Search Console (mục 5–6)
- [ ] Bằng cấp, quá trình giảng dạy của cô (trang Về cô Nhung)
