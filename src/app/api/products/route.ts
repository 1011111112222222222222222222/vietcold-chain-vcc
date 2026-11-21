import { NextResponse } from 'next/server';
import { ProductService } from '@/server/services/product.service';
import { productSchema } from '@/server/validations/product.schema';
import { requireAdmin } from '@/server/auth';
import { serverCache } from '@/server/cache';
import {
  withDbTimeout,
  parseJsonBodyWithLimit,
  MAX_ADMIN_PAYLOAD_BYTES,
} from '@/server/security-pipeline';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category') || undefined;
    const isRetailParam = searchParams.get('isRetail');
    const search = searchParams.get('search') || undefined;

    const isRetail = isRetailParam !== null ? isRetailParam === 'true' : undefined;
    const cacheKey = `db:products:${category || 'all'}:${String(isRetail)}:${search || ''}`;

    const cached = serverCache.get<any[]>(cacheKey);
    if (cached) {
      return NextResponse.json(
        { success: true, data: cached },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
            'X-Cache-Store': 'VCC-RAM-HIT',
          },
        }
      );
    }

    try {
      const products = await withDbTimeout(
        ProductService.getProducts({
          category,
          isRetail,
          search,
          isActive: true,
        }),
        3500
      );

      if (products && products.length > 0) {
        serverCache.set(cacheKey, products, 60_000);
        return NextResponse.json(
          { success: true, data: products },
          {
            headers: {
              'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
              'X-Cache-Store': 'VCC-RAM-MISS',
            },
          }
        );
      }
    } catch (err) {
      console.warn('PostgreSQL query in /api/products failed:', err);
    }

    serverCache.set(cacheKey, [], 10_000);
    return NextResponse.json({ success: true, data: [] });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ success: false, data: [] });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const parsedBody = await parseJsonBodyWithLimit<any>(req, MAX_ADMIN_PAYLOAD_BYTES);
    if (!parsedBody.ok) {
      return NextResponse.json(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }

    const validated = productSchema.safeParse(parsedBody.data);

    if (!validated.success) {
      return NextResponse.json(
        { success: false, errors: validated.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const product = await withDbTimeout(
      ProductService.upsertProduct(validated.data),
      4000
    );
    serverCache.invalidatePrefix('db:products:');
    return NextResponse.json({ success: true, data: product }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED') {
      return NextResponse.json(
        { success: false, message: 'Bạn không có quyền quản trị' },
        { status: 403 }
      );
    }
    console.error('Error saving product:', error);
    return NextResponse.json(
      { success: false, message: 'Lỗi khi lưu thông tin sản phẩm' },
      { status: 500 }
    );
  }
}
