'use client';

import { motion } from 'motion/react';
import { Fingerprint } from 'lucide-react';

export default function UniquenessSection() {
  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 relative overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-grain" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-success/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: 'spring' }}
            className="w-full lg:w-1/3 flex justify-center"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full border border-success/30 flex items-center justify-center bg-background backdrop-blur-sm border-glow">
              <div className="absolute inset-2 rounded-full border border-dashed border-success/20 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-success/10 animate-[spin_40s_linear_infinite_reverse]" />
              <Fingerprint className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 text-success icon-glow" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3"
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-4 sm:mb-6">
              The Unforgettable <br />
              <span className="text-success">Difference</span>
            </h2>
            <div className="space-y-4 sm:space-y-6 text-ink-muted font-mono text-base sm:text-lg leading-relaxed">
              <p>
                WIWOKDETOK bridges <strong className="text-ink">The Talk</strong> (what politicians promise) and <strong className="text-ink">The Walk</strong> (what actually happens). The Walk-o-Meter score combines community Yes/No votes (60%) with official progress (40%) — a single, verifiable accountability metric.
              </p>
              <p>
                Bang Jaga AI grounds answers in real <strong className="text-ink">Perda</strong> and <strong className="text-ink">UU</strong> via RAG. No invented laws. Citizens get Surat Pengaduan drafts, evidence upload, and Share to Map — turning consultation into on-the-ground visibility.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6 border-t border-border pt-6 sm:pt-8">
              <div>
                <div className="text-2xl sm:text-4xl font-display font-bold text-ink mb-1 sm:mb-2">7<span className="text-success text-lg sm:text-2xl"> Levels</span></div>
                <div className="text-[10px] sm:text-xs font-mono text-ink-muted uppercase tracking-widest">Watchdog Hierarchy (Warga Baru → Penjaga Lingkungan)</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-display font-bold text-ink mb-1 sm:mb-2">25+<span className="text-success text-lg sm:text-2xl"> Votes</span></div>
                <div className="text-[10px] sm:text-xs font-mono text-ink-muted uppercase tracking-widest">Ground Truth Badge Threshold</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
