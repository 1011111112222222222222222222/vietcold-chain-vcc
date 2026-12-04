import { NextResponse } from 'next/server';
import prisma from '@/server/db';
import { hashPassword } from '@/server/auth';
import { sendAccountEmail } from '@/lib/mailer';

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();
    if (!token || typeof password !== 'string' || password.length < 6) {
      return NextResponse.json({ success: false, message: 'Liên kết hoặc mật khẩu không hợp lệ' }, { status: 400 });
    }

    const user = await prisma.user.findFirst({ where: { passwordResetToken: String(token), passwordResetExpiry: { gt: new Date() } } });
    if (!user) return NextResponse.json({ success: false, message: 'Liên kết đã hết hạn hoặc không tồn tại' }, { status: 400 });

    await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(password), passwordResetToken: null, passwordResetExpiry: null } });
    await sendAccountEmail(user.email, 'RESET_DONE');
    return NextResponse.json({ success: true, message: 'Mật khẩu đã được đặt lại thành công' });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json({ success: false, message: 'Không thể đặt lại mật khẩu' }, { status: 500 });
  }
}
