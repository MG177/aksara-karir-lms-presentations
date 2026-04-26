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
            Doc-driven product
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-base sm:text-lg font-mono">
            <code className="text-ink">specs/features/feat-prd-summary.md</code> names personas and pillars; each pillar has its own feat doc so UX, API, and QA share one vocabulary (browsable under <code className="text-ink">/docs/features</code>).
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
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
                Single source of truth
              </div>
              <h3 className="font-display text-xl sm:text-3xl font-bold mb-4 leading-tight">
                Feature specs before UI copy
              </h3>
              <p className="text-ink-muted font-mono text-sm sm:text-base leading-relaxed mb-6">
                Registration, schedule, file repository, and certificates each have a <code className="text-ink">feat-*.md</code> file. Optional{' '}
                <code className="text-ink">api-overview.md</code> tightens cross-cutting behaviors (presigned downloads, admin export to Excel, WhatsApp via WAHA) without turning the deck into an endpoint list.
              </p>

              <ul className="space-y-3 font-mono text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Personas locked:</strong> Student learner, Professional learner, Administrator—no ad-hoc roles in copy.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Concrete behaviors:</strong> Join T-15m, WhatsApp ~1h, Group-scoped files, expiry, certificate PDF + QR verify.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span><strong className="text-ink">Scope explicit:</strong> out-of-scope lines stay in the PRD summary, not in learner-facing text.</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 sm:p-8 rounded-2xl bg-surface-hover border border-border flex flex-col items-center justify-center gap-6"
          >
            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-warning/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-warning/10 p-3 rounded-lg border border-warning/20">
                <FileText className="w-6 h-6 text-warning" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">1. Feature docs</div>
                <div className="font-mono text-xs text-ink-muted">feat-prd-summary + feat-*</div>
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-ink-muted rotate-90" />

            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-success/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-success/10 p-3 rounded-lg border border-success/20">
                <Bot className="w-6 h-6 text-success" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">2. Product & UI</div>
                <div className="font-mono text-xs text-ink-muted">Same terms in app + deck</div>
              </div>
            </div>

            <ArrowRight className="w-6 h-6 text-ink-muted rotate-90" />

            <div className="w-full bg-background p-4 rounded-xl border border-border flex items-center gap-4 shadow-sm relative group">
              <div className="absolute inset-0 bg-danger/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              <div className="bg-danger/10 p-3 rounded-lg border border-danger/20">
                <Database className="w-6 h-6 text-danger" />
              </div>
              <div>
                <div className="font-display font-bold uppercase text-sm">3. Ship & verify</div>
                <div className="font-mono text-xs text-ink-muted">Tests + exports + QR</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
