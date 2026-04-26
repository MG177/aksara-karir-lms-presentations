'use client';

import { motion } from 'motion/react';
import {
  ArrowRight,
  CalendarClock,
  Database,
  FileText,
  FolderOpen,
  Layers,
  Lock,
  Mail,
  MessageSquare,
  Repeat2,
  Shield,
  Sparkles,
  Workflow,
} from 'lucide-react';

const lifecycleSteps = [
  {
    title: 'Auth',
    detail: 'Supabase Auth session; TypeORM loads user roles and cohort membership',
    icon: Lock,
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'Schedule',
    detail: 'Published sessions per feat-schedule; learner sees program calendar or list',
    icon: CalendarClock,
    accent: 'border-success/25 bg-success/5 text-success',
  },
  {
    title: 'Repository',
    detail: 'Signed or proxied downloads from Cloudflare R2 per feat-file-repository',
    icon: FolderOpen,
    accent: 'border-border bg-surface-hover text-ink-muted',
  },
  {
    title: 'Completion record',
    detail: 'Postgres row via TypeORM marks completion; optional assistive checks if spec’d',
    icon: Database,
    accent: 'border-success/35 bg-success/10 text-success',
  },
] as const;

const notifySteps = [
  {
    title: 'Certificate',
    detail: 'Server PDF from feat-certificates template + completion payload',
    icon: FileText,
    accent: 'border-warning/35 bg-warning/10 text-warning',
  },
  {
    title: 'Email',
    detail: 'Resend transactional: enrollment, schedule changes, certificate ready',
    icon: Mail,
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'WhatsApp',
    detail: 'WAHA HTTP API (decision: not Meta Cloud in current scope) when instance configured',
    icon: MessageSquare,
    accent: 'border-warning/25 bg-warning/5 text-warning',
  },
  {
    title: 'Ops backlog',
    detail: 'P0: cron reliability, backups, RLS evaluation, staging, observability—docs/backlog',
    icon: Shield,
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
            docs/features · docs/architecture
          </p>
          <h2
            id="infra-heading"
            className="font-display text-2xl font-bold uppercase tracking-tighter sm:text-4xl md:text-5xl"
          >
            Learner lifecycle &amp; notifications
          </h2>
          <p className="mx-auto mt-4 max-w-5xl font-mono text-sm text-ink-muted sm:text-base">
            How authenticated users move through schedules and R2-backed materials, then receive certificates and outbound comms on the same Next.js + Postgres spine documented in docs/context/system-overview.md.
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
                  <p className="font-mono text-[11px] uppercase tracking-widest text-success">Core LMS path</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    Access → schedule → files
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <Repeat2 className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
                  TypeORM + R2
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                Authorization is enforced in application services (ADR: RLS vs TypeORM). Adding Postgres RLS later is backlog hardening—not assumed in the MVP narrative.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {lifecycleSteps.map((step, idx) => (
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
                      <step.icon className="h-5 w-5" aria-hidden />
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
                <strong className="text-ink">Note:</strong> reliable reminder crons and backup drills live in docs/backlog/p0-stabilization.md—call them out in “next steps,” not as already solved.
              </p>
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
                  <p className="font-mono text-[11px] uppercase tracking-widest text-warning">Completion &amp; comms</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    Certificates + Resend + WAHA
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden />
                  Optional Gemini assist
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                PDF issuance is server-side; email uses Resend; WhatsApp uses WAHA when ops provisions it—matching docs/decisions/whatsapp-waha-vs-meta.md.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {notifySteps.map((step, idx) => (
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
                      <step.icon className="h-5 w-5" aria-hidden />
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
                <Layers className="h-3.5 w-3.5 text-ink-muted" aria-hidden />
                feat-certificates + Resend
              </div>
              <ArrowRight className="hidden h-4 w-4 text-ink-muted/50 sm:block" aria-hidden />
              <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 font-mono text-[10px] text-ink-muted sm:text-xs">
                <Workflow className="h-3.5 w-3.5 text-success" aria-hidden />
                WAHA session (ops-owned)
              </div>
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
          Shared platform: Next.js Server Actions &amp; route handlers, Postgres via TypeORM, secrets via env—no second deployable API required for the documented MVP.
        </motion.p>
      </div>
    </section>
  );
}
