import { NextResponse } from 'next/server';
import { readCvFile } from '@/lib/cv-store';

/** Serves the real staged CV when public blob storage is not configured. */
export async function GET(request: Request) {
  const file = await readCvFile();
  if (!file) return NextResponse.json({ error: 'No CV is currently available.' }, { status: 404 });

  const wantsDownload = new URL(request.url).searchParams.has('download');
  const buffer = Uint8Array.from(file.bytes).buffer as ArrayBuffer;
  return new NextResponse(new Blob([buffer], { type: 'application/pdf' }), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `${wantsDownload ? 'attachment' : 'inline'}; filename="${file.filename}"`,
      'Cache-Control': 'no-store',
    },
  });
}
