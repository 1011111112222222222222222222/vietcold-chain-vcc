import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const BLOCKED_BOT_USER_AGENTS = /(sqlmap|nikto|masscan|zgrab|nuclei|dirbuster|gobuster|acunetix|nessus)/i;

// Edge-level burst rate limiter (protects all /api/* routes before hitting Node.js handlers)
const edgeIpBuckets = new Map<string, { count: number; resetAt: number }>();
const EDGE_WINDOW_MS = 60_000; // 1 minute
const EDGE_MAX_REQUESTS_PER_MINUTE = 120;

function getEdgeClientIp(req: NextRequest): string {
  return (
    req.headers.get('cf-connecting-ip') ||
    req.headers.get('x-real-ip') ||
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    '127.0.0.1'
  );
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const ua = req.headers.get('user-agent') || '';

  // 1. Block known vulnerability scanners & exploit bots at the Edge
  if (ua && BLOCKED_BOT_USER_AGENTS.test(ua)) {
    return NextResponse.json(
      { success: false, message: 'Forbidden: Automated scanner blocked by WAF policy.' },
      { status: 403 }
    );
  }

  // 2. API-specific Edge Protections
  if (pathname.startsWith('/api/')) {
    const ip = getEdgeClientIp(req);
    const now = Date.now();

    // Clean up if map grows large
    if (edgeIpBuckets.size > 5000) {
      edgeIpBuckets.clear();
    }

    const bucket = edgeIpBuckets.get(ip);
    if (!bucket || now > bucket.resetAt) {
      edgeIpBuckets.set(ip, { count: 1, resetAt: now + EDGE_WINDOW_MS });
    } else {
      bucket.count++;
      if (bucket.count > EDGE_MAX_REQUESTS_PER_MINUTE) {
        const retryAfter = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
        return NextResponse.json(
          {
            success: false,
            code: 'EDGE_RATE_LIMIT',
            message: 'Lưu lượng truy cập API vượt quá giới hạn cho phép. Vui lòng thử lại sau.',
          },
          {
            status: 429,
            headers: {
              'Retry-After': String(retryAfter),
            },
          }
        );
      }
    }

    // 3. Payload size check before reaching route handler
    const contentLength = Number(req.headers.get('content-length') || '0');
    const isAdminRoute = pathname.startsWith('/api/admin/');
    const maxAllowedBytes = isAdminRoute ? 10 * 1024 * 1024 : 64 * 1024;
    if (contentLength > maxAllowedBytes) {
      return NextResponse.json(
        {
          success: false,
          code: 'PAYLOAD_TOO_LARGE',
          message: 'Dung lượng dữ liệu gửi lên vượt quá giới hạn bảo mật.',
        },
        { status: 413 }
      );
    }
  }

  const res = NextResponse.next();

  // 4. Attach security & anti-sniffing headers
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  return res;
}

export const config = {
  matcher: ['/api/:path*', '/contact', '/rfq', '/account', '/admin', '/manager'],
};
