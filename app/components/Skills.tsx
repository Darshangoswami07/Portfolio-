'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { skillGroups } from '../data/skills';
import { useMouseGlow } from '../hooks/useMouseGlow';

export default function Skills() {
  const handleMouseMove = useMouseGlow();

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="pill-badge mb-4">Toolbox</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Technologies and tools from my CV and project work
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              onMouseMove={handleMouseMove}
              className="surface-card glow-border mouse-glow relative overflow-hidden p-6"
            >
              <div className="glow-spot" />
              <div className="relative z-[1]">
                <div className="flex items-center gap-3.5 mb-6">
                  <div className={`p-2.5 rounded-xl shadow-lg bg-linear-to-br ${group.gradient}`}>
                    <group.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-blue-500 dark:text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
