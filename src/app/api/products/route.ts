import { NextResponse } from 'next/server';
import { ProductService } from '@/server/services/product.service';
import { productSchema } from '@/server/validations/product.schema';
import { requireAdmin } from '@/server/auth';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const isRetailParam = searchParams.get('isRetail');
    const search = searchParams.get('search') || undefined;

    const isRetail = isRetailParam !== null ? isRetailParam === 'true' : undefined;

    const products = await ProductService.getProducts({
      category,
      isRetail,
      search,
      isActive: true,
    });

    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { success: false, message: 'Không thể tải danh sách sản phẩm' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const body = await req.json();
    const validated = productSchema.safeParse(body);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const product = await ProductService.upsertProduct(validated.data);
    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 });
    }
    console.error('Error saving product:', error);
    return NextResponse.json(
      { success: false, message: 'Lỗi khi lưu thông tin sản phẩm' },
      { status: 500 }
    );
  }
}
