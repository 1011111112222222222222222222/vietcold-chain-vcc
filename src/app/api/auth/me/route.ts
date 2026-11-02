import { NextResponse } from 'next/server';
import { getSession } from '@/server/auth';
import { UserService } from '@/server/services/user.service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const user = await UserService.getUserById(session.userId);
    if (!user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    return NextResponse.json({ authenticated: true, user });
  } catch (error) {
    console.error('Session error:', error);
    return NextResponse.json({ authenticated: false, user: null }, { status: 500 });
  }
}
