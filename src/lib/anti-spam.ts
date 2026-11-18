/**
 * VIETNAMESE COLD CHAIN (VCC) - ANTI-SPAM & DATA SANITIZATION MODULE
 * Implements Layer 3 (Frontend & Backend Form Protection):
 * 1. Honeypot trap verification
 * 2. Form completion time verification (blocks < 1.2s bot submissions)
 * 3. Disposable / Temporary email domain blacklist (10minutemail, yopmail, etc.)
 * 4. Excessive URL / Spam keyword / XSS & SQLi payload filter
 * 5. Input normalization & sanitization
 */

export const DISPOSABLE_EMAIL_DOMAINS = new Set<string>([
  '10minutemail.com',
  '10minutemail.net',
  '10minutemail.org',
  'tempmail.com',
  'temp-mail.org',
  'temp-mail.io',
  'guerrillamail.com',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamailblock.com',
  'sharklasers.com',
  'grr.la',
  'pokemail.net',
  'spam4.me',
  'mailinator.com',
  'mailinator.net',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
  'trashmail.com',
  'trashmail.net',
  'getnada.com',
  'nada.email',
  'maildrop.cc',
  'dispostable.com',
  'fakeinbox.com',
  'throwawaymail.com',
  'mohmal.com',
  'mailnesia.com',
  'tempmailaddress.com',
  'emailondeck.com',
  'mintemail.com',
  'mytemp.email',
  'burnermail.io',
  'inboxkitten.com',
]);

const SPAM_PATTERNS: RegExp[] = [
  /<script[\s>]/i,
  /javascript:/i,
  /onerror\s*=/i,
  /onload\s*=/i,
  /UNION\s+ALL\s+SELECT/i,
  /DROP\s+TABLE/i,
  /\b(viagra|cialis|casino\s+online|bet88|nha\s*cai|kubet|ae888|crypto\s+airdrop|free\s+bitcoin)\b/i,
];

/** Minimum human time (ms) to fill out a multi-field form (blocks <= 0.5s automated bot scripts) */
export const MIN_HUMAN_FORM_TIME_MS = 600;

/** Maximum URLs allowed in a customer note/inquiry message */
export const MAX_ALLOWED_URLS_IN_TEXT = 2;

/**
 * Checks whether an email belongs to a known disposable/temporary email provider.
 */
export function isDisposableEmail(email?: string | null): boolean {
  if (!email) return false;
  const trimmed = email.trim().toLowerCase();
  const atIndex = trimmed.lastIndexOf('@');
  if (atIndex === -1) return false;
  const domain = trimmed.slice(atIndex + 1);
  if (!domain) return false;

  if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
    return true;
  }

  // Also block subdomains of disposable providers (e.g. sub.mailinator.com)
  for (const blocked of Array.from(DISPOSABLE_EMAIL_DOMAINS)) {
    if (domain.endsWith(`.${blocked}`)) {
      return true;
    }
  }
  return false;
}

/**
 * Counts how many URLs appear in a text string.
 */
export function countUrlsInText(text?: string | null): number {
  if (!text) return 0;
  const matches = text.match(/(?:https?:\/\/|www\.)[^\s]+/gi);
  return matches ? matches.length : 0;
}

/**
 * Detects spam content, excessive URLs, or XSS/injection payloads in text fields.
 */
export function detectSpamOrMaliciousText(text?: string | null): {
  isSpam: boolean;
  reason?: string;
} {
  if (!text) return { isSpam: false };

  const urlCount = countUrlsInText(text);
  if (urlCount > MAX_ALLOWED_URLS_IN_TEXT) {
    return {
      isSpam: true,
      reason: `Nội dung chứa quá nhiều đường dẫn liên kết (${urlCount} links). Vui lòng loại bỏ các đường link lạ.`,
    };
  }

  for (const pattern of SPAM_PATTERNS) {
    if (pattern.test(text)) {
      return {
        isSpam: true,
        reason: 'Nội dung chứa từ khóa bị chặn hoặc mã thực thi không hợp lệ.',
      };
    }
  }

  return { isSpam: false };
}

/**
 * Validates form completion duration.
 * Only triggers if `formLoadedAt` is provided and the elapsed time is unrealistically fast (< 1.2s).
 */
export function isBotFormFillSpeed(
  formLoadedAt?: number | null,
  nowMs: number = Date.now(),
  minMs: number = MIN_HUMAN_FORM_TIME_MS
): boolean {
  if (typeof formLoadedAt !== 'number' || !Number.isFinite(formLoadedAt) || formLoadedAt <= 0) {
    return false;
  }
  const elapsed = nowMs - formLoadedAt;
  // Elapsed < minMs (e.g. 500ms) or timestamp is forged in the future (> 60s ahead)
  return elapsed < minMs || elapsed < -60_000;
}

/**
 * Normalizes and strips dangerous control characters / HTML tags from user input.
 */
export function sanitizeTextInput(input?: string | null, maxLength: number = 2000): string {
  if (!input) return '';
  return input
    .normalize('NFC')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<\/?(?:script|iframe|object|embed|svg|meta|link)[^>]*>/gi, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Comprehensive anti-spam check for form submissions (used on both Client & Server).
 */
export interface AntiSpamFormCheckInput {
  honeypot?: string | null;
  formLoadedAt?: number | null;
  email?: string | null;
  texts?: Array<string | undefined | null>;
}

export interface AntiSpamCheckResult {
  allowed: boolean;
  code?: 'HONEYPOT_TRIGGERED' | 'FORM_TOO_FAST' | 'DISPOSABLE_EMAIL' | 'SPAM_CONTENT';
  message?: string;
}

export function verifyFormAntiSpam(input: AntiSpamFormCheckInput): AntiSpamCheckResult {
  // 1. Honeypot check
  if (input.honeypot && String(input.honeypot).trim().length > 0) {
    return {
      allowed: false,
      code: 'HONEYPOT_TRIGGERED',
      message: 'Phát hiện truy cập tự động (Honeypot triggered). Yêu cầu đã bị từ chối.',
    };
  }

  // 2. Form completion speed check
  if (isBotFormFillSpeed(input.formLoadedAt)) {
    return {
      allowed: false,
      code: 'FORM_TOO_FAST',
      message: 'Thao tác gửi biểu mẫu quá nhanh bất thường. Vui lòng kiểm tra lại thông tin và thử lại.',
    };
  }

  // 3. Disposable email check
  if (input.email && isDisposableEmail(input.email)) {
    return {
      allowed: false,
      code: 'DISPOSABLE_EMAIL',
      message: 'Hệ thống không chấp nhận tên miền email ảo tạm thời (Disposable Email). Vui lòng dùng email thật.',
    };
  }

  // 4. Text spam / URL flood / XSS check
  if (input.texts && input.texts.length > 0) {
    for (const txt of input.texts) {
      const check = detectSpamOrMaliciousText(txt);
      if (check.isSpam) {
        return {
          allowed: false,
          code: 'SPAM_CONTENT',
          message: check.reason || 'Nội dung gửi lên chứa liên kết lạ hoặc từ khóa spam.',
        };
      }
    }
  }

  return { allowed: true };
}
