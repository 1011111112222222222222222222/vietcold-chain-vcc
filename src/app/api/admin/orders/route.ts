import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { requireStaff } from '@/server/auth';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    await requireStaff();

    const { searchParams } = new URL(req.url);
    const orderType = searchParams.get('orderType') || undefined;
    const status = searchParams.get('status') || undefined;
    const search = searchParams.get('search') || undefined;
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '50', 10);

    const result = await OrderService.getOrders({
      orderType,
      status,
      search,
      page,
      limit,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error fetching admin orders:', error);
    return NextResponse.json({ success: false, message: 'Lỗi tải danh sách đơn hàng' }, { status: 500 });
  }
}
