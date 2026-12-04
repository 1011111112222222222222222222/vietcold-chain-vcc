import prisma from '@/server/db';
import { Product } from '@/lib/products-data';

export function formatDbProductToFrontend(dbProd: any): Product {
  if (dbProd.data && typeof dbProd.data === 'object' && dbProd.data.title) {
    return dbProd.data as Product;
  }

  return {
    id: dbProd.id,
    slug: dbProd.slug,
    category: dbProd.category,
    title: {
      vi: dbProd.titleVi || '',
      en: dbProd.titleEn || dbProd.titleVi || '',
    },
    subtitle: {
      vi: dbProd.subtitleVi || dbProd.shortDescVi || '',
      en: dbProd.subtitleEn || dbProd.shortDescEn || dbProd.subtitleVi || '',
    },
    moisture: dbProd.specs?.moisture || dbProd.temperature || '',
    shelfLife: dbProd.specs?.shelfLife || {
      vi: dbProd.shelfLife || '24 tháng ở nhiệt độ -18°C',
      en: dbProd.shelfLife || '24 months at -18°C storage',
    },
    packaging: dbProd.specs?.packaging || {
      vi: dbProd.packaging || 'Bao bì tiêu chuẩn xuất khẩu',
      en: dbProd.packaging || 'Standard export packaging',
    },
    moq: dbProd.moq || '500 kg',
    storageTemp: dbProd.specs?.storageTemp || {
      vi: dbProd.temperature || 'Bảo quản âm sâu -18°C đến -25°C',
      en: dbProd.temperature || 'Keep deep frozen at -18°C to -25°C',
    },
    ingredients: dbProd.specs?.ingredients || {
      vi: '100% Nông sản tự nhiên tuyển chọn',
      en: '100% Selected Natural Produce',
    },
    techProcess: dbProd.specs?.techProcess || {
      vi: 'Công nghệ cấp đông IQF / Sấy thăng hoa chân không',
      en: 'IQF Freezing / Vacuum Freeze-Drying',
    },
    certifications: dbProd.specs?.certifications || ['FDA', 'HACCP', 'ISO 22000', 'HALAL'],
    images: {
      main: dbProd.images?.[0] || '/assets/images/products/product_mango_pic1.webp',
      detail: dbProd.images?.[1],
      pack: dbProd.images?.[2],
    },
    featured: Boolean(dbProd.isFeatured),
    retailPrice: dbProd.retailPrice || undefined,
    originalPrice: dbProd.retailOriginalPrice || undefined,
    retailUnit: dbProd.retailWeight || undefined,
    retailOptions: dbProd.specs?.options || undefined,
    highlights: dbProd.specs?.highlights || undefined,
    usageGuide: dbProd.specs?.usageGuide || undefined,
    description: dbProd.fullDescVi
      ? { vi: dbProd.fullDescVi, en: dbProd.fullDescEn || dbProd.fullDescVi }
      : undefined,
  };
}

export class ProductService {
  /**
   * Get list of products with optional category, retail filter, and search keyword
   */

static async getProducts(filters?: {
  category?: string;
  isRetail?: boolean;
  search?: string;
  isActive?: boolean;
}): Promise<Product[]> {
  const where: any = {};

  // Chỉ lọc trạng thái khi được truyền vào
  if (filters?.isActive !== undefined) {
    where.isActive = filters.isActive;
  }

  // Lọc sản phẩm bán lẻ
  if (filters?.isRetail !== undefined) {
    where.isRetail = filters.isRetail;
  }

  // Lọc danh mục
  if (filters?.category && filters.category !== 'all') {
    where.category = filters.category;
  }

  // Tìm kiếm
  if (filters?.search?.trim()) {
    const keyword = filters.search.trim();

    where.OR = [
      { titleVi: { contains: keyword, mode: 'insensitive' } },
      { titleEn: { contains: keyword, mode: 'insensitive' } },
      { subtitleVi: { contains: keyword, mode: 'insensitive' } },
      { subtitleEn: { contains: keyword, mode: 'insensitive' } },
    ];
  }

  // Kiểm tra số lượng trước khi lấy dữ liệu
  const total = await prisma.product.count({ where });

  console.log('[ProductService] Query:', {
    filters,
    where,
    total,
  });

  const dbProducts = await prisma.product.findMany({
    where,
    orderBy: [
      { sortOrder: 'asc' },
      { createdAt: 'desc' },
    ],
  });

  console.log('[ProductService] Products returned:', dbProducts.length);

  return dbProducts.map(formatDbProductToFrontend);
}


