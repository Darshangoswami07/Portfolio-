'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText } from 'lucide-react';
import { site } from '../data/site';
import { useMouseGlow } from '../hooks/useMouseGlow';

interface CvInfo {
  exists: boolean;
  url: string | null;
  filename: string;
  updatedAt: string | null;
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
  const handleMouseMove = useMouseGlow();

  useEffect(() => {
    let mounted = true;
    fetch('/api/cv', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: CvInfo | null) => {
        if (mounted) setCv(data);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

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
            className="surface-card glow-border mouse-glow relative overflow-hidden p-8 mb-8"
          >
            <div className="glow-spot" />
            <div className="relative z-[1] flex flex-col sm:flex-row items-center justify-center gap-6">
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start mb-3">
                  <div className="p-2.5 rounded-xl bg-blue-500/10 mr-3">
                    <FileText className="w-6 h-6 text-blue-500 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {site.name} — CV
                  </h3>
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {site.title}
                </p>
                {cv?.exists && cv.updatedAt && (
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400" aria-live="polite">
                    Last updated: {formatDate(cv.updatedAt)}
                  </p>
                )}
              </div>

              {cv?.exists && (
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="/api/cv/view"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient flex items-center justify-center px-6 py-3 text-white rounded-full font-semibold text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View CV
                  </a>
                  <a
                    href="/api/cv/download"
                    className="flex items-center justify-center px-6 py-3 rounded-full font-semibold text-sm border border-zinc-900/10 dark:border-white/15 text-zinc-800 dark:text-zinc-100 bg-white/60 dark:bg-white/5 hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download CV
                  </a>
                </div>
              )}
            </div>

            {cv && !cv.exists && (
              <p className="relative z-[1] mt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No CV is published at the moment.
              </p>
            )}
          </div>

          {cv?.exists && (
            <div className="surface-card overflow-hidden">
              <div className="relative w-full h-screen">
                <iframe
                  src="/api/cv/view"
                  className="w-full h-full border-0"
                  title="CV preview"
                />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
