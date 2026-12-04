import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { retailOrderSchema } from '@/server/validations/order.schema';
import { getSession } from '@/server/auth';
import { verifyFormAntiSpam } from '@/lib/anti-spam';
import { sendOrderEmails } from '@/lib/mailer';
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

export const runtime = 'nodejs'; // Nodemailer không chạy trên Edge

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
      honeypot: body?.honeypot || body?.website_url,
      formLoadedAt: body?.formLoadedAt,
      email: body?.customerEmail,
      texts: [body?.customerName, body?.address, body?.notes],
    });
    if (!spamCheck.allowed) {
      backgroundQueue.enqueue('SECURITY_AUDIT_EVENT', {
        ip: clientIp,
        route: '/api/shop/orders',
        reason: spamCheck.code,
      });
      return NextResponse.json(
        { success: false, code: spamCheck.code, message: spamCheck.message },
        { status: 400 }
      );
    }

    // 3. Rate Limit check (Max 5 retail orders per 15 minutes per IP)
    const rateCheck = await rateLimiter.check(clientIp, RATE_LIMIT_POLICIES.RETAIL_ORDER);
    if (!rateCheck.allowed) {
      return buildRateLimitResponse(
        rateCheck.resetAfterSeconds,
        'Bạn đã gửi quá nhiều đơn đặt hàng liên tiếp. Vui lòng thử lại sau ít phút.'
      );
    }

    // 4. Smart CAPTCHA verification
    const captchaCheck = await verifySmartCaptcha(body?.captchaToken, clientIp);
    if (!captchaCheck.valid) {
      return NextResponse.json(
        { success: false, message: captchaCheck.message },
        { status: 403 }
      );
    }

    // 5. Zod Schema Validation
    const validated = retailOrderSchema.safeParse(body);
    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // 6. Database persistence with strict 4s query timeout
    const session = await getSession();
    let order: any;
    let savedToDb = true;
    try {
      order = await withDbTimeout(
        OrderService.createRetailOrder(validated.data, session?.userId),
        4000
      );
    } catch (dbErr) {
      savedToDb = false;
      console.warn(
        'DB unreachable or timed out in /api/shop/orders, returning local fallback order:',
        dbErr
      );
      const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const rand = Math.floor(1000 + Math.random() * 9000);
      order = {
        id: `local-ret-${Date.now()}`,
        orderNumber: `VCC-RET-${dateStr}-${rand}`,
        orderType: 'B2C_RETAIL',
        status: 'pending',
        ...validated.data,
        createdAt: new Date().toISOString(),
      };
    }

    // 7. Enqueue async notification job without blocking user response
    backgroundQueue.enqueue('RETAIL_ORDER_NOTIFICATION', {
      orderNumber: order?.orderNumber,
      customerName: validated.data.customerName,
      customerPhone: validated.data.customerPhone,
      total: validated.data.total,
    });

    // 8. Gửi email xác nhận (không làm hỏng việc đặt hàng nếu mail lỗi)
    try {
      // Nếu order từ DB chưa có items thì dùng items từ dữ liệu đã validate
      const orderForMail = {
        ...order,
        items: order?.items ?? (validated.data as any).items ?? [],
      };
      await sendOrderEmails(orderForMail);
    } catch (mailErr) {
      console.error('Gửi mail đơn hàng thất bại:', mailErr);
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Đơn hàng đã được khởi tạo thành công.',
        data: order,
        savedToDb,
      },
      {
        status: 201,
        headers: {
          'X-RateLimit-Remaining': String(rateCheck.remaining),
        },
      }
    );
  } catch (error) {
    console.error('Error submitting retail order:', error);
    return NextResponse.json(
      { success: false, message: 'Đã xảy ra lỗi khi tạo đơn hàng. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}