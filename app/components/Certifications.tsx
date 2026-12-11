'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { certifications } from '../data/certifications';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="pill-badge mb-4">Certifications &amp; Training</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Certifications &amp; Training
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Training completed through college
          </p>
        </motion.div>

        <div className="space-y-4">
          {certifications.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="surface-card glow-border flex items-center gap-4 p-5"
            >
              <div className="p-2.5 rounded-xl bg-blue-500/10 shrink-0">
                <Award className="w-5 h-5 text-blue-500 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-white">{item.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 mt-1">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {item.context}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
