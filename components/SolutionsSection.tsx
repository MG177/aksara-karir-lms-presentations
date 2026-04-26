'use client';

import { motion } from 'motion/react';
import { MapPin, MessageSquare, FileSearch, Zap } from 'lucide-react';

const objectives = [
  {
    icon: <FileSearch className="w-6 h-6 text-success" />,
    title: 'The Talk Ledger',
    description: 'Continuously updated, publicly verifiable feed of environmental promises. Daily webcrawl, AI summaries, Walk-o-Meter scores, and Watchdog Commentary.',
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-success" />,
    title: 'Bang Jaga AI',
    description: 'RAG-grounded legal assistant for Perda/UU. Draft Surat Pengaduan, upload evidence, live-streaming preview, PDF export, Share to Map.',
  },
  {
    icon: <MapPin className="w-6 h-6 text-success" />,
    title: 'Walk-o-Meter',
    description: 'Interactive map and evidence feed. Community verifications (Yes/No + photo + GPS), citizen complaints, trust tiers, Regional Leaderboard.',
  },
  {
    icon: <Zap className="w-6 h-6 text-ink-muted" />,
    title: 'Profile & Gamification',
    description: '7 Watchdog Levels from Warga Baru to Penjaga Lingkungan. Verified Citizen Badge, XP for civic actions, notification triggers.',
  },
];

export default function SolutionsSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4 sm:mb-6">
              Solutions & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-success">
                Objectives
              </span>
            </h2>
            <p className="text-ink-muted text-base sm:text-lg font-mono leading-relaxed mb-6 sm:mb-8">
              WIWOKDETOK provides a single source of truth where the rakyat kecil can compare what politicians say with what is actually happening on the ground. The Talk (promises) meets The Walk (evidence) — with legal tools and AI to make accountability real.
            </p>
            <div className="h-px w-full bg-gradient-to-r from-success/50 to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {objectives.map((obj, idx) => (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-4 sm:p-6 border border-border bg-surface hover:bg-surface-hover transition-colors rounded-xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-surface-hover to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-background inline-block rounded-lg border border-border [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                  {obj.icon}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold mb-2 tracking-tight">{obj.title}</h3>
                <p className="text-sm text-ink-muted font-mono leading-relaxed">{obj.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24"
        >
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-8 text-center uppercase tracking-tighter">Key Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">For Citizens</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Verify local promises, report environmental violations with AI legal assistance, and gain a unified voice to demand accountability.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">For Institutions</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Access structured, community-verified data to oversee policy implementation and track regional sustainability goals efficiently.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">For the Community</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Build collective evidence through crowdsourced reporting, fostering a culture of active environmental stewardship and transparency.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
