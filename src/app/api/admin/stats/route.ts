import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { requireStaff } from '@/server/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireStaff();
    const stats = await OrderService.getStats();
    return NextResponse.json({ success: true, data: stats });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ success: false, message: 'Lỗi tải thống kê' }, { status: 500 });
  }
}
