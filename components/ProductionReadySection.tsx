'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Server, Layers, Cpu } from 'lucide-react';

const features = [
  {
    title: 'Accounts that gate everything',
    description:
      'Supabase Auth backs sign-in so registration, schedule, repository, and certificate surfaces can enforce the same identity model (feat-prd-summary NFRs).',
    icon: <Server className="w-6 h-6 text-success" />,
  },
  {
    title: 'Cohort-scoped data',
    description:
      'Learners see schedule and files for their enrollment and Group only; administrators reconcile exports against the same records (feat-prd-summary, feat-registration).',
    icon: <Layers className="w-6 h-6 text-success" />,
  },
  {
    title: 'Controlled file access',
    description:
      'Materials use short-lived R2 presigned URLs so downloads match expiry policy without exposing the bucket (feat-file-repository, api-overview).',
    icon: <Cpu className="w-6 h-6 text-success" />,
  },
  {
    title: 'Reminders without brittle live joins',
    description:
      'WhatsApp via WAHA nudges learners before sessions; if the channel is down, schedule remains readable and Join rules still apply (feat-schedule, api-overview).',
    icon: <ShieldCheck className="w-6 h-6 text-success" />,
  },
];

export default function ProductionReadySection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-background border-t border-border overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-success/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 border border-success/30 text-success font-mono text-xs font-bold uppercase tracking-wider mb-6">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              Built for real cohorts
            </div>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tighter mb-6 leading-[1.1]">
              Production-shaped <br />
              <span className="text-ink-muted">where the specs say so</span>
            </h2>
            <p className="text-ink-muted font-mono text-base sm:text-lg leading-relaxed mb-8">
              NFRs from the PRD summary: authenticated product surfaces, graceful behavior when reminders fail, administrator audit via exports and certificate verify, privacy-preserving material links. Stack mentions stay in service of those behaviors.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 rounded-2xl bg-surface border border-border hover:border-success/30 transition-colors group"
              >
                <div className="bg-success/10 w-12 h-12 rounded-xl flex items-center justify-center border border-success/20 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="font-display font-bold text-lg mb-2 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="font-mono text-sm text-ink-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
