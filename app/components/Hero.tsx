'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Rocket } from 'lucide-react';
import { site } from '../data/site';

const AiAssistant = dynamic(
  () => import('@/app/components/ai-section/AiAssistant').then((mod) => mod.AiAssistant),
  { ssr: false }
);

interface CvInfo {
  exists: boolean;
  url: string | null;
  filename: string | null;
  updatedAt: string | null;
}

export default function Hero() {
  const [isAiSectionOpen, setIsAiSectionOpen] = useState(false);
  const [cv, setCv] = useState<CvInfo | null>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const toggle = () => setIsAiSectionOpen((open) => !open);
    window.addEventListener('ai-assistant:toggle', toggle);
    return () => window.removeEventListener('ai-assistant:toggle', toggle);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex items-center overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:px-8 sm:pt-40 sm:pb-24"
    >
      <div className="hero-mesh absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="hero-line-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="hero-noise absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pill-badge mx-auto mb-6 inline-flex text-blue-600 dark:text-cyan-400"
        >
          {site.title}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hero-headline text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white"
        >
          {site.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed"
        >
          Full Stack MERN Developer with hands-on experience building scalable web applications,
          REST APIs, authentication systems and responsive interfaces.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-3 text-sm text-zinc-500 dark:text-zinc-500"
        >
          {site.location}
        </motion.p>

        <motion.div
          ref={buttonsRef}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <button
            type="button"
            onClick={() => scrollToSection('#projects')}
            className="btn-gradient group inline-flex items-center gap-2 px-6 py-3 text-white rounded-full font-semibold text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            <Rocket className="w-4 h-4" />
            Projects
            <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
          </button>

          {cv?.exists && (
            <a
              href="/api/cv/view"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm sm:text-base border border-zinc-900/10 dark:border-white/15 text-zinc-800 dark:text-zinc-100 bg-white/60 dark:bg-white/5 backdrop-blur hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            >
              <Download className="w-4 h-4" />
              CV
            </a>
          )}

          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm sm:text-base border border-zinc-900/10 dark:border-white/15 text-zinc-800 dark:text-zinc-100 bg-white/60 dark:bg-white/5 backdrop-blur hover:border-blue-400/60 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
          >
            <Mail className="w-4 h-4" />
            Contact
          </button>
        </motion.div>
      </div>

      <AiAssistant
        isOpen={isAiSectionOpen}
        anchorRef={buttonsRef}
        onClose={() => setIsAiSectionOpen(false)}
      />
    </section>
  );
}
