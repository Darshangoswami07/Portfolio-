import { del, list, put } from '@vercel/blob';

const CV_PATHNAME = 'cv/darshan-goswami-cv.pdf';
const DOWNLOAD_FILENAME = 'Darshan_Goswami_CV.pdf';
export const MAX_CV_BYTES = 4 * 1024 * 1024;

export interface CvInfo {
  exists: boolean;
  url: string | null;
  filename: string;
  updatedAt: string | null;
}

/** Dev-only in-memory driver so the admin flow can be exercised without a Blob token. */
const useMemoryStore =
  process.env.CV_STORE === 'memory' && process.env.NODE_ENV !== 'production';
const memoryKey = Symbol.for('portfolio.cv.memory');
const memory = (globalThis as Record<symbol, { bytes: Uint8Array | null; updatedAt: string | null }>)[
  memoryKey
] ?? { bytes: null, updatedAt: null };
(globalThis as Record<symbol, unknown>)[memoryKey] = memory;

function blobToken(): string {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) throw new Error('BLOB_READ_WRITE_TOKEN is not configured.');
  return token;
}

/** Server-side validation: PDF signature and a 4 MB ceiling. */
export function validateCvFile(file: File): string | null {
  if (file.type !== 'application/pdf') return 'Only PDF files are accepted.';
  if (file.size === 0) return 'The uploaded file is empty.';
  if (file.size > MAX_CV_BYTES) return 'The file must be 4 MB or smaller.';
  return null;
}

async function hasPdfSignature(file: File): Promise<boolean> {
  const header = new Uint8Array(await file.slice(0, 5).arrayBuffer());
  return (
    header.length === 5 &&
    header[0] === 0x25 &&
    header[1] === 0x50 &&
    header[2] === 0x44 &&
    header[3] === 0x46 &&
    header[4] === 0x2d
  );
}

export async function isPdf(file: File): Promise<boolean> {
  return hasPdfSignature(file);
}

export async function getCv(): Promise<CvInfo> {
  if (useMemoryStore) {
    return {
      exists: memory.bytes !== null,
      url: memory.bytes !== null ? '/api/cv/file' : null,
      filename: DOWNLOAD_FILENAME,
      updatedAt: memory.updatedAt,
    };
  }

  const { blobs } = await list({ prefix: CV_PATHNAME, token: blobToken() });
  const cv = blobs.find((blob) => blob.pathname === CV_PATHNAME);
  if (!cv) {
    return { exists: false, url: null, filename: DOWNLOAD_FILENAME, updatedAt: null };
  }
  return {
    exists: true,
    url: cv.url,
    filename: DOWNLOAD_FILENAME,
    updatedAt: cv.uploadedAt.toISOString(),
  };
}

export async function saveCv(file: File): Promise<CvInfo> {
  if (useMemoryStore) {
    memory.bytes = new Uint8Array(await file.arrayBuffer());
    memory.updatedAt = new Date().toISOString();
    return getCv();
  }

  await put(CV_PATHNAME, file, {
    access: 'public',
    token: blobToken(),
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/pdf',
    cacheControlMaxAge: 60,
  });
  return getCv();
}

export async function deleteCv(): Promise<void> {
  if (useMemoryStore) {
    memory.bytes = null;
    memory.updatedAt = null;
    return;
  }

  const cv = await getCv();
  if (cv.url) await del(cv.url, { token: blobToken() });
}

export function downloadUrl(info: CvInfo): string {
  if (!info.url) return '';
  const separator = info.url.includes('?') ? '&' : '?';
  return `${info.url}${separator}download=${encodeURIComponent(info.filename)}`;
}

export async function readMemoryCv(): Promise<Uint8Array | null> {
  return memory.bytes;
}
