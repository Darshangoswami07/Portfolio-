import { del, list, put } from '@vercel/blob';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const CV_PATHNAME = 'cv/darshan-goswami-cv.pdf';
const PUBLISHED_FILENAME = 'Darshan_Goswami_CV.pdf';
/** The real CV supplied by the user, staged for environments without a Blob token. */
const SEED_PATH = 'assets/cv/Darshan_Giri_Goswami_Professional_CV_Final.pdf';
const SEED_FILENAME = 'Darshan_Giri_Goswami_Professional_CV_Final.pdf';
export const MAX_CV_BYTES = 4 * 1024 * 1024;

export interface CvInfo {
  exists: boolean;
  url: string | null;
  filename: string;
  updatedAt: string | null;
  size: number | null;
  mimeType: string;
}

export const EMPTY_CV: CvInfo = {
  exists: false,
  url: null,
  filename: PUBLISHED_FILENAME,
  updatedAt: null,
  size: null,
  mimeType: 'application/pdf',
};

/** Dev-only in-memory driver so admin flows can be tested without a Blob token. */
const useMemoryStore =
  process.env.CV_STORE === 'memory' && process.env.NODE_ENV !== 'production';
const memoryKey = Symbol.for('portfolio.cv.memory');
interface MemoryCv {
  bytes: Uint8Array | null;
  updatedAt: string | null;
  filename: string;
}
const memory = (globalThis as Record<symbol, MemoryCv>)[memoryKey] ?? {
  bytes: null,
  updatedAt: null,
  filename: PUBLISHED_FILENAME,
};
(globalThis as Record<symbol, unknown>)[memoryKey] = memory;

function seedFile() {
  const path = resolve(process.cwd(), SEED_PATH);
  if (!existsSync(path)) return null;
  return { path, bytes: readFileSync(path), mtime: statSync(path).mtime };
}

if (useMemoryStore && memory.bytes === null) {
  const seed = seedFile();
  if (seed) {
    memory.bytes = new Uint8Array(seed.bytes);
    memory.updatedAt = seed.mtime.toISOString();
    memory.filename = SEED_FILENAME;
  }
}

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
    if (!memory.bytes) return EMPTY_CV;
    return {
      exists: true,
      url: '/api/cv/file',
      filename: memory.filename,
      updatedAt: memory.updatedAt,
      size: memory.bytes.length,
      mimeType: 'application/pdf',
    };
  }

  // Production uses Vercel Blob. If no token is configured, serve the real
  // staged CV so the public buttons are never dead links.
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) {
    const seed = seedFile();
    if (!seed) return EMPTY_CV;
    return {
      exists: true,
      url: '/api/cv/file',
      filename: SEED_FILENAME,
      updatedAt: seed.mtime.toISOString(),
      size: seed.bytes.length,
      mimeType: 'application/pdf',
    };
  }

  const { blobs } = await list({ prefix: CV_PATHNAME, token });
  const cv = blobs.find((blob) => blob.pathname === CV_PATHNAME);
  if (!cv) return EMPTY_CV;
  return {
    exists: true,
    url: cv.url,
    filename: PUBLISHED_FILENAME,
    updatedAt: cv.uploadedAt.toISOString(),
    size: cv.size,
    mimeType: 'application/pdf',
  };
}

export async function saveCv(file: File): Promise<CvInfo> {
  if (useMemoryStore) {
    memory.bytes = new Uint8Array(await file.arrayBuffer());
    memory.updatedAt = new Date().toISOString();
    memory.filename = PUBLISHED_FILENAME;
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
    memory.filename = PUBLISHED_FILENAME;
    return;
  }

  // The bundled seed is read-only; real deletion requires configured storage.
  if (!process.env.BLOB_READ_WRITE_TOKEN?.trim()) {
    throw new Error('BLOB_READ_WRITE_TOKEN is not configured. Cannot delete the published CV.');
  }

  const cv = await getCv();
  if (cv.url?.startsWith('http')) await del(cv.url, { token: blobToken() });
}

export function downloadUrl(info: CvInfo): string {
  if (!info.url) return '';
  const separator = info.url.includes('?') ? '&' : '?';
  return `${info.url}${separator}download=${encodeURIComponent(info.filename)}`;
}

/** Bytes served by /api/cv/file for the local seed / memory drivers. */
export async function readCvFile(): Promise<{
  bytes: Uint8Array;
  filename: string;
} | null> {
  if (useMemoryStore) {
    if (!memory.bytes) return null;
    return { bytes: memory.bytes, filename: memory.filename };
  }
  const seed = seedFile();
  if (!seed) return null;
  return { bytes: new Uint8Array(seed.bytes), filename: SEED_FILENAME };
}
