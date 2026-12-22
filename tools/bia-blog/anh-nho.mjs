// Tạo bản nhỏ 640px (-nho.webp) của ảnh bìa bài viết cho danh sách ở Góc học tập. Chạy: node tools/bia-blog/anh-nho.mjs
import { readdirSync } from 'node:fs';
import sharp from 'sharp';

const D = new URL('../../public/assets/blog/', import.meta.url).pathname;
await Promise.all(readdirSync(D).filter((f) => /\.(jpe?g|png|webp)$/.test(f) && !f.includes('-nho.')).map((f) =>
  sharp(D + f).resize(640).webp({ quality: 78 }).toFile(D + f.replace(/\.\w+$/, '-nho.webp'))));
