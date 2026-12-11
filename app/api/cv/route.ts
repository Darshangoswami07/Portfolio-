import { NextResponse } from 'next/server';
import { getCv, type CvInfo } from '@/lib/cv-store';

export const dynamic = 'force-dynamic';

const EMPTY: CvInfo = {
  exists: false,
  url: null,
  filename: 'Darshan_Goswami_CV.pdf',
  updatedAt: null,
};

export async function GET() {
  try {
    const info = await getCv();
    return NextResponse.json(info, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json(EMPTY, { headers: { 'Cache-Control': 'no-store' } });
  }
}
