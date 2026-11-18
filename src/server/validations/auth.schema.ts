import { z } from 'zod';
import {
  isDisposableEmail,
  detectSpamOrMaliciousText,
  isBotFormFillSpeed,
} from '../../lib/anti-spam';

export const loginSchema = z.object({
  email: z.string().email('Email không đúng định dạng').max(254),
  password: z.string().min(6, 'Mật khẩu phải từ 6 ký tự trở lên').max(256),
  honeypot: z
    .string()
    .optional()
    .refine((hp) => !hp || hp.trim().length === 0, 'Phát hiện Bot tự động'),
  formLoadedAt: z
    .number()
    .optional()
    .refine((t) => t === undefined || !isBotFormFillSpeed(t), 'Thao tác quá nhanh bất thường'),
  captchaToken: z.string().optional(),
});

export const registerSchema = z.object({
  email: z
    .string()
    .email('Email không đúng định dạng')
    .max(254)
    .refine(
      (email) => !isDisposableEmail(email),
      'Không chấp nhận tên miền email ảo tạm thời (Disposable Email)'
    ),
  password: z.string().min(6, 'Mật khẩu phải từ 6 ký tự trở lên').max(256),
  name: z
    .string()
    .min(2, 'Tên người dùng tối thiểu 2 ký tự')
    .max(150)
    .refine((v) => !detectSpamOrMaliciousText(v).isSpam, 'Tên không hợp lệ'),
  company: z.string().max(200).optional(),
  taxId: z.string().max(50).optional(),
  phone: z.string().max(25).optional(),
  country: z.string().max(100).optional(),
  address: z.string().max(500).optional(),
  honeypot: z
    .string()
    .optional()
    .refine((hp) => !hp || hp.trim().length === 0, 'Phát hiện Bot tự động'),
  formLoadedAt: z
    .number()
    .optional()
    .refine((t) => t === undefined || !isBotFormFillSpeed(t), 'Thao tác quá nhanh bất thường'),
  captchaToken: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
