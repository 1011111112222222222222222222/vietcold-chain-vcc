import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { INITIAL_PRODUCTS, Product } from '@/lib/products-data';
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

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const FILE_PATH = path.join(DATA_DIR, 'site-products.json');
const CACHE_KEY = 'cms:site_products';
const CACHE_TTL_MS = 60_000;

async function getProductsData(): Promise<Product[]> {
  const cached = serverCache.get<Product[]>(CACHE_KEY);
  if (cached) {
    return cached;
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(content) as Product[];
    serverCache.set(CACHE_KEY, parsed, CACHE_TTL_MS);
    return parsed;
  } catch {
    try {
      await fs.writeFile(FILE_PATH, JSON.stringify(INITIAL_PRODUCTS, null, 2), 'utf-8');
    } catch (e) {
      console.error('Could not write initial site-products.json:', e);
    }
    serverCache.set(CACHE_KEY, INITIAL_PRODUCTS, CACHE_TTL_MS);
    return INITIAL_PRODUCTS;
  }
}

export async function GET() {
  try {
    const products = await getProductsData();
    return NextResponse.json(
      { success: true, data: products },
      {
        headers: {
          'Cache-Control': 'no-store, must-revalidate',
          'X-Cache-Store': 'VCC-RAM',
        },
      }
    );
  } catch {
    return NextResponse.json({ success: false, data: INITIAL_PRODUCTS });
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
    const products = await getProductsData();

    if (Array.isArray(body)) {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(FILE_PATH, JSON.stringify(body, null, 2), 'utf-8');
      serverCache.set(CACHE_KEY, body, CACHE_TTL_MS);
      serverCache.invalidatePrefix('db:products:');
      return NextResponse.json({ success: true, data: body });
    }

    const product: Product = body;
    const existingIdx = products.findIndex((p) => p.id === product.id);

    let updatedList: Product[];
    if (existingIdx > -1) {
      updatedList = products.map((p) => (p.id === product.id ? product : p));
    } else {
      updatedList = [product, ...products];
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(updatedList, null, 2), 'utf-8');

    // Update RAM cache & invalidate product query cache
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

    const products = await getProductsData();
    const filtered = products.filter((p) => p.id !== id);

    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(filtered, null, 2), 'utf-8');

    serverCache.set(CACHE_KEY, filtered, CACHE_TTL_MS);
    serverCache.invalidatePrefix('db:products:');

    return NextResponse.json({ success: true, data: filtered });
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
