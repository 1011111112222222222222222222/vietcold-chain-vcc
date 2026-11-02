import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { rfqOrderSchema } from '@/server/validations/order.schema';
import { getSession } from '@/server/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = rfqOrderSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const session = await getSession();
    const order = await OrderService.createRfqOrder(validated.data, session?.userId);

    return NextResponse.json(
      {
        success: true,
        message: 'Yêu cầu báo giá đã được tiếp nhận thành công. Bộ phận kinh doanh sẽ liên hệ trong 24-48 giờ.',
        data: order,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting RFQ:', error);
    return NextResponse.json(
      { success: false, message: 'Đã xảy ra lỗi khi gửi yêu cầu báo giá. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
