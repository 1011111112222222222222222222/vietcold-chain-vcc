import { NextResponse } from 'next/server';
import { ProductService } from '@/server/services/product.service';
import { productSchema } from '@/server/validations/product.schema';
import { requireAdmin } from '@/server/auth';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const product = await ProductService.getProductByIdOrSlug(params.id);
    if (!product) {
      return NextResponse.json({ success: false, message: 'Không tìm thấy sản phẩm' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error('Error fetching product detail:', error);
    return NextResponse.json({ success: false, message: 'Lỗi tải chi tiết sản phẩm' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();

    const body = await req.json();
    const validated = productSchema.safeParse({ ...body, id: params.id });

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const updated = await ProductService.upsertProduct(validated.data);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error updating product:', error);
    return NextResponse.json({ success: false, message: 'Lỗi khi cập nhật sản phẩm' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await requireAdmin();
    await ProductService.deleteProduct(params.id);
    return NextResponse.json({ success: true, message: 'Đã xóa sản phẩm thành công' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error deleting product:', error);
    return NextResponse.json({ success: false, message: 'Lỗi khi xóa sản phẩm' }, { status: 500 });
  }
}
