import { NextResponse } from 'next/server';
import { AUTH_CONFIG } from '@/server/auth';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Đăng xuất thành công' });
  response.cookies.set({
    name: AUTH_CONFIG.cookieName,
    value: '',
    httpOnly: true,
    maxAge: 0,
    path: '/',
  });
  return response;
}
