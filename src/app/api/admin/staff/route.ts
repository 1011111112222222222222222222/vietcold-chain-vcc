import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdmin } from '@/server/auth';
import { AdminAccountService } from '@/server/services/admin-account.service';

export const dynamic = 'force-dynamic';

const createSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  password: z.string().min(10, 'Mật khẩu tối thiểu 10 ký tự'),
  role: z.enum(['MANAGER', 'SALE']),
});

const updateSchema = z.object({
  id: z.string().min(1),
  password: z.string().min(10, 'Mật khẩu tối thiểu 10 ký tự').optional(),
  isActive: z.boolean().optional(),
});

function fail(error: any) {
  const map: Record<string, [string, number]> = {
    UNAUTHORIZED: ['Chỉ Super Admin mới có quyền này', 403],
    EMAIL_EXISTS: ['Email này đã có tài khoản', 409],
    NOT_FOUND: ['Không tìm thấy tài khoản', 404],
    PROTECTED_ADMIN: ['Không thể thay đổi tài khoản Super Admin qua giao diện', 403],
  };
  const hit = map[error?.message];
  if (hit) return NextResponse.json({ success: false, message: hit[0] }, { status: hit[1] });
  console.error('Staff API error:', error?.message || error);
  return NextResponse.json({ success: false, message: 'Lỗi máy chủ' }, { status: 500 });
}

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json({ success: true, data: await AdminAccountService.list() });
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const parsed = createSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message || 'Dữ liệu không hợp lệ' }, { status: 400 });
    }
    const id = await AdminAccountService.createStaff(parsed.data);
    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch (e) {
    return fail(e);
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdmin();
    const parsed = updateSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ success: false, message: parsed.error.issues[0]?.message || 'Dữ liệu không hợp lệ' }, { status: 400 });
    }
    const { id, ...rest } = parsed.data;
    await AdminAccountService.updateStaff(id, rest);
    return NextResponse.json({ success: true });
  } catch (e) {
    return fail(e);
  }
}
