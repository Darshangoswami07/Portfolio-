import { NextResponse } from 'next/server';
import { EMPTY_CV, getCv } from '@/lib/cv-store';

export const dynamic = 'force-dynamic';

/** Public: anyone can read which CV is currently published. No auth required. */
export async function GET() {
  try {
    const info = await getCv();
    return NextResponse.json(info, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json(EMPTY_CV, { headers: { 'Cache-Control': 'no-store' } });
  }
}