  /**
   * Get single product by id or slug
   */
  static async getProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
    const dbProduct = await prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
    });

    return dbProduct ? formatDbProductToFrontend(dbProduct) : null;
  }

  /**
   * Create or update product directly in PostgreSQL
   */
  static async upsertProduct(p: any) {
    const imagesList = Array.isArray(p.images)
      ? p.images
      : [p.images?.main, p.images?.detail, p.images?.pack].filter(Boolean);

    const titleVi = p.title?.vi || p.titleVi || 'Sản phẩm Vietcold Chain';
    const titleEn = p.title?.en || p.titleEn || titleVi;
    const subtitleVi = p.subtitle?.vi || p.subtitleVi || null;
    const subtitleEn = p.subtitle?.en || p.subtitleEn || null;

    return prisma.product.upsert({
      where: { id: p.id },
      update: {
        slug: p.slug,
        category: p.category,
        titleVi,
        titleEn,
        subtitleVi,
        subtitleEn,
        shortDescVi: subtitleVi || '',
        shortDescEn: subtitleEn || '',
        fullDescVi: p.description?.vi || p.fullDescVi || null,
        fullDescEn: p.description?.en || p.fullDescEn || null,
        moq: p.moq || null,
        shelfLife: typeof p.shelfLife === 'object' ? p.shelfLife?.vi : p.shelfLife || null,
        temperature: typeof p.storageTemp === 'object' ? p.storageTemp?.vi : p.temperature || null,
        packaging: typeof p.packaging === 'object' ? p.packaging?.vi : p.packaging || null,
        images: imagesList,
        isFeatured: Boolean(p.featured ?? p.isFeatured),
        isRetail: Boolean(p.isRetail || p.retailPrice),
        retailPrice: Number(p.retailPrice) || null,
        retailOriginalPrice: Number(p.originalPrice || p.retailOriginalPrice) || null,
        retailWeight: p.retailUnit || p.retailWeight || null,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
          highlights: p.highlights,
          usageGuide: p.usageGuide,
          options: p.retailOptions,
        },
        data: p,
      },
      create: {
        id: p.id,
        slug: p.slug,
        category: p.category,
        titleVi,
        titleEn,
        subtitleVi,
        subtitleEn,
        shortDescVi: subtitleVi || '',
        shortDescEn: subtitleEn || '',
        fullDescVi: p.description?.vi || p.fullDescVi || null,
        fullDescEn: p.description?.en || p.fullDescEn || null,
        moq: p.moq || null,
        shelfLife: typeof p.shelfLife === 'object' ? p.shelfLife?.vi : p.shelfLife || null,
        temperature: typeof p.storageTemp === 'object' ? p.storageTemp?.vi : p.temperature || null,
        packaging: typeof p.packaging === 'object' ? p.packaging?.vi : p.packaging || null,
        images: imagesList,
        isFeatured: Boolean(p.featured ?? p.isFeatured),
        isRetail: Boolean(p.isRetail || p.retailPrice),
        retailPrice: Number(p.retailPrice) || null,
        retailOriginalPrice: Number(p.originalPrice || p.retailOriginalPrice) || null,
        retailWeight: p.retailUnit || p.retailWeight || null,
        specs: {
          moisture: p.moisture,
          shelfLife: p.shelfLife,
          packaging: p.packaging,
          storageTemp: p.storageTemp,
          ingredients: p.ingredients,
          techProcess: p.techProcess,
          certifications: p.certifications,
          highlights: p.highlights,
          usageGuide: p.usageGuide,
          options: p.retailOptions,
        },
        data: p,
      },
    });
  }

  /**
   * Delete product directly from PostgreSQL
   */
  static async deleteProduct(id: string) {
    return prisma.product.delete({
      where: { id },
    });
  }
}
