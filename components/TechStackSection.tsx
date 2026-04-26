'use client';

import { motion } from 'motion/react';
import { Database, Layout, Cloud, MessageCircle } from 'lucide-react';

const stack = [
  {
    category: 'App shell',
    icon: <Layout className="w-8 h-8 text-success" />,
    items: ['Next.js App Router', 'Tailwind CSS', 'Motion'],
    color: 'border-success/30 bg-success/10',
    why: 'Surfaces schedule, repository, and certificate UX in one responsive web app.',
  },
  {
    category: 'Accounts & data',
    icon: <Database className="w-8 h-8 text-success" />,
    items: ['Supabase Auth', 'Postgres', 'RLS-scoped rows'],
    color: 'border-success/30 bg-success/10',
    why: 'Registration and cohort membership resolve to one identity; admins query the same database for exports.',
  },
  {
    category: 'Materials',
    icon: <Cloud className="w-8 h-8 text-warning" />,
    items: ['Cloudflare R2', 'Presigned GET URLs'],
    color: 'border-warning/30 bg-warning/10',
    why: 'Short-lived download links match repository expiry rules without exposing the bucket.',
  },
  {
    category: 'Reminders',
    icon: <MessageCircle className="w-8 h-8 text-ink-muted" />,
    items: ['WAHA (WhatsApp HTTP API)'],
    color: 'border-border bg-surface',
    why: 'Schedule reminders ~1h before live sessions when the channel is configured; schedule UI stays authoritative if send fails.',
  },
];

export default function TechStackSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-background border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-6 md:mb-16 text-center"
        >
          <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-2 md:mb-4">
            Stack in service of behavior
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-sm sm:text-lg font-mono px-0">
            Only where it supports a pillar: Supabase Auth for accounts, R2 presigned URLs for materials, WAHA for WhatsApp reminders—subordinate to the feat docs, not a separate infra pitch.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {stack.map((s, idx) => (
            <motion.div
              key={s.category}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-3 sm:p-6 md:p-8 rounded-lg sm:rounded-2xl border ${s.color} relative group overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-surface-hover to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="mb-2 sm:mb-6 bg-background inline-block p-2 sm:p-4 rounded-md sm:rounded-xl border border-border [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-8 sm:[&>svg]:h-8">
                {s.icon}
              </div>
              <h3 className="font-display text-xs sm:text-xl font-bold mb-2 sm:mb-4 uppercase tracking-normal sm:tracking-wider leading-tight break-words">{s.category}</h3>
              <ul className="space-y-1 sm:space-y-3 mb-3 sm:mb-4">
                {s.items.map((item) => (
                  <li key={item} className="font-mono text-xs sm:text-sm text-ink-muted flex items-center gap-1.5 sm:gap-2">
                    <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-current opacity-50 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[10px] sm:text-xs text-ink-muted leading-relaxed border-t border-border/60 pt-2 sm:pt-3">{s.why}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 md:mt-16 p-6 sm:p-8 rounded-2xl bg-surface border border-border"
        >
          <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">Cross-cutting (api overview)</h3>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="p-3 pl-0 sm:p-4">Concern</th>
                  <th className="p-3 sm:p-4">What learners / admins see</th>
                  <th className="hidden sm:table-cell p-4 pr-0">Spec tie-in</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm">
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Downloads</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">One-click file fetch; link expires quickly</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">R2 presigned URLs (feat-file-repository, api-overview)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Admin exports</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Spreadsheet-friendly enrollment / attendance extracts</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">Export to Excel pattern (api-overview)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Verification</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Public check of certificate QR payload</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">feat-certificates + api-overview</td>
                </tr>
                <tr>
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Reminders</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">WhatsApp nudge before live sessions</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">WAHA (feat-schedule, api-overview)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
