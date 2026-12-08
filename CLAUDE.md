# Lớp học luyện thi Hồng Nhung — website

Static marketing site for a small tutoring class (Toán & Khoa học tự nhiên, max 10 students/class) at 71 Trương Quốc Dung, Phú Nhuận, TP.HCM. Teacher: cô Lê Hồng Nhung. Tech/AI expert: Lê Trọng Nghĩa. Hotline/Zalo 0903.064.731. Audience: parents ("ba mẹ") and students lớp 6–12. All copy is Vietnamese.

## Stack
Plain HTML/CSS/JS, no build step, hosted on GitHub Pages. Open `index.html` directly or serve the folder.

| File | Role |
|---|---|
| `index.html` | Landing page (hero, 01–08 sections, quiz, registration form) |
| `gioi-thieu.html` `khoa-hoc.html` `thanh-tich.html` `thu-vien.html` `lien-he.html` | Inner pages |
| `layout.js` | **Shared header, top bar, footer, CTA band, mobile action bar** — injected into every page. Edit nav/contact info here only. Each page sets `<body data-page="...">`. |
| `script.js` | Menu, scroll reveal, quiz, form → Zalo/SMS, course tabs, media rendering, lightbox |
| `styles.css` | All styles. Tokens in `:root` (cream `--bg`, navy `--ink`, brand red `--red #E1272C`, `--yellow`, `--blue`, `--green`) |
| `assets/data/media.js` | **Photos, videos, exam scores, reviews.** Empty arrays → pages show "Sắp cập nhật" frames. Supports local files (`assets/media/...`), Google Drive (`drive:FILE_ID`, file must be shared "anyone with link"), YouTube links. |
| `assets/logo.svg` | Redrawn vector logo (fixed the old JPEG: H/N joint notch, pencil below baseline). `logo-1024.png`, `logo-full.png` are exports. |
| `assets/og.jpg` | Social share image. `co-nhung.webp`, `lop-hoc.webp` are crops of the brand poster illustration. |

## Rules for edits
- Font: Be Vietnam Pro (+ Pangolin for handwritten accents). Keep the poster look: cream bg, navy, red, yellow, dot patterns, thick navy outlines on hero cards.
- No fabricated testimonials, scores, years of experience or degrees. Real ones go in `media.js` only with student/parent consent. Mock UI cards (AI report, Zalo chat) are labeled "Minh họa".
- The registration form has no backend: it builds a message, copies it and opens Zalo (or SMS). If a backend/Google Form is added later, change the submit handler in `script.js`.
- Respect `prefers-reduced-motion`; keep focus styles; mobile action bar shows ≤900px.

## Open items (need real info from cô Nhung)
- Fanpage URL (footer shows the name only, no link).
- Teacher credentials/experience, real photos & videos, exam results, parent reviews → `media.js` / `gioi-thieu.html`.
- Confirm business details written as defaults: free entry test + 1 free trial lesson, 90-minute lessons, monthly reports, evening Zalo Q&A, make-up support for excused absences, grades/subjects offered (Toán 6–12, KHTN 6–9, Lý·Hóa·Sinh 10–12).
- Lịch học cụ thể and học phí are intentionally "liên hệ".

## Checking work
Screenshots: Playwright (`npx playwright`), desktop 1440 and mobile 390 widths; verify no horizontal overflow and no console errors.
