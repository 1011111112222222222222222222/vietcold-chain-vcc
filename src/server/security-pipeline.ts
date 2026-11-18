/**
 * VIETNAMESE COLD CHAIN (VCC) - UNIFIED BACKEND SECURITY PIPELINE
 * Implements the standard defense architecture:
 * User/Bot -> Cloudflare (WAF/CDN) -> Nginx -> Backend Security Pipeline -> Cache / Database
 *
 * Capabilities:
 * 1. Real Client IP extraction (prioritizing CF-Connecting-IP & X-Real-IP)
 * 2. Redis + In-Memory Sliding Window Rate Limiting:
 *    - Login: max 5 attempts / 15 minutes
 *    - Contact / RFQ Form: max 3 submissions / 1 hour
 *    - Retail Order Checkout: max 5 orders / 15 minutes
 *    - General Public API: max 60 requests / 1 minute
 * 3. Strict Payload Size Enforcement (blocks 50MB JSON bombs with HTTP 413)
 * 4. Smart CAPTCHA verification (Cloudflare Turnstile / Google reCAPTCHA v3)
 * 5. Database Query Timeout wrapper (prevents connection pool exhaustion)
 */

import { NextResponse } from 'next/server';

export interface RateLimitPolicy {
  name: string;
  maxRequests: number;
  windowMs: number;
}

export const RATE_LIMIT_POLICIES = {
  LOGIN: {
    name: 'auth_login',
    maxRequests: 5,
    windowMs: 15 * 60 * 1000, // 5 attempts per 15 minutes
  },
  CONTACT_RFQ: {
    name: 'contact_rfq',
    maxRequests: 3,
    windowMs: 60 * 60 * 1000, // 3 form submissions per 1 hour
  },
  RETAIL_ORDER: {
    name: 'retail_order',
    maxRequests: 5,
    windowMs: 15 * 60 * 1000, // 5 orders per 15 minutes
  },
  PUBLIC_API: {
    name: 'public_api',
    maxRequests: 60,
    windowMs: 60 * 1000, // 60 requests per minute
  },
} as const;

export const MAX_PUBLIC_PAYLOAD_BYTES = 64 * 1024; // 64 KB max for public forms/login
export const MAX_ADMIN_PAYLOAD_BYTES = 10 * 1024 * 1024; // 10 MB max for SuperAdmin image uploads

/**
 * Extracts real client IP behind Cloudflare / Nginx reverse proxy.
 */
export function getClientIp(req: Request): string {
  const cfIp = req.headers.get('cf-connecting-ip');
  if (cfIp) return cfIp.trim();

  const realIp = req.headers.get('x-real-ip');
  if (realIp) return realIp.trim();

  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim();
    if (first) return first;
  }

  return '127.0.0.1';
}

interface RateBucket {
  timestamps: number[];
}

class SlidingWindowRateLimiter {
  private buckets = new Map<string, RateBucket>();
  private maxBuckets = 5000;

  /**
   * Checks and records a request in memory (sub-millisecond) or Upstash Redis if configured.
   */
  async check(
    identifier: string,
    policy: RateLimitPolicy
  ): Promise<{
    allowed: boolean;
    remaining: number;
    resetAfterSeconds: number;
  }> {
    const key = `rl:${policy.name}:${identifier}`;

    // Optional Upstash Redis REST integration for multi-instance production clusters
    const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
    const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
    if (redisUrl && redisToken) {
      try {
        const windowSeconds = Math.ceil(policy.windowMs / 1000);
        const res = await fetch(`${redisUrl}/pipeline`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${redisToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify([
            ['INCR', key],
            ['EXPIRE', key, windowSeconds, 'NX'],
            ['TTL', key],
          ]),
        });
        if (res.ok) {
          const data = await res.json();
          const count = Number(data?.[0]?.result || 1);
          const ttl = Math.max(1, Number(data?.[2]?.result || windowSeconds));
          return {
            allowed: count <= policy.maxRequests,
            remaining: Math.max(0, policy.maxRequests - count),
            resetAfterSeconds: ttl,
          };
        }
      } catch {
        // Fallback seamlessly to in-memory sliding window if Redis is unreachable
      }
    }

    return this.checkInMemory(key, policy);
  }

  checkInMemory(
    key: string,
    policy: RateLimitPolicy,
    now: number = Date.now()
  ): {
    allowed: boolean;
    remaining: number;
    resetAfterSeconds: number;
  } {
    if (this.buckets.size >= this.maxBuckets && !this.buckets.has(key)) {
      const oldestKey = this.buckets.keys().next().value;
      if (oldestKey) this.buckets.delete(oldestKey);
    }

    const bucket = this.buckets.get(key) || { timestamps: [] };
    const cutoff = now - policy.windowMs;
    bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

    if (bucket.timestamps.length >= policy.maxRequests) {
      const oldestInWindow = bucket.timestamps[0] || now;
      const resetAfterSeconds = Math.max(
        1,
        Math.ceil((oldestInWindow + policy.windowMs - now) / 1000)
      );
      this.buckets.set(key, bucket);
      return {
        allowed: false,
        remaining: 0,
        resetAfterSeconds,
      };
    }

    bucket.timestamps.push(now);
    this.buckets.set(key, bucket);

    return {
      allowed: true,
      remaining: Math.max(0, policy.maxRequests - bucket.timestamps.length),
      resetAfterSeconds: Math.ceil(policy.windowMs / 1000),
    };
  }

