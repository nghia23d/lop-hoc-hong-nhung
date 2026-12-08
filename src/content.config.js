import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Mỗi bài viết Cẩm nang là 1 file .md trong src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    subject: z.string(),              // VD: Toán, KHTN, Thi vào 10
    readTime: z.string(),             // VD: 5 phút đọc
    cover: z.object({
      big: z.string(),                // chữ to trên ảnh bìa, VD: "5"
      text: z.string(),               // dòng nhỏ, VD: "lỗi mất điểm oan"
      color: z.enum(['red', 'green', 'blue']).default('red'),
    }),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
