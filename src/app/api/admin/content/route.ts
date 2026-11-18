import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { DEFAULT_CMS_CONTENT, SiteCmsContent } from '@/lib/cms-content';
import { requireAdmin } from '@/server/auth';
import { serverCache } from '@/server/cache';
import {
  parseJsonBodyWithLimit,
  MAX_ADMIN_PAYLOAD_BYTES,
} from '@/server/security-pipeline';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const FILE_PATH = path.join(DATA_DIR, 'site-content.json');
const CACHE_KEY = 'cms:site_content';
const CACHE_TTL_MS = 60_000; // 60 seconds RAM cache

async function ensureDataFile(): Promise<SiteCmsContent> {
  const cached = serverCache.get<SiteCmsContent>(CACHE_KEY);
  if (cached) {
    return cached;
  }

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const content = await fs.readFile(FILE_PATH, 'utf-8');
    const parsed = JSON.parse(content) as SiteCmsContent;
    serverCache.set(CACHE_KEY, parsed, CACHE_TTL_MS);
    return parsed;
  } catch {
    try {
      await fs.writeFile(FILE_PATH, JSON.stringify(DEFAULT_CMS_CONTENT, null, 2), 'utf-8');
    } catch (e) {
      console.error('Could not write initial site-content.json:', e);
    }
    serverCache.set(CACHE_KEY, DEFAULT_CMS_CONTENT, CACHE_TTL_MS);
    return DEFAULT_CMS_CONTENT;
  }
}

export async function GET() {
  try {
    const content = await ensureDataFile();
    return NextResponse.json(
      { success: true, data: content },
      {
        headers: {
          'Cache-Control': 'no-store, must-revalidate',
          'X-Cache-Store': 'VCC-RAM',
        },
      }
    );
  } catch (error) {
    console.error('Failed to get CMS content:', error);
    return NextResponse.json({ success: false, data: DEFAULT_CMS_CONTENT });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const parsedBody = await parseJsonBodyWithLimit<Partial<SiteCmsContent>>(
      req,
      MAX_ADMIN_PAYLOAD_BYTES
    );
    if (!parsedBody.ok) {
      return NextResponse.json(
        { success: false, message: parsedBody.message },
        { status: parsedBody.status }
      );
    }

    const current = await ensureDataFile();
    const merged: SiteCmsContent = { ...current, ...parsedBody.data };

    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(merged, null, 2), 'utf-8');

    // Immediately update RAM cache so all visitors see new content right away
    serverCache.set(CACHE_KEY, merged, CACHE_TTL_MS);

    return NextResponse.json({ success: true, data: merged });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED') {
      return NextResponse.json(
        { success: false, message: 'Bạn không có quyền quản trị' },
        { status: 403 }
      );
    }
    console.error('Failed to save CMS content:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Lỗi khi lưu dữ liệu' },
      { status: 500 }
    );
  }
}
