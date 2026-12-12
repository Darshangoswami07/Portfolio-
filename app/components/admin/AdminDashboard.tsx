'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Download, ExternalLink, FileText, LogOut, Trash2, UploadCloud, X } from 'lucide-react';
import Link from 'next/link';
import type { CvInfo } from '@/lib/cv-store';
import { site } from '@/app/data/site';

function formatSize(bytes: number | null): string {
  if (!bytes) return 'unknown size';
  return `${(bytes / 1024).toFixed(0)} KB`;
}

function formatDate(value: string | null): string {
  if (!value) return 'Unknown';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export default function AdminDashboard({ initialCv }: { initialCv: CvInfo }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const [cv, setCv] = useState(initialCv);
  const [busy, setBusy] = useState<'upload' | 'delete' | null>(null);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [confirming, setConfirming] = useState(false);

  const upload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('file');
    if (!(file instanceof File) || file.size === 0) {
      setMessage({ text: 'Choose a PDF file first.', error: true });
      return;
    }

    setBusy('upload');
    setMessage(null);
    try {
      const response = await fetch('/api/admin/cv', { method: 'PUT', body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Upload failed.');
      setCv(data as CvInfo);
      setMessage({ text: 'CV saved. Public buttons now use this file.', error: false });
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Upload failed.', error: true });
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy('delete');
    setMessage(null);
    try {
      const response = await fetch('/api/admin/cv', { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Delete failed.');
      setCv({
        exists: false,
        url: null,
        filename: 'Darshan_Goswami_CV.pdf',
        updatedAt: null,
        size: null,
        mimeType: 'application/pdf',
      });
      setMessage({ text: 'CV removed. Public buttons are now hidden.', error: false });
      setConfirming(false);
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Delete failed.', error: true });
    } finally {
      setBusy(null);
    }
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  return (
    <main className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link href="/" className="text-sm text-blue-600 dark:text-cyan-400 hover:underline">
              ← Back to site
            </Link>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
              CV Manager
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Signed in as {site.name}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-400/60 transition-colors"
          >
            <LogOut size={15} />
            Log out
          </button>
        </div>

        {message && (
          <p
            role="status"
            aria-live="polite"
            className={`mb-6 rounded-xl px-4 py-3 text-sm ${
              message.error
                ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                : 'bg-green-500/10 text-green-700 dark:text-green-400'
            }`}
          >
            {message.text}
          </p>
        )}

        <div className="surface-card glow-border p-6 sm:p-8 mb-8">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">
            {cv.exists ? 'Replace CV' : 'Upload CV'}
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
            PDF only · maximum 4 MB. Uploading replaces the current file.
          </p>

          <form onSubmit={upload} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label htmlFor="cv-file" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                CV file
              </label>
              <input
                ref={fileInputRef}
                id="cv-file"
                name="file"
                type="file"
                accept="application/pdf,.pdf"
                className="block w-full text-sm text-zinc-600 dark:text-zinc-300 file:mr-4 file:rounded-full file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={busy !== null}
              className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              <UploadCloud size={16} />
              {busy === 'upload' ? 'Uploading…' : cv.exists ? 'Replace CV' : 'Upload CV'}
            </button>
          </form>
        </div>

        <div className="surface-card glow-border p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1 flex items-center gap-2">
                <FileText size={18} className="text-blue-500 dark:text-cyan-400" />
                Current CV
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {cv.exists
                  ? `${cv.filename} · PDF · ${formatSize(cv.size)} · Last updated: ${formatDate(cv.updatedAt)}`
                  : 'No CV uploaded'}
              </p>
            </div>
            {cv.exists && (
              <div className="flex flex-wrap gap-3">
                <a
                  href="/api/cv/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-400/60 transition-colors"
                >
                  <ExternalLink size={15} />
                  Preview
                </a>
                <a
                  href="/api/cv/download"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-blue-400/60 transition-colors"
                >
                  <Download size={15} />
                  Download
                </a>
              </div>
            )}
          </div>

          {cv.exists ? (
            <div className="h-[28rem] overflow-hidden rounded-xl border border-zinc-900/10 dark:border-white/10 bg-white">
              <iframe src="/api/cv/view" title="CV preview" className="h-full w-full" />
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-zinc-900/15 dark:border-white/15 px-4 py-10 text-center text-sm text-zinc-500 dark:text-zinc-400">
              Nothing to preview yet. Upload a PDF to publish it on the site.
            </p>
          )}
        </div>

        {cv.exists && (
          <div className="surface-card glow-border p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-1">Remove CV</h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">
              This deletes the stored file. Public View and Download buttons will be hidden.
            </p>

            {confirming ? (
              <div
                role="alertdialog"
                aria-label="Confirm CV removal"
                className="rounded-xl border border-red-500/30 bg-red-500/5 p-5"
              >
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 mb-4">
                  Remove the current CV permanently? This cannot be undone.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    ref={confirmRef}
                    type="button"
                    onClick={remove}
                    disabled={busy !== null}
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
                  >
                    <Trash2 size={15} />
                    {busy === 'delete' ? 'Removing…' : 'Yes, remove CV'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    <X size={15} />
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setConfirming(true);
                  window.setTimeout(() => confirmRef.current?.focus(), 0);
                }}
                className="inline-flex items-center gap-2 rounded-full border border-red-500/30 px-5 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={15} />
                Remove CV…
              </button>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
