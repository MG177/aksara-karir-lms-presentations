'use client';

import { motion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  CalendarClock,
  Database,
  FileText,
  Globe2,
  ImageIcon,
  Layers,
  Lock,
  MessageSquare,
  Repeat2,
  Sparkles,
  Workflow,
} from 'lucide-react';

const crawlSteps = [
  {
    title: 'Trigger',
    detail: 'Vercel Cron → GET /api/cron/crawl (validate-urls cron for source_status)',
    icon: CalendarClock,
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'Ingest',
    detail: 'Whitelist RSS + HTTP fetch; cheerio / jsdom, Puppeteer when the source is an SPA',
    icon: Globe2,
    accent: 'border-success/25 bg-success/5 text-success',
  },
  {
    title: 'Normalize',
    detail: 'Classify New Promise · Progress · Fulfillment; dedupe by URL + quote fingerprint',
    icon: Workflow,
    accent: 'border-border bg-surface-hover text-ink-muted',
  },
  {
    title: 'Enrich',
    detail: 'Gemini Flash: What / When / Budget summaries + 2-line Watchdog commentary',
    icon: Sparkles,
    accent: 'border-warning/35 bg-warning/10 text-warning',
  },
  {
    title: 'Persist',
    detail: 'Supabase: promises, optional crawl cache; crawl_runs audit row',
    icon: Database,
    accent: 'border-success/35 bg-success/10 text-success',
  },
] as const;

const bangJagaSteps = [
  {
    title: 'Surface',
    detail: '/chat — authenticated only; sessions in sidebar, templates + multimodal input',
    icon: MessageSquare,
    accent: 'border-warning/35 bg-warning/10 text-warning',
  },
  {
    title: 'RAG retrieve',
    detail: 'Embed query (Gemini) → pgvector on regulation_embeddings — Perda / UU scoped by region when possible',
    icon: Layers,
    accent: 'border-success/30 bg-success/10 text-success',
  },
  {
    title: 'Model',
    detail: 'Gemini Flash: system prompt + retrieved citations + history; vision on up to 5 evidence images (Storage)',
    icon: Bot,
    accent: 'border-warning/25 bg-warning/5 text-warning',
  },
  {
    title: 'Artifacts',
    detail: 'Surat Pengaduan preview / PDF export; Quick-Copy; optional Share to Map → walk_o_meter_reports',
    icon: FileText,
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
            F-001 · F-002 — docs/features
          </p>
          <h2
            id="infra-heading"
            className="font-display text-2xl font-bold uppercase tracking-tighter sm:text-4xl md:text-5xl"
          >
            Talk Ledger &amp; Bang Jaga
          </h2>
          <p className="mx-auto mt-4 max-w-5xl font-mono text-sm text-ink-muted sm:text-base">
            How the daily crawler feeds The Talk Ledger, and how the legal assistant grounds answers in
            regulations — both on the same Next.js + Supabase + Gemini spine.
          </p>
        </motion.div>

        <div className="grid w-full gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10">
          {/* Talk Ledger — crawler */}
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
                  <p className="font-mono text-[11px] uppercase tracking-widest text-success">F-001 · Promise tracker</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    Talk Ledger crawler
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <Repeat2 className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden />
                  Daily job
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                Ingests news and social sources into a structured promise feed: classify, dedupe, summarize, store.
                Failed runs don&apos;t take down reads — stale feed + last-updated is acceptable per spec.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {crawlSteps.map((step, idx) => (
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
                <strong className="text-ink">Ops constraints:</strong> respect robots.txt and rate limits; optional raw
                snapshots in Supabase Storage; queue (e.g. Inngest/QStash) if crawl work outgrows a single cron
                invocation.
              </p>
            </div>
          </motion.article>

          {/* Bang Jaga */}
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
                  <p className="font-mono text-[11px] uppercase tracking-widest text-warning">F-002 · Bang Jaga AI</p>
                  <h3 className="font-display text-xl font-bold uppercase tracking-tight text-ink sm:text-2xl">
                    Chat &amp; RAG stack
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1 font-mono text-[10px] text-ink-muted sm:text-xs">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-warning" aria-hidden />
                  Auth required
                </div>
              </div>
              <p className="mt-3 font-mono text-xs leading-relaxed text-ink-muted sm:text-sm">
                Every reply pulls top-k regulation chunks from pgvector, then Gemini composes an answer with citations —
                same model family as Watchdog copy, different system prompt.
              </p>
            </div>

            <div className="space-y-0 px-4 py-4 sm:px-6 sm:py-6">
              {bangJagaSteps.map((step, idx) => (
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
                <ImageIcon className="h-3.5 w-3.5 text-ink-muted" aria-hidden />
                Evidence → Supabase Storage
              </div>
              <ArrowRight className="hidden h-4 w-4 text-ink-muted/50 sm:block" aria-hidden />
              <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2.5 py-1.5 font-mono text-[10px] text-ink-muted sm:text-xs">
                <Database className="h-3.5 w-3.5 text-success" aria-hidden />
                regulations + regulation_embeddings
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
          Shared platform: Next.js Server Actions &amp; route handlers, Supabase Postgres with RLS, Gemini API keys via
          env — no second deployable API.
        </motion.p>
      </div>
    </section>
  );
}
