import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { updateOrderStatusSchema } from '@/server/validations/order.schema';
import { requireStaff } from '@/server/auth';
import { sendOrderStatusEmail, sendRfqAcceptedEmail, sendPaymentEmail, sendAdminEmail } from '@/lib/mailer';

export const dynamic = 'force-dynamic';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await requireStaff();
    const order = await OrderService.getOrderById(params.id);
    if (!order) {
      return NextResponse.json({ success: false, message: 'Không tìm thấy đơn hàng' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: order });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    return NextResponse.json({ success: false, message: 'Lỗi tải đơn hàng' }, { status: 500 });
  }
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    await requireStaff();

    const body = await req.json();
    const validated = updateOrderStatusSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await OrderService.updateOrderStatus(params.id, validated.data);
    try {
      await sendOrderStatusEmail(updated);
      if (updated.status === 'contacting' && updated.orderType === 'B2B_RFQ') {
        await sendRfqAcceptedEmail(updated);
      }
      if (validated.data.paymentStatus && updated.orderType === 'B2C_RETAIL') {
        await sendPaymentEmail(updated);
      }
      await sendAdminEmail(
        `[Cập nhật đơn] #${updated.orderNumber}`,
        'Trạng thái đơn hàng đã được cập nhật',
        [
          { label: 'Mã đơn', value: updated.orderNumber },
          { label: 'Trạng thái', value: updated.status },
          { label: 'Khách hàng', value: updated.customerName },
          { label: 'Thanh toán', value: updated.paymentStatus },
        ]
      );
    } catch (mailError) {
      console.error('Gửi email trạng thái đơn hàng thất bại:', mailError);
    }
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error updating order:', error);
    return NextResponse.json({ success: false, message: 'Lỗi cập nhật đơn hàng' }, { status: 500 });
  }
}
