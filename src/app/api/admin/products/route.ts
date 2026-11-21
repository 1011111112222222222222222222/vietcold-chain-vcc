import { NextResponse } from 'next/server';
import { Product } from '@/lib/products-data';
import { ProductService } from '@/server/services/product.service';
import { requireAdmin } from '@/server/auth';
import { serverCache } from '@/server/cache';
import {
  parseJsonBodyWithLimit,
  MAX_ADMIN_PAYLOAD_BYTES,
} from '@/server/security-pipeline';

function authError(error: any) {
  return error?.message === 'UNAUTHORIZED'
    ? NextResponse.json({ success: false, message: 'Bạn không có quyền quản trị' }, { status: 403 })
    : null;
}

const CACHE_KEY = 'cms:site_products';
const CACHE_TTL_MS = 60_000;

export async function GET() {
  try {
    const cached = serverCache.get<Product[]>(CACHE_KEY);
    if (cached) {
      return NextResponse.json(
        { success: true, data: cached },
        {
          headers: {
            'Cache-Control': 'no-store, must-revalidate',
            'X-Cache-Store': 'VCC-RAM-HIT',
          },
        }
      );
    }

    // Read directly from PostgreSQL
    const dbProducts = await ProductService.getProducts();
    serverCache.set(CACHE_KEY, dbProducts, CACHE_TTL_MS);
    return NextResponse.json(
      { success: true, data: dbProducts },
      {
        headers: {
          'Cache-Control': 'no-store, must-revalidate',
          'X-Cache-Store': 'VCC-POSTGRES',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching admin products from PostgreSQL:', error);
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
    const body = parsedBody.data;

    // A. Batch update (array of products)
    if (Array.isArray(body)) {
      for (const item of body) {
        await ProductService.upsertProduct(item);
      }
      serverCache.set(CACHE_KEY, body, CACHE_TTL_MS);
      serverCache.invalidatePrefix('db:products:');
      return NextResponse.json({ success: true, data: body });
    }

    // B. Single product upsert into PostgreSQL
    const product: Product = body;
    await ProductService.upsertProduct(product);

    // Fetch fresh list from PostgreSQL
    const updatedList = await ProductService.getProducts();
    serverCache.set(CACHE_KEY, updatedList, CACHE_TTL_MS);
    serverCache.invalidatePrefix('db:products:');

    return NextResponse.json({ success: true, data: updatedList });
  } catch (error: any) {
    return (
      authError(error) ||
      NextResponse.json(
        { success: false, message: error?.message || 'Lỗi khi lưu sản phẩm' },
        { status: 500 }
      )
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, message: 'Thiếu id sản phẩm' }, { status: 400 });
    }

    // Delete directly from PostgreSQL
    await ProductService.deleteProduct(id);

    const updatedList = await ProductService.getProducts().catch(() => []);
    serverCache.set(CACHE_KEY, updatedList, CACHE_TTL_MS);
    serverCache.invalidatePrefix('db:products:');

    return NextResponse.json({ success: true, data: updatedList });
  } catch (error: any) {
    return (
      authError(error) ||
      NextResponse.json(
        { success: false, message: error?.message || 'Lỗi khi xóa sản phẩm' },
        { status: 500 }
      )
    );
  }
}
