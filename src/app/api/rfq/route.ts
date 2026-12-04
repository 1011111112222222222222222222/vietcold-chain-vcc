import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { rfqOrderSchema } from '@/server/validations/order.schema';
import { getSession } from '@/server/auth';
import { verifyFormAntiSpam } from '@/lib/anti-spam';
import {
  getClientIp,
  rateLimiter,
  RATE_LIMIT_POLICIES,
  parseJsonBodyWithLimit,
  MAX_PUBLIC_PAYLOAD_BYTES,
  verifySmartCaptcha,
  withDbTimeout,
  buildRateLimitResponse,
} from '@/server/security-pipeline';
import { backgroundQueue } from '@/server/queue';
import { sendOrderEmails } from '@/lib/mailer';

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

    // 2. Honeypot + Form Completion Timing + Disposable Email + Spam URL filter
    const spamCheck = verifyFormAntiSpam({
      honeypot: body?.honeypot || body?.website_url || body?.company_fax_number,
      formLoadedAt: body?.formLoadedAt,
      email: body?.customerEmail,
      texts: [body?.customerName, body?.customerCompany, body?.address, body?.notes],
    });
    if (!spamCheck.allowed) {
      backgroundQueue.enqueue('SECURITY_AUDIT_EVENT', {
        ip: clientIp,
        route: '/api/rfq',
        reason: spamCheck.code,
      });
      return NextResponse.json(
        { success: false, code: spamCheck.code, message: spamCheck.message },
        { status: 400 }
      );
    }

    // 3. Rate Limit check (Max 3 contact/RFQ submissions per hour per IP)
    const rateCheck = await rateLimiter.check(clientIp, RATE_LIMIT_POLICIES.CONTACT_RFQ);
    if (!rateCheck.allowed) {
      return buildRateLimitResponse(
        rateCheck.resetAfterSeconds,
        'Bạn đã gửi tối đa 3 yêu cầu liên hệ/báo giá trong 1 giờ qua. Vui lòng thử lại sau hoặc gọi Hotline 0963.543.039.'
      );
    }

    // 4. Smart CAPTCHA verification (Cloudflare Turnstile / Google reCAPTCHA v3)
    const captchaCheck = await verifySmartCaptcha(body?.captchaToken, clientIp);
    if (!captchaCheck.valid) {
      return NextResponse.json(
        { success: false, message: captchaCheck.message },
        { status: 403 }
      );
    }

    // 5. Zod Schema Validation
    const validated = rfqOrderSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // 6. Database persistence with strict 4s query timeout
    const session = await getSession();
    let order: any;
    try {
      order = await withDbTimeout(
        OrderService.createRfqOrder(validated.data, session?.userId),
        4000
      );
    } catch (dbErr) {
      console.warn('DB unreachable or timed out in /api/rfq, returning local fallback order:', dbErr);
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const rand = Math.floor(1000 + Math.random() * 9000);
      order = {
        id: `local-rfq-${Date.now()}`,
        orderNumber: `VCC-RFQ-${dateStr}-${rand}`,
        orderType: 'B2B_RFQ',
        status: 'pending',
        ...validated.data,
        createdAt: new Date().toISOString(),
      };
    }

    // 7. Async Message Queue for non-blocking email / webhook notifications
    backgroundQueue.enqueue('RFQ_EMAIL_NOTIFICATION', {
      orderNumber: order?.orderNumber,
      customerName: validated.data.customerName,
      customerEmail: validated.data.customerEmail,
      customerPhone: validated.data.customerPhone,
    });

    try {
      await sendOrderEmails({
        ...order,
        items: order?.items ?? validated.data.items,
      });
    } catch (mailErr) {
      console.error('Gửi mail yêu cầu báo giá thất bại:', mailErr);
    }

    return NextResponse.json(
      {
        success: true,
        message:
          'Yêu cầu báo giá đã được tiếp nhận thành công. Bộ phận kinh doanh sẽ liên hệ trong 24-48 giờ.',
        data: order,
      },
      {
        status: 201,
        headers: {
          'X-RateLimit-Remaining': String(rateCheck.remaining),
        },
      }
    );
  } catch (error) {
    console.error('Error submitting RFQ:', error);
    return NextResponse.json(
      { success: false, message: 'Đã xảy ra lỗi khi gửi yêu cầu báo giá. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
