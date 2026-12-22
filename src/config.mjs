// Thông tin chung của lớp — sửa ở đây, cả web tự cập nhật.
const STREET = '71 Trương Quốc Dung';
export const SITE = {
  name: 'Lớp học luyện thi Hồng Nhung',
  description: 'Lớp Toán và Khoa học tự nhiên, tối đa 10 học sinh mỗi lớp, kèm 1-1 tận nhà. Luyện thi vào lớp 10 và tốt nghiệp THPT.',
  // Đổi thành tên miền thật khi mua. Bản đang chạy trên GitHub Pages không dùng dòng này: scripts/deploy.sh truyền SITE_URL.
  url: 'https://lop-hoc-hong-nhung.pages.dev',
  teacher: 'Lê Hồng Nhung',
  // Giao diện: 'sang' (bản mới: trắng sáng, bảng phấn, bạn Bot) | 'vui' (bản cũ: poster vàng đỏ) | 'xanh' | 'co-dien'
  // Mở web với ?theme=vui hoặc ?theme=sang thì có nút đổi qua lại (src/layouts/Base.astro), khách bình thường không thấy.
  theme: 'sang',
  term: 'Học kỳ 2', termFull: 'Học kỳ 2 · Khóa 2027', // đợt khai giảng đang nhận: đổi ở đây, thanh trên cùng, form và trang Khóa học tự cập nhật
  years: 8, // số năm kinh nghiệm giảng dạy của cô Nhung
  expert: 'Lê Trọng Nghĩa',
  expertYears: 10, // số năm kinh nghiệm AI của chuyên gia công nghệ
  phone: '0903064731',
  phoneText: '0903.064.731',
  zalo: 'https://zalo.me/0903064731',
  street: STREET,
  address: `${STREET}, P. Phú Nhuận, TP.HCM`, // đổi địa chỉ thì đổi cả mapEmbed, mapLink bên dưới và mô tả trong src/data/seo.json
  fanpageName: 'Lê Hồng Nhung',
  fanpageUrl: '', // dán link fanpage Facebook vào đây
  mapEmbed: 'https://maps.google.com/maps?q=71%20Tr%C6%B0%C6%A1ng%20Qu%E1%BB%91c%20Dung%2C%20Ph%C3%BA%20Nhu%E1%BA%ADn%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh&z=16&hl=vi&output=embed',
  mapLink: 'https://maps.google.com/?q=71+Tr%C6%B0%C6%A1ng+Qu%E1%BB%91c+Dung,+Ph%C3%BA+Nhu%E1%BA%ADn,+H%E1%BB%93+Ch%C3%AD+Minh',
  // Ưu đãi hiện sau khi thi thử (trang /thi-thu/). Đã chốt 12/2026: giảm 10%, mã THITHU10.
  offer: { text: 'Giảm 10% học phí tháng đầu khi đăng ký trong 7 ngày sau khi thi thử', code: 'THITHU10' },
  // Link Google Apps Script nhận đăng ký (xem integrations/google-sheets/HUONG-DAN.md).
  // Để trống: form sẽ soạn sẵn tin nhắn và mở Zalo.
  sheetEndpoint: '',
  // Tiêu đề, mô tả SEO từng trang và mã Google Search Console: xem src/data/seo.json
};

export const NAV = [
  { id: 'home', href: '/', label: 'Trang chủ' },
  { id: 'gioi-thieu', href: '/gioi-thieu/', label: 'Về cô Nhung' },
  { id: 'khoa-hoc', href: '/khoa-hoc/', label: 'Khóa học' },
  { id: 'thi-thu', href: '/thi-thu/', label: 'Thi thử', badge: 'Miễn phí' }, // badge: nhãn nổi bật, bỏ trống để tắt
  { id: 'goc-hoc-tap', href: '/goc-hoc-tap/', label: 'Góc học tập' },
  { id: 'lien-he', href: '/lien-he/', label: 'Liên hệ' },
];
