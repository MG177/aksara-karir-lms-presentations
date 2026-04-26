'use client';

import { motion } from 'motion/react';
import { Activity, CheckCircle, FileCheck, Search } from 'lucide-react';

const steps = [
  {
    icon: <Search className="w-5 h-5 text-success" />,
    title: 'Playwright e2e',
    desc: 'Critical-path coverage for registration → schedule → repository download → certificate happy paths; auth guards on admin actions.',
  },
  {
    icon: <Activity className="w-5 h-5 text-warning" />,
    title: 'Performance targets',
    desc: 'Targets belong in the executed SOW or feat acceptance—not fabricated here. Instrument after staging exists (backlog).',
  },
  {
    icon: <FileCheck className="w-5 h-5 text-ink-muted" />,
    title: 'Accessibility',
    desc: 'Keyboard navigable controls, semantic headings on slides, focus-visible styles—baseline for stakeholder-facing surfaces.',
  },
  {
    icon: <CheckCircle className="w-5 h-5 text-success" />,
    title: 'Security & uploads',
    desc: 'Auth for privileged routes, virus-scan/size policy per feat-file-repository, no payment secrets in-app (gateway out of scope).',
  },
];

export default function TestingSection() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 relative bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-6">
              Quality &amp; <br />
              <span className="text-ink-muted">verification</span>
            </h2>
            <p className="text-ink-muted text-lg font-mono leading-relaxed mb-8">
              Playwright backs the LMS flows documented under docs/features. Broader perf budgets wait for staging and observability backlog items—no fake millisecond SLAs in this deck.
            </p>

            <div className="space-y-6">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl bg-background border border-border hover:border-success/30 transition-colors group"
                >
                  <div className="mt-1 shrink-0 self-start inline-flex items-center justify-center p-2 bg-surface rounded-lg border border-border group-hover:bg-success/10 transition-colors">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-ink mb-1 tracking-wide">{step.title}</h4>
                    <p className="font-mono text-sm text-ink-muted">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[500px] rounded-2xl border border-border bg-background overflow-hidden flex items-center justify-center shadow-sm"
          >
            <div className="absolute inset-0 bg-grid-pattern opacity-20" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-success to-transparent opacity-50" />

            <div className="relative z-10 w-3/4 h-3/4 border border-border bg-background rounded-lg p-6 flex flex-col gap-4 backdrop-blur-sm shadow-lg">
              <div className="flex justify-between items-center border-b border-border pb-4">
                <div className="font-mono text-xs text-success uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" /> Playwright
                </div>
                <div className="font-mono text-xs text-ink-muted">e2e / critical paths</div>
              </div>
              <div className="flex-1 flex flex-col gap-2">
                {['Auth gate', 'Schedule view', 'R2 download', 'Certificate PDF', 'Email hook'].map((label, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-24 h-2 bg-border rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-success"
                        initial={{ width: 0 }}
                        whileInView={{ width: '100%' }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                      />
                    </div>
                    <div className="font-mono text-[10px] text-ink-muted uppercase">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