  reset(identifier?: string): void {
    if (!identifier) {
      this.buckets.clear();
      return;
    }
    for (const k of Array.from(this.buckets.keys())) {
      if (k.includes(identifier)) {
        this.buckets.delete(k);
      }
    }
  }
}

const globalForRateLimit = globalThis as unknown as {
  vccRateLimiter: SlidingWindowRateLimiter | undefined;
};

export const rateLimiter =
  globalForRateLimit.vccRateLimiter ?? new SlidingWindowRateLimiter();

if (process.env.NODE_ENV !== 'production') {
  globalForRateLimit.vccRateLimiter = rateLimiter;
}

/**
 * Safely reads and parses JSON body while enforcing a strict byte size limit.
 * Prevents 50MB JSON payload DoS attacks from exhausting Node.js memory.
 */
export async function parseJsonBodyWithLimit<T = any>(
  req: Request,
  maxBytes: number = MAX_PUBLIC_PAYLOAD_BYTES
): Promise<
  | { ok: true; data: T }
  | { ok: false; status: number; message: string }
> {
  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader) {
    const contentLength = Number(contentLengthHeader);
    if (Number.isFinite(contentLength) && contentLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        message: `Dung lượng dữ liệu gửi lên vượt quá giới hạn cho phép (${Math.round(
          maxBytes / 1024
        )} KB).`,
      };
    }
  }

  try {
    const rawText = await req.text();
    const byteLength = Buffer.byteLength(rawText, 'utf8');
    if (byteLength > maxBytes) {
      return {
        ok: false,
        status: 413,
        message: `Dung lượng dữ liệu gửi lên vượt quá giới hạn cho phép (${Math.round(
          maxBytes / 1024
        )} KB).`,
      };
    }
    if (!rawText.trim()) {
      return {
        ok: false,
        status: 400,
        message: 'Dữ liệu gửi lên không được để trống.',
      };
    }
    const parsed = JSON.parse(rawText) as T;
    return { ok: true, data: parsed };
  } catch {
    return {
      ok: false,
      status: 400,
      message: 'Định dạng JSON không hợp lệ.',
    };
  }
}

/**
 * Verifies Cloudflare Turnstile or Google reCAPTCHA v3 token when secret key is configured.
 */
export async function verifySmartCaptcha(
  token?: string | null,
  clientIp?: string
): Promise<{ valid: boolean; message?: string }> {
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;

  // If neither secret is configured in .env, skip external verification (Honeypot + Timing + RateLimit remain active)
  if (!turnstileSecret && !recaptchaSecret) {
    return { valid: true };
  }

  if (!token || !token.trim()) {
    return {
      valid: false,
      message: 'Thiếu mã xác thực bảo mật CAPTCHA (Turnstile / reCAPTCHA).',
    };
  }

  try {
    if (turnstileSecret) {
      const formData = new URLSearchParams();
      formData.append('secret', turnstileSecret);
      formData.append('response', token.trim());
      if (clientIp) formData.append('remoteip', clientIp);

      const res = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          body: formData,
        }
      );
      const outcome = await res.json();
      if (!outcome.success) {
        return {
          valid: false,
          message: 'Xác thực Cloudflare Turnstile thất bại. Vui lòng tải lại trang.',
        };
      }
      return { valid: true };
    }

    if (recaptchaSecret) {
      const formData = new URLSearchParams();
      formData.append('secret', recaptchaSecret);
      formData.append('response', token.trim());
      if (clientIp) formData.append('remoteip', clientIp);

      const res = await fetch(
        'https://www.google.com/recaptcha/api/siteverify',
        {
          method: 'POST',
          body: formData,
        }
      );
      const outcome = await res.json();
      const score = typeof outcome.score === 'number' ? outcome.score : 1.0;
      if (!outcome.success || score < 0.5) {
        return {
          valid: false,
          message: 'Điểm tin cậy reCAPTCHA v3 quá thấp (nghi ngờ Bot tự động).',
        };
      }
      return { valid: true };
    }
  } catch (err) {
    console.warn('Smart CAPTCHA network check failed, falling back to local layers:', err);
  }

  return { valid: true };
}

/**
 * Wraps a database promise with a strict timeout so slow queries cannot exhaust the connection pool.
 */
export async function withDbTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number = 4000
): Promise<T> {
  let timer: NodeJS.Timeout | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error('DB_QUERY_TIMEOUT'));
    }, timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Helper to return standardized HTTP 429 Too Many Requests response with Retry-After headers.
 */
export function buildRateLimitResponse(
  resetAfterSeconds: number,
  customMessage?: string
) {
  return NextResponse.json(
    {
      success: false,
      code: 'RATE_LIMIT_EXCEEDED',
      message:
        customMessage ||
        `Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau ${resetAfterSeconds} giây.`,
    },
    {
      status: 429,
      headers: {
        'Retry-After': String(resetAfterSeconds),
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': String(resetAfterSeconds),
      },
    }
  );
}
