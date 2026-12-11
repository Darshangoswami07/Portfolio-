import { NextResponse } from 'next/server';
import { readMemoryCv } from '@/lib/cv-store';

/** Only used by the dev-only in-memory CV store; production serves from Vercel Blob. */
export async function GET(request: Request) {
  const bytes = await readMemoryCv();
  if (!bytes) return NextResponse.json({ error: 'No CV is currently available.' }, { status: 404 });

  const wantsDownload = new URL(request.url).searchParams.has('download');
  const buffer = Uint8Array.from(bytes).buffer as ArrayBuffer;
  return new NextResponse(new Blob([buffer], { type: 'application/pdf' }), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${wantsDownload ? 'attachment' : 'inline'}; filename="Darshan_Goswami_CV.pdf"`,
      'Cache-Control': 'no-store',
    },
  });
}
