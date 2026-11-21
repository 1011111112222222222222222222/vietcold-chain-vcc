import { NextResponse } from 'next/server';
import prisma from '@/server/db';
import { DEFAULT_CMS_CONTENT, SiteCmsContent } from '@/lib/cms-content';
import { requireAdmin } from '@/server/auth';
import { serverCache } from '@/server/cache';
import {
  parseJsonBodyWithLimit,
  MAX_ADMIN_PAYLOAD_BYTES,
} from '@/server/security-pipeline';

const CACHE_KEY = 'cms:site_content';
const CACHE_TTL_MS = 60_000; // 60 seconds RAM cache

async function getSiteContent(): Promise<SiteCmsContent> {
  const cached = serverCache.get<SiteCmsContent>(CACHE_KEY);
  if (cached) {
    return cached;
  }

  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { id: 'global_cms' },
    });
    if (setting?.content && typeof setting.content === 'object') {
      const content = setting.content as unknown as SiteCmsContent;
      serverCache.set(CACHE_KEY, content, CACHE_TTL_MS);
      return content;
    }
  } catch (dbErr) {
    console.warn('PostgreSQL query in /api/admin/content failed:', dbErr);
  }

  serverCache.set(CACHE_KEY, DEFAULT_CMS_CONTENT, CACHE_TTL_MS);
  return DEFAULT_CMS_CONTENT;
}

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(
      { success: true, data: content },
      {
        headers: {
          'Cache-Control': 'no-store, must-revalidate',
          'X-Cache-Store': 'VCC-POSTGRES-RAM',
        },
      }
    );
  } catch (error) {
    console.error('Failed to get CMS content from PostgreSQL:', error);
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

    const current = await getSiteContent();
    const merged: SiteCmsContent = { ...current, ...parsedBody.data };

    // Persist directly to PostgreSQL SiteSetting table
    await prisma.siteSetting.upsert({
      where: { id: 'global_cms' },
      update: { content: merged as any },
      create: { id: 'global_cms', content: merged as any },
    });

    // Invalidate public & admin RAM cache so changes reflect instantly
    serverCache.set(CACHE_KEY, merged, CACHE_TTL_MS);
    serverCache.set('cms:public_content', merged, CACHE_TTL_MS);

    return NextResponse.json({ success: true, data: merged });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED') {
      return NextResponse.json(
        { success: false, message: 'Bạn không có quyền quản trị' },
        { status: 403 }
      );
    }
    console.error('Failed to save CMS content to PostgreSQL:', error);
    return NextResponse.json(
      { success: false, message: error?.message || 'Lỗi khi lưu dữ liệu' },
      { status: 500 }
    );
  }
}
