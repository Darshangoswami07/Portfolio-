import { NextResponse } from 'next/server';
import { downloadUrl, getCv } from '@/lib/cv-store';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const info = await getCv().catch(() => null);
  if (!info?.exists) {
    return NextResponse.json({ error: 'No CV is currently available.' }, { status: 404 });
  }
  const target = downloadUrl(info);
  return NextResponse.redirect(
    target.startsWith('/') ? new URL(target, request.url) : target,
    307
  );
}
