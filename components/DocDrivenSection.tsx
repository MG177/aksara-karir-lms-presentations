'use client';

import { motion } from 'motion/react';
import { FileText, Bot, ArrowRight, CheckCircle2, Zap, Database } from 'lucide-react';

export default function DocDrivenSection() {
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
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
            Document-driven delivery
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-base sm:text-lg font-mono">
            Lumen Dev treats docs/MOC.md and docs/features/* as the acceptance spine—so stakeholders can diff the deck against git in minutes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Main Explanation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 p-6 sm:p-8 md:p-10 rounded-2xl bg-background border border-border relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/20 text-success font-mono text-xs font-bold uppercase tracking-wider mb-6">
                <Zap className="w-4 h-4" />
                Specs before screens
              </div>
              <h3 className="font-display text-xl sm:text-3xl font-bold mb-4 leading-tight">
                Single source of truth in-repo
              </h3>
              <p className="text-ink-muted font-mono text-sm sm:text-base leading-relaxed mb-6">
                PRD summaries, feat-registration, feat-schedule, feat-file-repository, and feat-certificates define what “done” means. ADRs under docs/decisions capture WAHA vs Meta, payment deferral, TypeORM vs RLS posture, and billing handover—without turning slides into an ADR dump.
              </p>

              <ul className="space-y-3 font-mono text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Scope clarity:</strong> MOC “in / out” prevents scope creep (e.g., payment gateway, Zoom attendance, marketing site).</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Honest risks:</strong> Yellow health, P0 backlog (crons, backups, RLS, staging, observability) is written down—not glossed over.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Reviewable:</strong> Assistive AI (Gemini) stays optional; the LMS core is schedules, files, certificates.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Flow Diagram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 sm:p-8 rounded-2xl bg-surface-hover border border-border flex flex-col items-center justify-center gap-6"
          >
            {/* Step 1: Docs */}
            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-warning/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-warning/10 p-3 rounded-lg border border-warning/20">
                <FileText className="w-6 h-6 text-warning" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">1. docs/</div>
                <div className="font-mono text-xs text-ink-muted">MOC + feat-* + ADRs</div>
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-ink-muted rotate-90" />

            {/* Step 2: Build */}
            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-success/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-success/10 p-3 rounded-lg border border-success/20">
                <Bot className="w-6 h-6 text-success" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">2. Implement</div>
                <div className="font-mono text-xs text-ink-muted">Next.js + TypeORM + R2</div>
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-ink-muted rotate-90" />

            {/* Step 3: Verify */}
            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-danger/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-danger/10 p-3 rounded-lg border border-danger/20">
                <Database className="w-6 h-6 text-danger" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">3. Verify</div>
                <div className="font-mono text-xs text-ink-muted">Playwright + backlog P0</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
