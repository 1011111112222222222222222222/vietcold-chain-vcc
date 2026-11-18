import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

const JWT_SECRET = process.env.JWT_SECRET || 'vietcoldchain_super_secret_jwt_key_2026_production';
const AUTH_COOKIE_NAME = 'vcc_auth_token';

export interface TokenPayload {
  userId: string;
  email: string;
  role: 'ADMIN' | 'MANAGER' | 'SALE' | 'CUSTOMER';
  name: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<TokenPayload | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    if (!token) return null;
    return verifyToken(token);
  } catch {
    return null;
  }
}

export async function requireAdmin(): Promise<TokenPayload> {
  const session = await getSession();
  if (!session || session.role !== 'ADMIN') {
    throw new Error('UNAUTHORIZED');
  }
  return session;
}

export async function requireStaff(): Promise<TokenPayload> {
  const session = await getSession();
  if (!session || !['ADMIN', 'MANAGER', 'SALE'].includes(session.role)) {
    throw new Error('UNAUTHORIZED');
  }
  return session;
}

export const AUTH_CONFIG = {
  cookieName: AUTH_COOKIE_NAME,
  maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
};
