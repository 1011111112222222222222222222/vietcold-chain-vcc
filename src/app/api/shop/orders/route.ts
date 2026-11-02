import { NextResponse } from 'next/server';
import { OrderService } from '@/server/services/order.service';
import { retailOrderSchema } from '@/server/validations/order.schema';
import { getSession } from '@/server/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = retailOrderSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const session = await getSession();
    const order = await OrderService.createRetailOrder(validated.data, session?.userId);

    return NextResponse.json(
      {
        success: true,
        message: 'Đơn hàng đã được khởi tạo thành công.',
        data: order,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting retail order:', error);
    return NextResponse.json(
      { success: false, message: 'Đã xảy ra lỗi khi tạo đơn hàng. Vui lòng thử lại.' },
      { status: 500 }
    );
  }
}
