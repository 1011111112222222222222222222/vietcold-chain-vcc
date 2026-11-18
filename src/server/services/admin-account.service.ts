import prisma from '@/server/db';
import { signToken } from '@/server/auth';
import {
  emailBlindIndex,
  verifyAdminPassword,
  encryptField,
  decryptField,
  hashAdminPassword,
} from '@/server/admin-crypto';

const MAX_FAILED = 5;
const LOCK_MINUTES = 15;

export type StaffRole = 'ADMIN' | 'MANAGER' | 'SALE';

export class AdminAccountService {
  static async login(email: string, password: string) {
    const account = await prisma.adminAccount.findUnique({
      where: { emailIndex: emailBlindIndex(email) },
    });

    // Same error for unknown account / wrong password / disabled (no user enumeration)
    if (!account || !account.isActive) throw new Error('INVALID_CREDENTIALS');

    if (account.lockedUntil && account.lockedUntil > new Date()) {
      throw new Error('ACCOUNT_LOCKED');
    }

    const ok = await verifyAdminPassword(password, account.passwordHash);
    if (!ok) {
      const failed = account.failedAttempts + 1;
      await prisma.adminAccount.update({
        where: { id: account.id },
        data: {
          failedAttempts: failed >= MAX_FAILED ? 0 : failed,
          lockedUntil: failed >= MAX_FAILED ? new Date(Date.now() + LOCK_MINUTES * 60_000) : null,
        },
      });
      throw new Error('INVALID_CREDENTIALS');
    }

    await prisma.adminAccount.update({
      where: { id: account.id },
      data: { failedAttempts: 0, lockedUntil: null, lastLoginAt: new Date() },
    });

    const plainEmail = decryptField(account.emailEnc);
    const name = decryptField(account.nameEnc);
    const role = account.role as StaffRole;

    const token = signToken({ userId: account.id, email: plainEmail, role, name });
    return { token, user: { id: account.id, email: plainEmail, name, role } };
  }

  static async getById(id: string) {
    const account = await prisma.adminAccount.findUnique({ where: { id } });
    if (!account || !account.isActive) return null;
    return {
      id: account.id,
      email: decryptField(account.emailEnc),
      name: decryptField(account.nameEnc),
      role: account.role as StaffRole,
    };
  }

  /** List staff accounts (decrypted for display, never returns password hashes) */
  static async list() {
    const rows = await prisma.adminAccount.findMany({ orderBy: { createdAt: 'asc' } });
    return rows.map((a) => ({
      id: a.id,
      email: decryptField(a.emailEnc),
      name: decryptField(a.nameEnc),
      role: a.role as StaffRole,
      isActive: a.isActive,
      lastLoginAt: a.lastLoginAt,
      createdAt: a.createdAt,
    }));
  }

  /** Create a MANAGER/SALE account. Fails if the email already exists. */
  static async createStaff(input: { email: string; password: string; name: string; role: 'MANAGER' | 'SALE' }) {
    const emailIndex = emailBlindIndex(input.email);
    const existing = await prisma.adminAccount.findUnique({ where: { emailIndex } });
    if (existing) throw new Error('EMAIL_EXISTS');
    const created = await prisma.adminAccount.create({
      data: {
        emailIndex,
        emailEnc: encryptField(input.email.toLowerCase().trim()),
        nameEnc: encryptField(input.name),
        passwordHash: await hashAdminPassword(input.password),
        role: input.role,
      },
    });
    return created.id;
  }

  /** Reset password / enable-disable a non-ADMIN account */
  static async updateStaff(id: string, data: { password?: string; isActive?: boolean }) {
    const target = await prisma.adminAccount.findUnique({ where: { id } });
    if (!target) throw new Error('NOT_FOUND');
    if (target.role === 'ADMIN') throw new Error('PROTECTED_ADMIN');
    await prisma.adminAccount.update({
      where: { id },
      data: {
        ...(data.password ? { passwordHash: await hashAdminPassword(data.password), failedAttempts: 0, lockedUntil: null } : {}),
        ...(data.isActive !== undefined ? { isActive: data.isActive } : {}),
      },
    });
  }

  /** Create or update (by email) a staff account. Used by scripts/create-admin.ts */
  static async upsert(input: { email: string; password: string; name: string; role: StaffRole }) {
    const emailIndex = emailBlindIndex(input.email);
    const passwordHash = await hashAdminPassword(input.password);
    return prisma.adminAccount.upsert({
      where: { emailIndex },
      update: {
        passwordHash,
        nameEnc: encryptField(input.name),
        role: input.role,
        isActive: true,
        failedAttempts: 0,
        lockedUntil: null,
      },
      create: {
        emailIndex,
        emailEnc: encryptField(input.email.toLowerCase().trim()),
        nameEnc: encryptField(input.name),
        passwordHash,
        role: input.role,
      },
    });
  }
}
