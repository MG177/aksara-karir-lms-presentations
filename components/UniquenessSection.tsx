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
              One spine, <br />
              <span className="text-success">end-to-end proof</span>
            </h2>
            <div className="space-y-4 sm:space-y-6 text-ink-muted font-mono text-base sm:text-lg leading-relaxed">
              <p>
                <strong className="text-ink">Registration</strong> establishes who the learner is before{' '}
                <strong className="text-ink">pay/enroll</strong>, so schedule and repository checks always resolve to the same account.
              </p>
              <p>
                <strong className="text-ink">Schedule</strong> pairs published sessions with a <strong className="text-ink">Join</strong> window (opens fifteen minutes before) and optional{' '}
                <strong className="text-ink">WhatsApp</strong> reminders (~one hour before) so{' '}
                <strong className="text-ink">Student learners</strong> and <strong className="text-ink">Professional learners</strong> land in the live block.
              </p>
              <p>
                <strong className="text-ink">File repository</strong> groups materials by <strong className="text-ink">[Group]</strong> and enforces <strong className="text-ink">expiry rules</strong>; downloads use short-lived <strong className="text-ink">presigned URLs</strong> (R2) so browsers never hold long-lived object secrets.
              </p>
              <p>
                <strong className="text-ink">Certificates</strong> close the loop: a <strong className="text-ink">PDF</strong> for the learner and a <strong className="text-ink">QR</strong> path for external verify—so{' '}
                <strong className="text-ink">Administrators</strong> are not the only trust anchor.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-4 sm:gap-6 border-t border-border pt-6 sm:pt-8">
              <div>
                <div className="text-2xl sm:text-4xl font-display font-bold text-ink mb-1 sm:mb-2">
                  15<span className="text-success text-lg sm:text-2xl"> min</span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-ink-muted uppercase tracking-widest">Join opens before live start</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-display font-bold text-ink mb-1 sm:mb-2">
                  ~1<span className="text-success text-lg sm:text-2xl"> h</span>
                </div>
                <div className="text-[10px] sm:text-xs font-mono text-ink-muted uppercase tracking-widest">Default reminder lead time</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
