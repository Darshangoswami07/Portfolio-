'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Eye, ExternalLink, FileText } from 'lucide-react';
import type { CvInfo } from '../../lib/cv-store';
import { site } from '../data/site';
import { useMouseGlow } from '../hooks/useMouseGlow';

function formatSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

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
  const [error, setError] = useState(false);
  const handleMouseMove = useMouseGlow();

  useEffect(() => {
    let mounted = true;
    fetch('/api/cv', { cache: 'no-store' })
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load CV');
        return response.json() as Promise<CvInfo>;
      })
      .then((data) => {
        if (mounted) setCv(data);
      })
      .catch(() => {
        if (mounted) setError(true);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const loading = cv === null && !error;
  const meta = cv?.exists
    ? [
        cv.mimeType === 'application/pdf' ? 'PDF' : cv.mimeType,
        formatSize(cv.size),
        cv.updatedAt ? `Last updated: ${formatDate(cv.updatedAt)}` : '',
      ]
        .filter(Boolean)
        .join(' · ')
    : '';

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
            View or download my CV to learn more about my experience and qualifications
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
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-4 text-center sm:text-left">
                  <div className="shrink-0 rounded-xl bg-blue-500/10 p-2.5">
                    <FileText className="h-6 w-6 text-blue-500 dark:text-cyan-400" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                      {site.name} — CV
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{site.title}</p>

                    {loading && (
                      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400" aria-live="polite">
                        Loading CV information…
                      </p>
                    )}
                    {cv?.exists && (
                      <>
                        <p className="mt-2 break-all text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {cv.filename}
                        </p>
                        {meta && (
                          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{meta}</p>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {cv?.exists && (
                  <div className="flex shrink-0 flex-wrap items-center justify-center gap-3 sm:justify-end">
                    <a
                      href="/api/cv/view"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gradient inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                    >
                      <Eye className="h-4 w-4" />
                      View Resume
                    </a>
                    <a
                      href="/api/cv/download"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-900/10 dark:border-white/15 bg-white/60 dark:bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 transition-colors hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                    >
                      <Download className="h-4 w-4" />
                      Download CV
                    </a>
                  </div>
                )}
              </div>

              {error && (
                <p role="alert" className="mt-5 text-sm text-red-600 dark:text-red-400">
                  Unable to load the CV right now. Please try again later.
                </p>
              )}
              {cv && !cv.exists && (
                <p className="mt-5 text-sm text-zinc-600 dark:text-zinc-400" role="status">
                  No resume is currently available. Please check back later.
                </p>
              )}
            </div>
          </div>

          {cv?.exists && (
            <div className="surface-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900/[0.08] dark:border-white/10 px-5 py-3">
                <p className="flex items-center gap-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  <FileText className="h-4 w-4 text-blue-500 dark:text-cyan-400" />
                  CV preview
                </p>
                <a
                  href="/api/cv/view"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/10 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-blue-600 dark:text-cyan-400 transition-colors hover:border-blue-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Open full PDF
                  <ExternalLink className="h-3 w-3" />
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
