'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Download,
  Eye,
  ExternalLink,
  FileText,
  LockKeyhole,
  LogOut,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import { site } from '../data/site';
import { useMouseGlow } from '../hooks/useMouseGlow';

interface CvInfo {
  exists: boolean;
  url: string | null;
  filename: string;
  updatedAt: string | null;
}

const MAX_BYTES = 4 * 1024 * 1024;
const EMPTY_CV: CvInfo = {
  exists: false,
  url: null,
  filename: 'Darshan_Goswami_CV.pdf',
  updatedAt: null,
};

function formatDate(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export default function Resume() {
  const [cv, setCv] = useState<CvInfo | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [busy, setBusy] = useState<'upload' | 'remove' | 'logout' | null>(null);
  const [message, setMessage] = useState<{ text: string; error: boolean } | null>(null);
  const [confirming, setConfirming] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const handleMouseMove = useMouseGlow();

  const loadCv = async () => {
    try {
      const response = await fetch('/api/cv', { cache: 'no-store' });
      if (response.ok) setCv((await response.json()) as CvInfo);
      else setCv(EMPTY_CV);
    } catch {
      setCv(EMPTY_CV);
    }
  };

  useEffect(() => {
    let mounted = true;
    loadCv();
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data: { authenticated?: boolean }) => {
        if (mounted) setIsAdmin(Boolean(data.authenticated));
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setAuthChecked(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (confirming) window.setTimeout(() => confirmRef.current?.focus(), 0);
  }, [confirming]);

  const upload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);

    const form = new FormData(event.currentTarget);
    const file = form.get('file');
    if (!(file instanceof File) || file.size === 0) {
      setMessage({ text: 'Choose a PDF file first.', error: true });
      return;
    }
    if (file.type !== 'application/pdf') {
      setMessage({ text: 'Only PDF files are accepted.', error: true });
      return;
    }
    if (file.size > MAX_BYTES) {
      setMessage({ text: 'The file must be 4 MB or smaller.', error: true });
      return;
    }

    setBusy('upload');
    try {
      const response = await fetch('/api/admin/cv', { method: 'PUT', body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Upload failed.');
      setCv(data as CvInfo);
      setMessage({ text: cv?.exists ? 'CV replaced successfully.' : 'CV uploaded successfully.', error: false });
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Upload failed.', error: true });
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy('remove');
    setMessage(null);
    try {
      const response = await fetch('/api/admin/cv', { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? 'Remove failed.');
      setCv(EMPTY_CV);
      setConfirming(false);
      setMessage({ text: 'CV removed.', error: false });
    } catch (error) {
      setMessage({ text: error instanceof Error ? error.message : 'Remove failed.', error: true });
    } finally {
      setBusy(null);
    }
  };

  const logout = async () => {
    setBusy('logout');
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      setIsAdmin(false);
      setConfirming(false);
      setMessage({ text: 'Logged out.', error: false });
    } catch {
      setMessage({ text: 'Could not log out. Please try again.', error: true });
    } finally {
      setBusy(null);
    }
  };

  return (
    <section id="resume" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="pill-badge mb-4">Resume</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Resume
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Download or view my CV to learn more about my experience and qualifications
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div
            onMouseMove={handleMouseMove}
            className="surface-card glow-border mouse-glow relative overflow-hidden p-6 sm:p-8 mb-8"
          >
            <div className="glow-spot" />
            <div className="relative z-[1]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start mb-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 mr-3">
                      <FileText className="w-6 h-6 text-blue-500 dark:text-cyan-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                      {site.name} — CV
                    </h3>
                    {isAdmin && (
                      <span className="ml-3 inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2.5 py-1 text-[11px] font-semibold text-blue-600 dark:text-cyan-400">
                        <LockKeyhole className="w-3 h-3" />
                        Admin mode
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{site.title}</p>
                  {cv?.exists && cv.updatedAt && (
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      Last updated: {formatDate(cv.updatedAt)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                  {cv?.exists && (
                    <>
                      <a
                        href="/api/cv/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                      >
                        <Eye className="w-4 h-4" />
                        View CV
                      </a>
                      <a
                        href="/api/cv/download"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 bg-white/60 dark:bg-white/5 px-5 py-2.5 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                      >
                        <Download className="w-4 h-4" />
                        Download CV
                      </a>
                    </>
                  )}

                  {!isAdmin && (
                    <Link
                      href={`/admin/login?next=${encodeURIComponent('/#resume')}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/10 dark:border-white/15 bg-white/60 dark:bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                    >
                      <LockKeyhole className="w-3.5 h-3.5" />
                      Admin login
                    </Link>
                  )}
                </div>
              </div>

              {cv && !cv.exists && !isAdmin && (
                <p className="mt-5 text-center text-sm text-zinc-500 dark:text-zinc-400 sm:text-left">
                  No CV is published at the moment.
                </p>
              )}

              {message && (
                <p
                  role={message.error ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`mt-5 rounded-xl px-4 py-3 text-sm ${
                    message.error
                      ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                      : 'bg-green-500/10 text-green-700 dark:text-green-400'
                  }`}
                >
                  {message.text}
                </p>
              )}

              {authChecked && isAdmin && (
                <div className="mt-6 border-t border-zinc-900/[0.08] dark:border-white/10 pt-5">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Admin controls
                    </p>
                    <button
                      type="button"
                      onClick={logout}
                      disabled={busy !== null}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/10 dark:border-white/15 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-blue-400/60 transition-colors disabled:opacity-60"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      {busy === 'logout' ? 'Logging out…' : 'Logout'}
                    </button>
                  </div>

                  <form onSubmit={upload} className="flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="resume-cv-file"
                        className="mb-2 block text-sm font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        {cv?.exists ? 'Replace with a new PDF (max 4 MB)' : 'Choose a PDF (max 4 MB)'}
                      </label>
                      <input
                        ref={fileInputRef}
                        id="resume-cv-file"
                        name="file"
                        type="file"
                        accept="application/pdf,.pdf"
                        disabled={busy === 'upload'}
                        className="block w-full text-sm text-zinc-600 dark:text-zinc-300 file:mr-3 file:rounded-full file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-500 disabled:opacity-60"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={busy === 'upload'}
                      className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      <UploadCloud className="w-4 h-4" />
                      {busy === 'upload'
                        ? 'Uploading…'
                        : cv?.exists
                        ? 'Replace CV'
                        : 'Upload CV'}
                    </button>
                  </form>

                  {cv?.exists && (
                    <div className="mt-4">
                      {confirming ? (
                        <div
                          role="alertdialog"
                          aria-label="Confirm CV removal"
                          className="rounded-xl border border-red-500/30 bg-red-500/5 p-4"
                        >
                          <p className="mb-3 text-sm text-zinc-800 dark:text-zinc-200">
                            Remove the current CV permanently? Visitors will no longer see View or Download.
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              ref={confirmRef}
                              type="button"
                              onClick={remove}
                              disabled={busy === 'remove'}
                              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60"
                            >
                              <Trash2 className="w-4 h-4" />
                              {busy === 'remove' ? 'Removing…' : 'Yes, remove CV'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirming(false)}
                              className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300"
                            >
                              <X className="w-4 h-4" />
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirming(true)}
                          className="inline-flex items-center gap-2 rounded-full border border-red-500/30 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          Remove CV
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {cv?.exists && (
            <div className="surface-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900/[0.08] dark:border-white/10 px-5 py-3">
                <p className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  <FileText className="w-4 h-4 text-blue-500 dark:text-cyan-400" />
                  CV preview
                </p>
                <a
                  href="/api/cv/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/10 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:border-blue-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Open full CV
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative h-80 w-full sm:h-96">
                <iframe src="/api/cv/view" className="h-full w-full border-0" title="CV preview" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
