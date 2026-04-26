'use client';

import { motion } from 'motion/react';
import { Database, Layout, MapPin, Zap } from 'lucide-react';

const stack = [
  {
    category: 'Frontend',
    icon: <Layout className="w-8 h-8 text-success" />,
    items: ['Next.js 16', 'App Router', 'Tailwind CSS v4', 'Motion'],
    color: 'border-success/30 bg-success/10',
  },
  {
    category: 'Database & Auth',
    icon: <Database className="w-8 h-8 text-success" />,
    items: ['Supabase', 'Auth (Google OAuth + Email)', 'pgvector', 'Storage'],
    color: 'border-success/30 bg-success/10',
  },
  {
    category: 'AI & PDF',
    icon: <Zap className="w-8 h-8 text-warning" />,
    items: ['Google Gemini Flash', 'RAG (embeddings)', 'Puppeteer (PDF)', 'Server Actions'],
    color: 'border-warning/30 bg-warning/10',
  },
  {
    category: 'Map & Deploy',
    icon: <MapPin className="w-8 h-8 text-ink-muted" />,
    items: ['MapLibre GL JS', 'OpenStreetMap', 'Vercel', 'Resend (Email)'],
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
            Technology Stack
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-sm sm:text-lg font-mono px-0">
            Next.js 16, Supabase, Gemini Flash, MapLibre. FCP &lt; 2s on 4G.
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
          <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">API & Integrations</h3>
          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-ink-muted">
                  <th className="p-3 pl-0 sm:p-4">Service / API</th>
                  <th className="p-3 sm:p-4">Function</th>
                  <th className="hidden sm:table-cell p-4 pr-0">Data Used</th>
                </tr>
              </thead>
              <tbody className="font-mono text-sm">
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Google Gemini API</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">RAG chat, summarization, text embeddings</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">User queries, Perda/UU text, promise texts</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">MapLibre GL JS</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Interactive map rendering, clustering</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">GeoJSON coordinates, map tiles</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Supabase REST/Realtime</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Data sync, auth, vector search</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">User profiles, votes, comments, embeddings</td>
                </tr>
                <tr>
                  <td className="p-3 pl-0 sm:p-4 font-medium text-ink align-top">Resend API</td>
                  <td className="p-3 sm:p-4 text-ink-muted align-top">Transactional emails, notifications</td>
                  <td className="hidden sm:table-cell p-4 pr-0 text-ink-muted align-top">Email addresses, notification content</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
