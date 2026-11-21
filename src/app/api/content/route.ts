import { NextResponse } from 'next/server';
import prisma from '@/server/db';
import { serverCache } from '@/server/cache';
import { DEFAULT_CMS_CONTENT } from '@/lib/cms-content';

const CACHE_KEY = 'cms:public_content';
const CACHE_TTL_MS = 60_000;

export async function GET() {
  try {
    const cached = serverCache.get<any>(CACHE_KEY);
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

    const setting = await prisma.siteSetting.findUnique({
      where: { id: 'global_cms' },
    });

    if (setting?.content) {
      serverCache.set(CACHE_KEY, setting.content, CACHE_TTL_MS);
      return NextResponse.json(
        { success: true, data: setting.content },
        {
          headers: {
            'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
            'X-Cache-Store': 'VCC-POSTGRES',
          },
        }
      );
    }

    return NextResponse.json({ success: true, data: DEFAULT_CMS_CONTENT });
  } catch (error) {
    console.error('Error fetching public content from PostgreSQL:', error);
    return NextResponse.json({ success: true, data: DEFAULT_CMS_CONTENT });
  }
}
