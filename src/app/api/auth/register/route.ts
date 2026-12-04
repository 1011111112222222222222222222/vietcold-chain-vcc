import { NextResponse } from 'next/server';
import prisma from '@/server/db';
import { hashPassword, signToken, AUTH_CONFIG } from '@/server/auth';
import { registerSchema } from '@/server/validations/auth.schema';
import { sendAccountEmail } from '@/lib/mailer';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: 'Thông tin đăng ký không hợp lệ' }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ success: false, message: 'Email đã được sử dụng' }, { status: 409 });

    const token = crypto.randomBytes(32).toString('hex');
    const user = await prisma.user.create({
      data: {
        email,
        passwordHash: await hashPassword(parsed.data.password),
        name: parsed.data.name,
        company: parsed.data.company || null,
        taxId: parsed.data.taxId || null,
        phone: parsed.data.phone || null,
        country: parsed.data.country || 'Vietnam',
        address: parsed.data.address || null,
        emailVerifyToken: token,
        emailVerifyExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
      },
    });

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
    await sendAccountEmail(email, 'VERIFY', `${siteUrl}/api/auth/verify-email?token=${token}`);

    const authToken = signToken({ userId: user.id, email: user.email, role: 'CUSTOMER', name: user.name });
    const response = NextResponse.json({ success: true, message: 'Tài khoản đã được tạo. Vui lòng xác thực email.', user: { id: user.id, email: user.email, name: user.name } }, { status: 201 });
    response.cookies.set({ name: AUTH_CONFIG.cookieName, value: authToken, httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', maxAge: AUTH_CONFIG.maxAge, path: '/' });
    return response;
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ success: false, message: 'Không thể tạo tài khoản' }, { status: 500 });
  }
}
