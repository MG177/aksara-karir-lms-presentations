'use client';

import { motion } from 'motion/react';
import {
  ArrowRight,
  Cloud,
  Database,
  FileSpreadsheet,
  Lock,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

const materialFlow = [
  {
    title: 'Authorize',
    detail: 'Learner session checked against cohort + Group before minting a download URL (feat-registration, feat-file-repository).',
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'Mint',
    detail: 'Server issues a short-lived presigned GET for the R2 object backing the file record (feat-file-repository, api-overview).',
    accent: 'border-warning/35 bg-warning/10 text-warning',
  },
  {
    title: 'Expire',
    detail: 'After available_until (or cohort-linked expiry), list and fetch both deny access—fail closed (feat-file-repository).',
    accent: 'border-border bg-surface-hover text-ink-muted',
  },
] as const;

const reminderFlow = [
  {
    title: 'Schedule truth',
    detail: 'Published sessions and Join window (opens 15 minutes before) always live in the app schedule (feat-schedule).',
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'WhatsApp send',
    detail: 'WAHA sends the ~1 hour reminder when configured; payload references the same session ids admins published (feat-schedule, api-overview).',
    accent: 'border-warning/35 bg-warning/10 text-warning',
  },
  {
    title: 'Degrade safely',
    detail: 'If send fails, learners still read schedule and Join rules per PRD NFRs (feat-prd-summary, feat-schedule).',
    accent: 'border-border bg-surface-hover text-ink-muted',
  },
] as const;

export default function InfrastructureSection() {
  return (
    <section
      aria-labelledby="infra-heading"
      className="relative w-full min-h-0 flex-1 overflow-hidden border-t border-border bg-background py-14 sm:py-20 px-4 sm:px-6 md:px-12 lg:px-24"
    >
      <div
        className="pointer-events-none absolute inset-0 min-h-full min-w-full bg-grid-pattern opacity-[0.35]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_-10%,color-mix(in_srgb,var(--color-success)_12%,transparent),transparent_55%)]"
        aria-hidden
      />

      <div className="relative z-[1] w-full min-w-0">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center md:mb-14"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-ink-muted">
            feat-file-repository · feat-schedule · api-overview
          </p>
          <h2
            id="infra-heading"
            className="font-display text-2xl font-bold uppercase tracking-tighter sm:text-4xl md:text-5xl"
          >
            Materials & reminders
          </h2>
          <p className="mx-auto mt-4 max-w-5xl font-mono text-sm text-ink-muted sm:text-base">
            Stack only where it carries a pillar: <strong className="text-ink">R2 presigned URLs</strong> for downloads,{' '}
            <strong className="text-ink">WAHA</strong> for WhatsApp nudges, <strong className="text-ink">Supabase Auth</strong> for who can mint or publish.
          </p>
        </motion.div>

        <div className="grid w-full gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative overflow-hidden rounded-2xl border border-success/30 bg-surface/95 shadow-sm"
          >
            <div className="border-b border-success/20 bg-gradient-to-r from-success/15 to-transparent px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-success">File repository</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    Group-scoped downloads
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
                  Auth + cohort
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                Files stay partitioned by <strong className="text-ink">[Group]</strong>; learners only receive URLs for objects their enrollment allows, and only while <strong className="text-ink">expiry rules</strong> permit.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {materialFlow.map((step, idx) => (
                <div key={step.title}>
                  {idx > 0 && (
                    <div className="flex justify-center py-0.5" aria-hidden>
                      <div className="h-6 w-px bg-gradient-to-b from-border to-border/40" />
                    </div>
                  )}
                  <motion.div
                    initial={{ opacity: 0, x: -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`flex gap-3 rounded-xl border p-3.5 sm:p-4 ${step.accent}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/5 bg-background/80">
                      <Cloud className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold uppercase tracking-wide text-ink">{step.title}</div>
                      <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink-muted sm:text-xs">{step.detail}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border/80 bg-background/60 px-6 py-4 sm:px-8">
              <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 font-mono text-[10px] text-ink-muted sm:text-xs">
                <Database className="h-3.5 w-3.5 text-success" aria-hidden />
                Metadata in Postgres
              </div>
              <ArrowRight className="hidden h-4 w-4 text-ink-muted/50 sm:block" aria-hidden />
              <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 font-mono text-[10px] text-ink-muted sm:text-xs">
                <Cloud className="h-3.5 w-3.5 text-warning" aria-hidden />
                Bytes in R2
              </div>
            </div>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="relative overflow-hidden rounded-2xl border border-warning/35 bg-surface/95 shadow-sm"
          >
            <div className="border-b border-warning/25 bg-gradient-to-r from-warning/15 to-transparent px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-warning">Schedule</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    WhatsApp reminders
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <MessageCircle className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden />
                  WAHA
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                Reminder channel supplements the in-app schedule; failures should not erase the canonical session list or Join timing.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {reminderFlow.map((step, idx) => (
                <div key={step.title}>
                  {idx > 0 && (
                    <div className="flex justify-center py-0.5" aria-hidden>
                      <div className="h-6 w-px bg-gradient-to-b from-border to-border/40" />
                    </div>
                  )}
                  <motion.div
                    initial={{ opacity: 0, x: 6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className={`flex gap-3 rounded-xl border p-3.5 sm:p-4 ${step.accent}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/5 bg-background/80">
                      <MessageCircle className="h-5 w-5" aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold uppercase tracking-wide text-ink">{step.title}</div>
                      <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink-muted sm:text-xs">{step.detail}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>

            <div className="border-t border-border/80 bg-background/60 px-6 py-4 sm:px-8">
              <p className="font-mono text-[11px] leading-relaxed text-ink-muted sm:text-xs">
                <strong className="text-ink">Administrator side:</strong> spreadsheet-style exports for enrollment and operational summaries stay in the same Postgres source of truth (api-overview).
                <span className="inline-flex items-center gap-1.5 align-middle ml-2">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-success" aria-hidden />
                  Excel-friendly exports
                </span>
              </p>
            </div>
          </motion.article>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mx-auto mt-10 max-w-5xl text-center font-mono text-[11px] text-ink-muted sm:text-xs"
        >
          <ShieldCheck className="inline h-3.5 w-3.5 text-success align-[-0.15em] mr-1" aria-hidden />
          Certificates add a public verify path separate from these flows; see feat-certificates + api-overview for QR verification behavior.
        </motion.p>
      </div>
    </section>
  );
}
