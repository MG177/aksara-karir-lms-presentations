'use client';

import { motion } from 'motion/react';
import { Users, Code, Ban, MonitorSmartphone } from 'lucide-react';

export default function ScopeSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-16 text-center"
        >
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-3 md:mb-4">
            Boundaries &amp; scope
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-base sm:text-lg font-mono">
            In vs out per docs/MOC.md — Aksara Karir LMS for mining/geology training in Indonesia; Lumen Dev as implementer.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:auto-rows-[250px]">
          {/* Primary Users */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-background border border-border relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 sm:p-8 opacity-10 group-hover:opacity-20 transition-opacity text-ink-muted [&>svg]:w-16 [&>svg]:h-16 md:[&>svg]:w-32 md:[&>svg]:h-32">
              <Users className="w-32 h-32" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-0">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-ink-muted shrink-0" />
                  Primary users
                </h3>
                <p className="text-ink-muted font-mono text-sm leading-relaxed max-w-md">
                  Training administrators publishing cohorts, instructors attaching the canonical module set, and field-adjacent learners who need mobile-friendly access across Indonesia.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="text-xs font-mono bg-ink-muted/10 text-ink-muted px-3 py-1 rounded-full border border-ink-muted/20">Aksara Karir</span>
                <span className="text-xs font-mono bg-ink-muted/10 text-ink-muted px-3 py-1 rounded-full border border-ink-muted/20">Indonesia</span>
              </div>
            </div>
          </motion.div>

          {/* Functions */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-success/10 border border-success/20 relative overflow-hidden group"
          >
            <div className="relative z-10 h-full flex flex-col justify-between min-h-0">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-2 flex items-center gap-2">
                  <Code className="w-5 h-5 sm:w-6 sm:h-6 text-success shrink-0" />
                  In scope
                </h3>
                <ul className="text-ink-muted font-mono text-sm space-y-2 mt-3 sm:mt-4">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0" /> Registration (feat-registration)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0" /> Schedules (feat-schedule)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0" /> File repository on R2</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0" /> PDF certificates</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Limitations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-danger/10 border border-danger/20 relative overflow-hidden group"
          >
            <div className="relative z-10 h-full flex flex-col justify-between min-h-0">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-2 flex items-center gap-2">
                  <Ban className="w-5 h-5 sm:w-6 sm:h-6 text-danger shrink-0" />
                  Out of current scope
                </h3>
                <ul className="text-ink-muted font-mono text-sm space-y-2 mt-3 sm:mt-4">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-danger flex-shrink-0" /> In-app payment gateway (legal entity prerequisite)</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-danger flex-shrink-0" /> Zoom / live attendance as system of record</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-danger flex-shrink-0" /> Standalone public marketing site</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Platform Support */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="md:col-span-2 p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-background border border-border relative overflow-hidden group"
          >
            <div className="absolute bottom-0 right-0 p-4 sm:p-8 opacity-10 group-hover:opacity-20 transition-opacity text-ink-muted [&>svg]:w-16 [&>svg]:h-16 md:[&>svg]:w-32 md:[&>svg]:h-32">
              <MonitorSmartphone className="w-32 h-32" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between min-h-0">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold mb-2 flex items-center gap-2">
                  <MonitorSmartphone className="w-5 h-5 sm:w-6 sm:h-6 text-ink-muted shrink-0" />
                  Platform
                </h3>
                <p className="text-ink-muted font-mono text-sm leading-relaxed max-w-2xl">
                  Web app on Next.js App Router. Mobile-first layouts for learners on mid-tier Android; PDFs and large downloads should respect metered data where UX allows (per client-profile stress on field use).
                </p>
              </div>
              <div className="flex flex-wrap gap-4 sm:gap-4 mt-4">
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-ink-muted uppercase">Desktop</span>
                  <span className="font-mono text-sm text-success">Admin / author</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-mono text-ink-muted uppercase">Mobile</span>
                  <span className="font-mono text-sm text-success">Learner-first</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
