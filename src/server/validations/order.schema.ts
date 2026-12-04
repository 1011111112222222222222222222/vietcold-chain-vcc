import { z } from 'zod';
import {
  isDisposableEmail,
  detectSpamOrMaliciousText,
  isBotFormFillSpeed,
} from '../../lib/anti-spam';

const safeTextRefinement = (val?: string) => {
  if (!val) return true;
  return !detectSpamOrMaliciousText(val).isSpam;
};

const nonDisposableEmailRefinement = (email?: string) => {
  if (!email) return true;
  return !isDisposableEmail(email);
};

const emptyHoneypotRefinement = (hp?: string) => {
  return !hp || hp.trim().length === 0;
};

const humanFormSpeedRefinement = (loadedAt?: number) => {
  if (loadedAt === undefined || loadedAt === null) return true;
  return !isBotFormFillSpeed(loadedAt);
};

export const rfqOrderItemSchema = z.object({
  productId: z.string().optional(),
  productTitleVi: z
    .string()
    .min(1, 'Tiêu đề sản phẩm tiếng Việt là bắt buộc')
    .max(300)
    .refine(safeTextRefinement, 'Tiêu đề sản phẩm chứa nội dung không hợp lệ'),
  productTitleEn: z
    .string()
    .min(1, 'Tiêu đề sản phẩm tiếng Anh là bắt buộc')
    .max(300)
    .refine(safeTextRefinement, 'Tiêu đề sản phẩm chứa nội dung không hợp lệ'),
  quantity: z.number().int().positive('Số lượng phải lớn hơn 0').max(1_000_000),
  unit: z.string().max(30).default('kg'),
  packaging: z.enum(['bulk', 'oem', 'sample']).default('bulk'),
  customNotes: z
    .string()
    .max(1500)
    .optional()
    .refine(safeTextRefinement, 'Ghi chú chứa đường dẫn lạ hoặc từ khóa bị chặn'),
});

export const rfqOrderSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Họ tên tối thiểu 2 ký tự')
    .max(150)
    .refine(safeTextRefinement, 'Họ tên không hợp lệ'),
  customerEmail: z
    .string()
    .email('Email không đúng định dạng')
    .optional()
    .or(z.literal(''))
    .default('inquiry@vietcoldchain.vn')
    .refine(
      nonDisposableEmailRefinement,
      'Hệ thống không chấp nhận email ảo tạm thời (Disposable Email)'
    ),
  customerPhone: z.string().min(8, 'Số điện thoại tối thiểu 8 số').max(25),
  customerCompany: z
    .string()
    .max(200)
    .optional()
    .refine(safeTextRefinement, 'Tên công ty chứa nội dung không hợp lệ'),
  customerTaxId: z.string().max(50).optional(),
  customerCountry: z.string().max(100).default('Vietnam'),
  address: z
    .string()
    .max(500)
    .optional()
    .refine(safeTextRefinement, 'Địa chỉ chứa nội dung không hợp lệ'),
  incoterms: z.string().max(50).optional(),
  notes: z
    .string()
    .max(2500)
    .optional()
    .refine(
      safeTextRefinement,
      'Nội dung chứa quá nhiều đường link lạ hoặc từ khóa spam bị chặn'
    ),
  honeypot: z
    .string()
    .optional()
    .refine(emptyHoneypotRefinement, 'Phát hiện Bot tự động (Honeypot triggered)'),
  formLoadedAt: z
    .number()
    .optional()
    .refine(
      humanFormSpeedRefinement,
      'Thời gian điền biểu mẫu quá nhanh bất thường (< 1.2 giây)'
    ),
  captchaToken: z.string().optional(),
  items: z.array(rfqOrderItemSchema).min(1, 'Đơn RFQ phải có ít nhất 1 sản phẩm').max(100),
});

export const retailOrderItemSchema = z.object({
  productId: z.string().min(1).max(100),
  productTitleVi: z.string().min(1).max(300).refine(safeTextRefinement),
  productTitleEn: z.string().max(300).default(''),
  optionLabel: z.string().max(100).optional(),
  quantity: z.number().int().positive().max(10_000),
  price: z.number().nonnegative().max(1_000_000_000),
});

export const retailOrderSchema = z.object({
  customerName: z
    .string()
    .min(2, 'Vui lòng nhập họ và tên')
    .max(150)
    .refine(safeTextRefinement, 'Họ tên không hợp lệ'),
  customerPhone: z.string().min(8, 'Vui lòng nhập số điện thoại hợp lệ').max(25),
  customerEmail: z
    .string()
    .email()
    .optional()
    .or(z.literal(''))
    .refine(
      nonDisposableEmailRefinement,
      'Hệ thống không chấp nhận email ảo tạm thời (Disposable Email)'
    ),
  address: z
    .string()
    .min(5, 'Vui lòng nhập địa chỉ giao hàng cụ thể')
    .max(500)
    .refine(safeTextRefinement, 'Địa chỉ chứa nội dung không hợp lệ'),
  notes: z
    .string()
    .max(1500)
    .optional()
    .refine(
      safeTextRefinement,
      'Ghi chú chứa quá nhiều đường link lạ hoặc từ khóa spam bị chặn'
    ),
  subtotal: z.number().nonnegative(),
  shippingFee: z.number().nonnegative().default(0),
  discount: z.number().nonnegative().default(0),
  total: z.number().nonnegative(),
  paymentMethod: z.enum(['cod', 'vietqr', 'shopee']).default('cod'),
  honeypot: z
    .string()
    .optional()
    .refine(emptyHoneypotRefinement, 'Phát hiện Bot tự động (Honeypot triggered)'),
  formLoadedAt: z
    .number()
    .optional()
    .refine(
      humanFormSpeedRefinement,
      'Thời gian điền biểu mẫu quá nhanh bất thường (< 1.2 giây)'
    ),
  captchaToken: z.string().optional(),
  items: z.array(retailOrderItemSchema).min(1, 'Giỏ hàng không được rỗng').max(100),
});

// ---- Trạng thái đơn hàng ----

// Dùng chung cho cả hai luồng
export const COMMON_STATUSES = ['pending', 'completed', 'cancelled'] as const;

// Luồng bán lẻ
export const RETAIL_STATUSES = ['confirmed', 'preparing', 'shipping', 'delivered'] as const;

// Luồng B2B
export const B2B_STATUSES = ['contacting', 'quoted', 'closed'] as const;

export const ORDER_STATUSES = [
  'pending',
  ...RETAIL_STATUSES,
  ...B2B_STATUSES,
  'completed',
  'cancelled',
] as const;

export const PAYMENT_STATUSES = ['unpaid', 'paid', 'refunded'] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const updateOrderStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
  salesNotes: z.string().max(2000).optional(),
  paymentStatus: z.enum(PAYMENT_STATUSES).optional(),
});

export type RfqOrderInput = z.infer<typeof rfqOrderSchema>;
export type RetailOrderInput = z.infer<typeof retailOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;