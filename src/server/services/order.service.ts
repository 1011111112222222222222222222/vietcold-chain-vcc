import prisma from '@/server/db';
import { RfqOrderInput, RetailOrderInput, UpdateOrderStatusInput } from '@/server/validations/order.schema';

export class OrderService {
  /**
   * Helper to generate human-readable unique order code
   */
  private static generateOrderCode(prefix: 'RFQ' | 'RET'): string {
    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    return `VCC-${prefix}-${dateStr}-${randomSuffix}`;
  }

  /**
   * Create B2B Request For Quote (RFQ) order
   */
  static async createRfqOrder(data: RfqOrderInput, userId?: string) {
    const orderNumber = this.generateOrderCode('RFQ');

    // Honeypot check: If honeypot is populated, bot detected -> discard or simulate success
    if (data.honeypot && data.honeypot.trim().length > 0) {
      console.warn('Bot detected via honeypot:', data.customerEmail);
      return {
        id: 'bot-suppressed',
        orderNumber,
        status: 'pending',
      };
    }

    return prisma.$transaction(async (tx) => {
      // Only link userId if it exists in the `users` table (staff accounts live in `admin_accounts`)
      let validUserId: string | null = null;
      if (userId) {
        const existingUser = await tx.user.findUnique({ where: { id: userId }, select: { id: true } });
        if (existingUser) validUserId = existingUser.id;
      }

      // Only link productId if it exists in the `products` table (custom/CMS items still save titles)
      const candidateIds = Array.from(new Set(data.items.map((i) => i.productId).filter(Boolean))) as string[];
      const existingProducts = candidateIds.length
        ? await tx.product.findMany({ where: { id: { in: candidateIds } }, select: { id: true } })
        : [];
      const validProductIds = new Set(existingProducts.map((p) => p.id));

      const order = await tx.order.create({
        data: {
          orderNumber,
          orderType: 'B2B_RFQ',
          status: 'pending',
          customerName: data.customerName,
          customerEmail: data.customerEmail?.trim() || 'inquiry@vietcoldchain.vn',
          customerPhone: data.customerPhone,
          customerCompany: data.customerCompany || null,
          customerTaxId: data.customerTaxId || null,
          customerCountry: data.customerCountry || 'Vietnam',
          address: data.address || null,
          incoterms: data.incoterms || null,
          notes: data.notes || null,
          userId: validUserId,
          items: {
            create: data.items.map((item) => ({
              productId: item.productId && validProductIds.has(item.productId) ? item.productId : null,
              productTitleVi: item.productTitleVi,
              productTitleEn: item.productTitleEn,
              quantity: item.quantity,
              unit: item.unit || 'kg',
              packaging: item.packaging || 'bulk',
              customNotes: item.customNotes || null,
            })),
          },
        },
        include: {
          items: true,
        },
      });

      return order;
    });
  }

  /**
   * Create B2C Retail E-commerce order
   */
  static async createRetailOrder(data: RetailOrderInput, userId?: string) {
    const orderNumber = this.generateOrderCode('RET');

    return prisma.$transaction(async (tx) => {
      let validUserId: string | null = null;
      if (userId) {
        const existingUser = await tx.user.findUnique({ where: { id: userId }, select: { id: true } });
        if (existingUser) validUserId = existingUser.id;
      }

      const candidateIds = Array.from(new Set(data.items.map((i) => i.productId).filter(Boolean))) as string[];
      const existingProducts = candidateIds.length
        ? await tx.product.findMany({ where: { id: { in: candidateIds } }, select: { id: true } })
        : [];
      const validProductIds = new Set(existingProducts.map((p) => p.id));

      const order = await tx.order.create({
        data: {
          orderNumber,
          orderType: 'B2C_RETAIL',
          status: 'pending',
          customerName: data.customerName,
          customerPhone: data.customerPhone,
          customerEmail: data.customerEmail || '',
          address: data.address,
          notes: data.notes || null,
          subtotal: data.subtotal,
          shippingFee: data.shippingFee,
          discount: data.discount,
          total: data.total,
          paymentMethod: data.paymentMethod,
          paymentStatus: data.paymentMethod === 'cod' ? 'unpaid' : 'unpaid',
          userId: validUserId,
          items: {
            create: data.items.map((item) => ({
              productId: item.productId && validProductIds.has(item.productId) ? item.productId : null,
              productTitleVi: item.productTitleVi,
              productTitleEn: item.productTitleEn || '',
              optionLabel: item.optionLabel || null,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: {
          items: true,
        },
      });

      return order;
    });
  }

  /**
   * Get orders for Admin with filters and pagination
   */
  static async getOrders(params?: {
    orderType?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const page = params?.page || 1;
    const limit = params?.limit || 50;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (params?.orderType && params.orderType !== 'all') {
      where.orderType = params.orderType;
    }

    if (params?.status && params.status !== 'all') {
      where.status = params.status;
    }

    if (params?.search) {
      where.OR = [
        { orderNumber: { contains: params.search, mode: 'insensitive' } },
        { customerName: { contains: params.search, mode: 'insensitive' } },
        { customerEmail: { contains: params.search, mode: 'insensitive' } },
        { customerPhone: { contains: params.search, mode: 'insensitive' } },
        { customerCompany: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [orders, totalCount] = await Promise.all([
      prisma.order.findMany({
        where,
        include: { items: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return {
      orders,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
      },
    };
  }

  /**
   * Get single order by id
   */
  static async getOrderById(id: string) {
    return prisma.order.findUnique({
      where: { id },
      include: { items: true },
    });
  }

  /**
   * Update order status & sales notes
   */
  static async updateOrderStatus(idOrNumber: string, updates: UpdateOrderStatusInput) {
    const found = await prisma.order.findFirst({
      where: { OR: [{ id: idOrNumber }, { orderNumber: idOrNumber }] },
      select: { id: true },
    });
    if (!found) {
      throw new Error('ORDER_NOT_FOUND');
    }
    return prisma.order.update({
      where: { id: found.id },
      data: {
        status: updates.status,
        ...(updates.salesNotes !== undefined ? { salesNotes: updates.salesNotes } : {}),
        ...(updates.paymentStatus !== undefined ? { paymentStatus: updates.paymentStatus } : {}),
      },
      include: { items: true },
    });
  }

  /**
   * Get dashboard statistics
   */
  static async getStats() {
    const [totalOrders, pendingOrders, totalProducts, totalUsers] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({ where: { status: 'pending' } }),
      prisma.product.count(),
      prisma.user.count(),
    ]);

    const rfqCount = await prisma.order.count({ where: { orderType: 'B2B_RFQ' } });
    const retailCount = await prisma.order.count({ where: { orderType: 'B2C_RETAIL' } });

    return {
      totalOrders,
      pendingOrders,
      rfqCount,
      retailCount,
      totalProducts,
      totalUsers,
    };
  }
}
