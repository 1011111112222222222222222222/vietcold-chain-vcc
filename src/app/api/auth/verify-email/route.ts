import { NextResponse } from 'next/server';
import prisma from '@/server/db';

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get('token');
  if (!token) return NextResponse.redirect(new URL('/account?verify=invalid', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'));

  const user = await prisma.user.findFirst({ where: { emailVerifyToken: token, emailVerifyExpiry: { gt: new Date() } } });
  if (!user) return NextResponse.redirect(new URL('/account?verify=invalid', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'));

  await prisma.user.update({ where: { id: user.id }, data: { emailVerifiedAt: new Date(), emailVerifyToken: null, emailVerifyExpiry: null } });
  return NextResponse.redirect(new URL('/account?verify=success', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'));
}
