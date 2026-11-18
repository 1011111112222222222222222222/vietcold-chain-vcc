import crypto from 'crypto';
import bcrypt from 'bcryptjs';

/**
 * Admin account protection (2 layers + field encryption):
 *  - Layer 1: password -> HMAC-SHA256 with secret server-side PEPPER (never stored in DB)
 *  - Layer 2: bcrypt (cost 12, per-account salt) over the layer-1 digest
 *  - Email / name are stored AES-256-GCM encrypted; email lookup uses an HMAC "blind index"
 * A database leak alone is therefore useless without ADMIN_PEPPER / ADMIN_ENC_KEY.
 */

function secretKey(name: 'ADMIN_PEPPER' | 'ADMIN_ENC_KEY'): Buffer {
  const raw = process.env[name];
  if (!raw || raw.length < 32) {
    throw new Error(`MISSING_SECRET_${name}`);
  }
  // 64 hex chars -> 32 bytes; otherwise derive a 32-byte key from the string
  if (/^[0-9a-fA-F]{64}$/.test(raw)) return Buffer.from(raw, 'hex');
  return crypto.createHash('sha256').update(raw).digest();
}

export function normalizeEmail(email: string): string {
  return email.toLowerCase().trim();
}

export function emailBlindIndex(email: string): string {
  return crypto.createHmac('sha256', secretKey('ADMIN_PEPPER')).update('email:' + normalizeEmail(email)).digest('hex');
}

function pepperPassword(password: string): string {
  return crypto.createHmac('sha256', secretKey('ADMIN_PEPPER')).update('pw:' + password).digest('hex');
}

export async function hashAdminPassword(password: string): Promise<string> {
  return bcrypt.hash(pepperPassword(password), 12);
}

export async function verifyAdminPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(pepperPassword(password), hash);
}

export function encryptField(plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', secretKey('ADMIN_ENC_KEY'), iv);
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString('base64')}.${tag.toString('base64')}.${enc.toString('base64')}`;
}

export function decryptField(payload: string): string {
  const [ver, ivB64, tagB64, dataB64] = payload.split('.');
  if (ver !== 'v1') throw new Error('BAD_CIPHERTEXT');
  const decipher = crypto.createDecipheriv('aes-256-gcm', secretKey('ADMIN_ENC_KEY'), Buffer.from(ivB64, 'base64'));
  decipher.setAuthTag(Buffer.from(tagB64, 'base64'));
  return Buffer.concat([decipher.update(Buffer.from(dataB64, 'base64')), decipher.final()]).toString('utf8');
}
