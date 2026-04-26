'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, FileText, Github } from 'lucide-react';

export default function AttachmentsSection() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">
            Attachments & <br />
            <span className="text-ink-muted">Repository</span>
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-lg font-mono">
            feat-prd-summary.md plus feat-registration, feat-schedule, feat-file-repository, feat-certificates, and api-overview.md.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/docs/features/prd-summary" className="block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative p-8 rounded-2xl border border-border bg-background hover:bg-surface-hover transition-all overflow-hidden flex flex-col justify-between min-h-[250px]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <FileText className="w-32 h-32 text-success" />
              </div>

              <div className="flex items-start relative z-10">
                <div className="p-4 bg-success/10 rounded-xl border border-success/20 text-success">
                  <FileText className="w-8 h-8" />
                </div>
              </div>

              <div className="relative z-10 mt-8">
                <h3 className="font-display text-2xl font-bold text-ink mb-2 tracking-wide">PRD & pillars</h3>
                <p className="font-mono text-sm text-ink-muted mb-4">
                  Personas (Student learner, Professional learner, Administrator), four pillars, NFRs, verification & QA, out-of-scope lines.
                </p>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-success uppercase tracking-widest group-hover:underline underline-offset-2 cursor-pointer">
                  Open feat-prd-summary
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          </Link>

          <Link href="/docs/features" className="block">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative p-8 rounded-2xl border border-border bg-background hover:bg-surface-hover transition-all overflow-hidden flex flex-col justify-between min-h-[250px]"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <FileText className="w-32 h-32 text-warning" />
              </div>

              <div className="flex items-start relative z-10">
                <div className="p-4 bg-warning/10 rounded-xl border border-warning/20 text-warning">
                  <FileText className="w-8 h-8" />
                </div>
              </div>

              <div className="relative z-10 mt-8">
                <h3 className="font-display text-2xl font-bold text-ink mb-2 tracking-wide">All feature specs</h3>
                <p className="font-mono text-sm text-ink-muted mb-4">
                  Index at /docs/features — registration, schedule, repository (+ optional implementation note), certificates, API overview.
                </p>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-warning uppercase tracking-widest group-hover:underline underline-offset-2 cursor-pointer">
                  Browse docs/features
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          </Link>

          <motion.a
            href="https://github.com/meyieee/WIWOKDETOK.git"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group relative p-8 rounded-2xl border border-border bg-background hover:bg-surface-hover transition-all overflow-hidden flex flex-col justify-between min-h-[250px]"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Github className="w-32 h-32 text-ink-muted" />
            </div>

            <div className="flex items-start relative z-10">
              <div className="p-4 bg-ink-muted/10 rounded-xl border border-ink-muted/20 text-ink-muted">
                <Github className="w-8 h-8" />
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <h3 className="font-display text-2xl font-bold text-ink mb-2 tracking-wide">Source code</h3>
              <p className="font-mono text-sm text-ink-muted mb-4">
                Next.js app implementing the deck and docs routes; stack details in-repo where code exists.
              </p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-success uppercase tracking-widest group-hover:underline underline-offset-2 cursor-pointer">
                View on GitHub
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
