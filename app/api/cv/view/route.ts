import { NextResponse } from 'next/server';
import { getCv } from '@/lib/cv-store';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const info = await getCv().catch(() => null);
  if (!info?.exists || !info.url) {
    return NextResponse.json({ error: 'No CV is currently available.' }, { status: 404 });
  }
  const target = info.url.startsWith('/') ? new URL(info.url, request.url) : info.url;
  return NextResponse.redirect(target, 307);
}
