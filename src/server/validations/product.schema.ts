import { z } from 'zod';

export const productSchema = z.object({
  id: z.string().min(1, 'ID sản phẩm không được để trống'),
  slug: z.string().min(1, 'Slug không được để trống'),
  category: z.string().min(1, 'Danh mục không được để trống'),
  titleVi: z.string().min(2, 'Tên tiếng Việt bắt buộc'),
  titleEn: z.string().min(2, 'Tên tiếng Anh bắt buộc'),
  subtitleVi: z.string().optional(),
  subtitleEn: z.string().optional(),
  badgeVi: z.string().optional(),
  badgeEn: z.string().optional(),
  shortDescVi: z.string().default(''),
  shortDescEn: z.string().default(''),
  fullDescVi: z.string().optional(),
  fullDescEn: z.string().optional(),
  moq: z.string().optional(),
  shelfLife: z.string().optional(),
  temperature: z.string().optional(),
  packaging: z.string().optional(),
  images: z.array(z.string()).default([]),
  isRetail: z.boolean().default(false),
  retailPrice: z.number().optional(),
  retailOriginalPrice: z.number().optional(),
  retailStock: z.number().int().optional(),
  retailWeight: z.string().optional(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  specs: z.any().optional(),
});

export type ProductInput = z.infer<typeof productSchema>;
