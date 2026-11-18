import { NextResponse } from 'next/server';
import { AdminAccountService } from '@/server/services/admin-account.service';
import { loginSchema } from '@/server/validations/auth.schema';
import { AUTH_CONFIG } from '@/server/auth';
import { verifyFormAntiSpam } from '@/lib/anti-spam';
import {
  getClientIp,
  rateLimiter,
  RATE_LIMIT_POLICIES,
  parseJsonBodyWithLimit,
  MAX_PUBLIC_PAYLOAD_BYTES,
  withDbTimeout,
  buildRateLimitResponse,
} from '@/server/security-pipeline';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const clientIp = getClientIp(req);

    // 1. Payload size guard (rejects > 64KB payloads before parsing)
    const parsedBody = await parseJsonBodyWithLimit<any>(req, MAX_PUBLIC_PAYLOAD_BYTES);
    if (!parsedBody.ok) {
      return NextResponse.json(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }
    const body = parsedBody.data;

    // 2. Honeypot + Form Completion Timing check
    const spamCheck = verifyFormAntiSpam({
      honeypot: body?.honeypot || body?.website_url,
      formLoadedAt: body?.formLoadedAt,
    });
    if (!spamCheck.allowed) {
      return NextResponse.json(
        { success: false, message: spamCheck.message },
        { status: 400 }
      );
    }

    // 3. Rate Limit check (Max 5 login attempts per 15 minutes per IP)
    const rateCheck = await rateLimiter.check(clientIp, RATE_LIMIT_POLICIES.LOGIN);
    if (!rateCheck.allowed) {
      return buildRateLimitResponse(
        rateCheck.resetAfterSeconds,
        'Quá 5 lần thử đăng nhập trong 15 phút. Vui lòng đợi trước khi thử lại.'
      );
    }

    const validated = loginSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, message: 'Email hoặc mật khẩu không hợp lệ' },
        { status: 400 }
      );
    }

    const result = await withDbTimeout(
      AdminAccountService.login(validated.data.email, validated.data.password),
      4000
    );

    // Clear login rate limit bucket on successful login
    rateLimiter.reset(clientIp);

    const response = NextResponse.json({ success: true, user: result.user });

    // Token only travels in an HttpOnly cookie (never exposed to JavaScript / response body)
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
    if (error.message === 'ACCOUNT_LOCKED') {
      return NextResponse.json(
        { success: false, message: 'Tài khoản tạm khóa 15 phút do nhập sai nhiều lần' },
        { status: 429 }
      );
    }
    console.error('Login error:', error?.message || error);
    return NextResponse.json(
      { success: false, message: 'Không kết nối được cơ sở dữ liệu. Vui lòng thử lại sau.' },
      { status: 503 }
    );
  }
}
