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
            Attachments &amp; <br />
            <span className="text-ink-muted">repository</span>
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-lg font-mono">
            docs/MOC.md, docs/features/* (registration, schedule, file repository, certificates), architecture notes, decisions, and backlog for fact-checking.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/presentation" className="block">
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
                <h3 className="font-display text-2xl font-bold text-ink mb-2 tracking-wide">Specs in-repo</h3>
                <p className="font-mono text-sm text-ink-muted mb-4">docs/features/feat-prd-summary.md plus feat-registration, feat-schedule, feat-file-repository, feat-certificates, api-overview.md</p>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-success uppercase tracking-widest group-hover:underline underline-offset-2 cursor-pointer">
                  Open stakeholder deck
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          </Link>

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
              <h3 className="font-display text-2xl font-bold text-ink mb-2 tracking-wide">Commercial appendix</h3>
              <p className="font-mono text-sm text-ink-muted mb-4">docs/context/commercial.md — amounts and seat tiers are to be agreed; not stored in git.</p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-warning uppercase tracking-widest">
                SOW / invoice channel
              </span>
            </div>
          </motion.div>

          <motion.a
            href="https://github.com/"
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
              <p className="font-mono text-sm text-ink-muted mb-4">Next.js App Router, TypeORM, R2, Resend, WAHA, Playwright—replace this card&apos;s link with the private org remote when published.</p>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-success uppercase tracking-widest group-hover:underline underline-offset-2 cursor-pointer">
                Placeholder GitHub
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
