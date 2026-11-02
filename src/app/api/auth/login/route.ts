import { NextResponse } from 'next/server';
import { UserService } from '@/server/services/user.service';
import { loginSchema } from '@/server/validations/auth.schema';
import { AUTH_CONFIG } from '@/server/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = loginSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const result = await UserService.login(validated.data);

    const response = NextResponse.json({
      success: true,
      user: result.user,
      token: result.token,
    });

    // Set secure HTTP-only cookie
    response.cookies.set({
      name: AUTH_CONFIG.cookieName,
      value: result.token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: AUTH_CONFIG.maxAge,
      path: '/',
    });

    return response;
  } catch (error: any) {
    if (error.message === 'INVALID_CREDENTIALS') {
      return NextResponse.json(
        { success: false, message: 'Email hoặc mật khẩu không chính xác' },
        { status: 401 }
      );
    }
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'Đã xảy ra lỗi máy chủ. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
