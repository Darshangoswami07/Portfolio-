import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { deleteCv, isPdf, saveCv, validateCvFile } from '@/lib/cv-store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Every mutation checks the signed session cookie on the server. */
export async function PUT(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Expected a multipart form upload.' }, { status: 400 });
  }

  const file = form.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No file was uploaded.' }, { status: 400 });
  }

  const validationError = validateCvFile(file);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }
  if (!(await isPdf(file))) {
    return NextResponse.json({ error: 'The file is not a valid PDF.' }, { status: 400 });
  }

  try {
    const info = await saveCv(file);
    return NextResponse.json(info);
  } catch (error) {
    console.error('CV upload failed', error);
    return NextResponse.json({ error: 'Upload failed. Check Vercel Blob configuration.' }, { status: 500 });
  }
}

export async function DELETE() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    await deleteCv();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('CV delete failed', error);
    return NextResponse.json({ error: 'Delete failed. Check Vercel Blob configuration.' }, { status: 500 });
  }
}
