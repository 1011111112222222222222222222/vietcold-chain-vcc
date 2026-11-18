/**
 * Create or update a staff account in the dedicated, encrypted `admin_accounts` table.
 *
 * Usage:
 *   ADMIN_EMAIL=you@company.vn ADMIN_NAME="Super Admin" ADMIN_ROLE=ADMIN npm run admin:create
 *   (optional) ADMIN_PASSWORD=...   -> if omitted a strong random password is generated and printed ONCE.
 */
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { PrismaClient } from '@prisma/client';

// Minimal .env loader (no extra dependency)
for (const file of ['.env', '.env.local']) {
  const p = path.join(process.cwd(), file);
  if (!fs.existsSync(p)) continue;
  for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

async function main() {
  const { emailBlindIndex, hashAdminPassword, encryptField } = await import('../src/server/admin-crypto');
  const prisma = new PrismaClient();

  const email = process.env.ADMIN_EMAIL;
  if (!email) throw new Error('Thiếu ADMIN_EMAIL');
  const role = (process.env.ADMIN_ROLE || 'ADMIN').toUpperCase();
  if (!['ADMIN', 'MANAGER', 'SALE'].includes(role)) throw new Error('ADMIN_ROLE phải là ADMIN | MANAGER | SALE');
  const name = process.env.ADMIN_NAME || 'VCC Super Admin';

  let password = process.env.ADMIN_PASSWORD;
  let generated = false;
  if (!password) {
    password = crypto.randomBytes(12).toString('base64url');
    generated = true;
  }
  if (password.length < 10) throw new Error('Mật khẩu phải từ 10 ký tự');

  const emailIndex = emailBlindIndex(email);
  const passwordHash = await hashAdminPassword(password);

  await prisma.adminAccount.upsert({
    where: { emailIndex },
    update: { passwordHash, nameEnc: encryptField(name), role, isActive: true, failedAttempts: 0, lockedUntil: null },
    create: {
      emailIndex,
      emailEnc: encryptField(email.toLowerCase().trim()),
      nameEnc: encryptField(name),
      passwordHash,
      role,
    },
  });

  console.log(`✅ Đã lưu tài khoản ${role} (mã hoá trong bảng admin_accounts)`);
  if (generated) console.log(`🔑 Mật khẩu tạo ngẫu nhiên (chỉ hiện 1 lần, hãy ghi lại): ${password}`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error('❌', e.message || e);
  process.exit(1);
});
