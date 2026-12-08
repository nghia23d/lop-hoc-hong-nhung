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
    │   ├── Header.astro, Footer.astro, SectionHead.astro, RegisterSection.astro
    │   └── home/           Từng section của trang chủ (Hero, Method, AiRoadmap, Quiz, Faq…)
    ├── pages/              Mỗi file = một trang (gioi-thieu.astro → /gioi-thieu/)
    │   ├── cam-nang/       Danh sách bài viết + trang chi tiết bài
    │   └── admin.astro     Hướng dẫn vào trang quản trị (/admin/)
    ├── content/blog/       ★ Bài viết Cẩm nang, mỗi bài 1 file .md
    ├── data/
    │   ├── media.json      ★ Ảnh, video, bảng vàng điểm thi, cảm nhận
    │   ├── faq.js          ★ Câu hỏi thường gặp
    │   └── quiz.js         Câu hỏi “Thử sức 30 giây”
    ├── scripts/            JS chia theo chức năng: menu, quiz, form, ảnh/video, tab, hiệu ứng
    └── styles/             CSS chia theo khu vực: tokens (màu), base, layout, home, pages, blog, responsive
```

★ = file hay sửa nhất.

## 3. Muốn sửa gì thì mở file nào

| Muốn sửa | File |
|---|---|
| Số điện thoại, Zalo, địa chỉ, link fanpage, tên miền, menu | `src/config.mjs` |
| Màu thương hiệu, bo góc, font | `src/styles/tokens.css` |
| Nội dung một section trang chủ | `src/components/home/<Tên>.astro` |
| Câu hỏi thường gặp | `src/data/faq.js` |
| Câu hỏi thử sức | `src/data/quiz.js` |
| Ảnh, video, điểm thi, cảm nhận | Trang quản trị, hoặc `src/data/media.json` |
| Viết bài Cẩm nang | Trang quản trị, hoặc thêm file `.md` vào `src/content/blog/` |
| Thêm trang mới | Tạo `src/pages/ten-trang.astro`, thêm vào `NAV` trong `src/config.mjs` |

Ô ảnh/video chưa có dữ liệu sẽ tự hiện khung “Sắp cập nhật”. Ảnh có thể là file tải lên, link Google Drive (dạng `drive:ID`, file phải bật “Bất kỳ ai có đường liên kết”) hoặc link YouTube.

## 4. Trang quản trị (không cần code)

Dùng [Pages CMS](https://pagescms.org), miễn phí, đăng nhập bằng GitHub:

1. Vào https://app.pagescms.org, đăng nhập GitHub, cài Pages CMS cho repo này.
2. Chọn **Cẩm nang** để viết bài, hoặc **Ảnh · Video · Điểm thi · Cảm nhận** để cập nhật.
3. Bấm **Save**. Thay đổi được ghi vào GitHub, Cloudflare Pages tự build lại sau 1–2 phút.

Trên web có trang `/admin/` hướng dẫn nhanh (đã ẩn khỏi Google).

## 5. Đưa web lên mạng: Cloudflare Pages (miễn phí)

1. Tạo tài khoản https://dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → chọn repo này.
2. Build command: `npm run build` · Output directory: `dist`.
3. Bấm Deploy. Web chạy tại `https://<tên-project>.pages.dev`. Từ đó, mỗi lần push lên GitHub là web tự cập nhật.

Lý do chọn Cloudflare Pages: miễn phí, CDN nhanh ở Việt Nam, SSL và tên miền riêng miễn phí, repo được để private.

## 6. Tên miền + Google Search Console

1. Mua tên miền: `.com` khoảng 300–450k/năm (Cloudflare Registrar, Mắt Bão, PA Việt Nam…), `.vn` khoảng 650k năm đầu (nhà đăng ký trong nước). `.edu.vn` chỉ dành cho tổ chức giáo dục có giấy phép.
2. Cloudflare Pages → project → **Custom domains** → thêm tên miền, làm theo hướng dẫn trỏ DNS.
3. Sửa `url` trong `src/config.mjs` thành tên miền thật, push lên. Canonical, sitemap và ảnh chia sẻ sẽ dùng tên miền này.
4. Google Search Console → thêm property → chọn xác minh bằng **thẻ HTML** → copy phần `content="..."` vào `gscVerification` trong `src/config.mjs` → push → bấm Xác minh.
5. Trong Search Console, gửi sitemap: `https://<tên-miền>/sitemap-index.xml`.

Đã có sẵn: sitemap tự động, `robots.txt`, canonical, Open Graph (ảnh chia sẻ Facebook/Zalo), dữ liệu có cấu trúc (EducationalOrganization, FAQPage).

## 7. Form đăng ký

Hiện tại form **không cần server**: soạn sẵn tin nhắn, sao chép rồi mở Zalo của cô (hoặc mở SMS). Code ở `src/scripts/form.js`.

Khi muốn lưu danh sách đăng ký (vẫn miễn phí, không VPS): dùng **Cloudflare Pages Functions + D1** (database của Cloudflare) và gửi thông báo qua Telegram bot hoặc email. Cách nhanh hơn: Google Sheets + Apps Script.

## 8. Công nghệ sử dụng

| Thành phần | Công nghệ | Ghi chú |
|---|---|---|
| Khung web | [Astro](https://astro.build) 7 | Build ra HTML tĩnh, tải nhanh, tốt cho SEO |
| Giao diện | HTML + CSS thuần, chia file theo khu vực | Không dùng framework CSS, không phụ thuộc thư viện ngoài |
| Tương tác | JavaScript thuần (ES modules) | Menu, quiz, form, thư viện ảnh, lightbox, hiệu ứng |
| Font | Be Vietnam Pro, Pangolin (Google Fonts) | Hỗ trợ tiếng Việt đầy đủ |
| Bài viết | Astro Content Collections (Markdown) | Mỗi bài 1 file `.md`, có kiểm tra dữ liệu |
| Quản trị nội dung | Pages CMS | Sửa trên web, lưu thẳng vào GitHub |
| SEO | @astrojs/sitemap, robots.txt, canonical, Open Graph, JSON-LD | Sẵn sàng cho Google Search Console |
| Lưu trữ code | GitHub | |
| Hosting đề xuất | Cloudflare Pages | Miễn phí, tự build khi push |
| Bản đồ | Google Maps embed | Không cần API key |
| Logo | SVG vẽ lại | `public/assets/logo.svg`, có bản PNG 1024px |

Khả năng tiếp cận: có link “bỏ qua đến nội dung”, focus rõ ràng, tôn trọng chế độ giảm chuyển động (`prefers-reduced-motion`), kích thước chạm đủ lớn trên điện thoại.

## 9. Việc cần làm tiếp

- [ ] Link fanpage Facebook → `fanpageUrl` trong `src/config.mjs`
- [ ] Ảnh thật của cô, lớp học, video, bảng điểm, cảm nhận (qua trang quản trị)
- [ ] Xác nhận các chi tiết đang ghi mặc định: kiểm tra đầu vào + học thử 1 buổi miễn phí, buổi học 90 phút, báo cáo hằng tháng, hỏi bài Zalo buổi tối, khu vực nhận kèm 1-1
- [ ] Mua tên miền, kết nối Cloudflare Pages, Google Search Console (mục 5–6)
- [ ] (Tùy chọn) Lưu form đăng ký vào D1 + báo Telegram (mục 7)
