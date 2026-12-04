import { NextResponse } from 'next/server';
import prisma from '@/server/db';
import crypto from 'crypto';
import { sendAccountEmail } from '@/lib/mailer';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const normalized = String(email || '').toLowerCase().trim();
    const user = await prisma.user.findUnique({ where: { email: normalized } });

    if (user) {
      const token = crypto.randomBytes(32).toString('hex');
      await prisma.user.update({ where: { id: user.id }, data: { passwordResetToken: token, passwordResetExpiry: new Date(Date.now() + 30 * 60 * 1000) } });
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
      await sendAccountEmail(user.email, 'RESET', `${siteUrl}/account/reset-password?token=${token}`);
    }

    return NextResponse.json({ success: true, message: 'Nếu email tồn tại, liên kết đặt lại mật khẩu đã được gửi.' });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json({ success: false, message: 'Không thể xử lý yêu cầu' }, { status: 500 });
  }
}
