import { z } from 'zod';

export const rfqOrderItemSchema = z.object({
  productId: z.string().optional(),
  productTitleVi: z.string().min(1, 'Tiêu đề sản phẩm tiếng Việt là bắt buộc'),
  productTitleEn: z.string().min(1, 'Tiêu đề sản phẩm tiếng Anh là bắt buộc'),
  quantity: z.number().int().positive('Số lượng phải lớn hơn 0'),
  unit: z.string().default('kg'),
  packaging: z.enum(['bulk', 'oem', 'sample']).default('bulk'),
  customNotes: z.string().optional(),
});

export const rfqOrderSchema = z.object({
  customerName: z.string().min(2, 'Họ tên tối thiểu 2 ký tự'),
  customerEmail: z.string().email('Email không đúng định dạng').optional().or(z.literal('')).default('inquiry@vietcoldchain.vn'),
  customerPhone: z.string().min(8, 'Số điện thoại tối thiểu 8 số'),
  customerCompany: z.string().optional(),
  customerTaxId: z.string().optional(),
  customerCountry: z.string().default('Vietnam'),
  address: z.string().optional(),
  incoterms: z.string().optional(),
  notes: z.string().optional(),
  honeypot: z.string().optional(), // Honeypot field for bot detection
  items: z.array(rfqOrderItemSchema).min(1, 'Đơn RFQ phải có ít nhất 1 sản phẩm'),
});

export const retailOrderItemSchema = z.object({
  productId: z.string().min(1),
  productTitleVi: z.string().min(1),
  productTitleEn: z.string().default(''),
  optionLabel: z.string().optional(),
  quantity: z.number().int().positive(),
  price: z.number().nonnegative(),
});

export const retailOrderSchema = z.object({
  customerName: z.string().min(2, 'Vui lòng nhập họ và tên'),
  customerPhone: z.string().min(8, 'Vui lòng nhập số điện thoại hợp lệ'),
  customerEmail: z.string().email().optional().or(z.literal('')),
  address: z.string().min(5, 'Vui lòng nhập địa chỉ giao hàng cụ thể'),
  notes: z.string().optional(),
  subtotal: z.number().nonnegative(),
  shippingFee: z.number().nonnegative().default(0),
  discount: z.number().nonnegative().default(0),
  total: z.number().nonnegative(),
  paymentMethod: z.enum(['cod', 'vietqr', 'shopee']).default('cod'),
  items: z.array(retailOrderItemSchema).min(1, 'Giỏ hàng không được rỗng'),
});

export const updateOrderStatusSchema = z.object({
  status: z.enum(['pending', 'contacting', 'quoted', 'closed', 'completed', 'cancelled']),
  salesNotes: z.string().optional(),
  paymentStatus: z.enum(['unpaid', 'paid', 'refunded']).optional(),
});

export type RfqOrderInput = z.infer<typeof rfqOrderSchema>;
export type RetailOrderInput = z.infer<typeof retailOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
