import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { put } from '@vercel/blob';

const CV_PATHNAME = 'cv/darshan-goswami-cv.pdf';
const MAX_BYTES = 4 * 1024 * 1024;
const DEFAULT_FILE = 'assets/cv/Darshan_Giri_Goswami_Professional_CV_Final.pdf';

/** Read BLOB_READ_WRITE_TOKEN from the environment, then .env.local / .env. */
function tokenFromDotEnv(file) {
  if (!existsSync(file)) return null;
  const line = readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .find((l) => /^\s*BLOB_READ_WRITE_TOKEN\s*=/.test(l));
  if (!line) return null;
  const value = line.split('=').slice(1).join('=').trim().replace(/^["']|["']$/g, '');
  return value || null;
}

const token =
  process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
  tokenFromDotEnv(resolve('.env.local')) ||
  tokenFromDotEnv(resolve('.env'));

if (!token) {
  console.error('BLOB_READ_WRITE_TOKEN is not set. Add it to .env.local or your shell environment.');
  process.exit(1);
}

const file = resolve(process.argv[2] || DEFAULT_FILE);
if (!existsSync(file)) {
  console.error(`CV file not found: ${file}`);
  process.exit(1);
}

const bytes = readFileSync(file);
if (bytes.length === 0) {
  console.error('The CV file is empty.');
  process.exit(1);
}
if (bytes.length > MAX_BYTES) {
  console.error(`The CV file is ${bytes.length} bytes; the limit is ${MAX_BYTES} bytes (4 MB).`);
  process.exit(1);
}
if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') {
  console.error('The CV file is not a valid PDF.');
  process.exit(1);
}

try {
  const result = await put(CV_PATHNAME, bytes, {
    access: 'public',
    token,
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/pdf',
    cacheControlMaxAge: 60,
  });
  console.log('CV uploaded to Vercel Blob.');
  console.log('URL:', result.url);
  console.log('Updated:', new Date().toISOString());
  console.log('Public buttons now use this file. No redeploy is needed for the upload itself.');
} catch (error) {
  console.error('Upload failed:', error instanceof Error ? error.message : error);
  process.exit(1);
}
