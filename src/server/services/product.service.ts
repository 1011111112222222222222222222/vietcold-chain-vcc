import prisma from '@/server/db';
import { ProductInput } from '@/server/validations/product.schema';

export class ProductService {
  /**
   * Get list of products with optional category, retail filter, and search keyword
   */
  static async getProducts(filters?: {
    category?: string;
    isRetail?: boolean;
    search?: string;
    isActive?: boolean;
  }) {
    const where: any = {};

    if (filters?.isActive !== undefined) {
      where.isActive = filters.isActive;
    }

    if (filters?.isRetail !== undefined) {
      where.isRetail = filters.isRetail;
    }

    if (filters?.category && filters.category !== 'all') {
      where.category = filters.category;
    }

    if (filters?.search) {
      where.OR = [
        { titleVi: { contains: filters.search, mode: 'insensitive' } },
        { titleEn: { contains: filters.search, mode: 'insensitive' } },
        { subtitleVi: { contains: filters.search, mode: 'insensitive' } },
        { subtitleEn: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    return prisma.product.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  /**
   * Get single product by id or slug
   */
  static async getProductByIdOrSlug(idOrSlug: string) {
    return prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
    });
  }

  /**
   * Create or update product
   */
  static async upsertProduct(data: ProductInput) {
    const { id, ...rest } = data;
    return prisma.product.upsert({
      where: { id },
      update: { ...rest },
      create: { id, ...rest },
    });
  }

  /**
   * Delete product
   */
  static async deleteProduct(id: string) {
    return prisma.product.delete({
      where: { id },
    });
  }
}
