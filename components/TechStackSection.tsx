'use client';

import { motion } from 'motion/react';
import { Database, Layout, MessageSquare, Zap } from 'lucide-react';

const stack = [
  {
    category: 'Frontend',
    icon: <Layout className="w-8 h-8 text-success" />,
    items: ['Next.js App Router', 'React 19', 'Tailwind CSS v4', 'Motion'],
    color: 'border-success/30 bg-success/10',
  },
  {
    category: 'Auth & data',
    icon: <Database className="w-8 h-8 text-success" />,
    items: ['Supabase Auth', 'PostgreSQL', 'TypeORM entities/migrations', 'RLS backlog per ADR'],
    color: 'border-success/30 bg-success/10',
  },
  {
    category: 'Files & PDF',
    icon: <Zap className="w-8 h-8 text-warning" />,
    items: ['Cloudflare R2 (S3)', 'Certificate PDF pipeline', 'Server Actions / route handlers'],
    color: 'border-warning/30 bg-warning/10',
  },
  {
    category: 'Comms & quality',
    icon: <MessageSquare className="w-8 h-8 text-ink-muted" />,
    items: ['Resend (email)', 'WAHA (WhatsApp)', 'Playwright e2e', 'Optional Gemini assist'],
    color: 'border-border bg-surface',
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
            Technology stack
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-sm sm:text-lg font-mono px-0">
            Matches docs/context/system-overview.md and docs/architecture/frontend-stack.md (exact Next minor from package.json).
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
              <ul className="space-y-1 sm:space-y-3">
                {s.items.map(item => (
                  <li key={item} className="font-mono text-xs sm:text-sm text-ink-muted flex items-center gap-1.5 sm:gap-2">
                    <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-current opacity-50 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* API & Integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 md:mt-16 p-6 sm:p-8 rounded-2xl bg-surface border border-border"
        >
          <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">Integrations</h3>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="p-3 pl-0 sm:p-4">Service</th>
                  <th className="p-3 sm:p-4">Role</th>
                  <th className="hidden sm:table-cell p-4 pr-0">Notes</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm">
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Supabase Auth</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Sessions / OAuth or email patterns per project config</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">Postgres may be hosted on Supabase; domain access via TypeORM</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Cloudflare R2</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Repository objects, large binaries</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">S3-compatible SDK paths in app code</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Resend</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Transactional email</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">Enrollment + certificate-ready notices</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">WAHA</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">WhatsApp HTTP API</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">ADR: WAHA vs Meta; ops-owned session</td>
                </tr>
                <tr>
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Google Gemini (optional)</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Assistive generation if feature calls for it</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">Not required for core LMS flows in MOC</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
