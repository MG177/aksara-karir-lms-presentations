'use client';

import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

const competitors = [
  {
    name: 'Ad-hoc stack (calls + links)',
    strengths: ['Familiar tools', 'Fast to start'],
    weaknesses: ['No single enrollment truth', 'Join windows and reminders manual', 'Files scattered across threads'],
  },
  {
    name: 'Spreadsheet + calendar only',
    strengths: ['Flexible', 'Easy to audit in small groups'],
    weaknesses: ['No gated materials by group', 'Certificate verification left to honor system', 'Admin export is copy-paste'],
  },
  {
    name: 'This LMS',
    strengths: ['Register once then pay/enroll', 'Join opens 15 min before; WhatsApp ~1h before', 'Materials by [Group]; certificate PDF + QR verify'],
    weaknesses: ['Administrators must configure cohorts, groups, sessions, and files', 'WhatsApp reminders require WAHA to be configured'],
    isOurs: true,
  },
];

function TagList({
  items,
  variant,
}: {
  items: string[];
  variant: 'strength' | 'weakness';
}) {
  const isStrength = variant === 'strength';
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s) => (
        <span
          key={s}
          className={`inline-flex items-center gap-1 text-xs font-mono shrink-0 px-2 py-1 rounded border ${isStrength
            ? 'bg-success/10 text-success border-success/20'
            : 'bg-danger/10 text-danger border-danger/20'
            }`}
        >
          {isStrength ? (
            <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
          ) : (
            <XCircle className="w-3 h-3 flex-shrink-0" />
          )}{' '}
          {s}
        </span>
      ))}
    </div>
  );
}

export default function ProblemSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative border-t border-border bg-surface min-h-0">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-16"
        >
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl font-bold uppercase tracking-tighter mb-3 md:mb-4 flex items-center gap-3 md:gap-4">
            <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-danger flex-shrink-0" />
            <span className="break-words">Friction without a cohort LMS</span>
          </h2>
          <p className="text-ink-muted max-w-2xl text-base sm:text-lg font-mono">
            <strong className="text-ink">Student learners</strong> and{' '}
            <strong className="text-ink">Professional learners</strong> miss live blocks when join links and reminders live in side channels.{' '}
            <strong className="text-ink">Administrators</strong> lose time reconciling who paid, who belongs to which{' '}
            <strong className="text-ink">Group</strong>, and whether completion evidence is trustworthy.
          </p>
        </motion.div>

        {/* Mobile: card stack */}
        <div className="md:hidden space-y-4">
          {competitors.map((comp, idx) => (
            <motion.article
              key={comp.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-lg border p-4 transition-colors ${comp.isOurs
                ? 'bg-success/10 border-success/30'
                : 'border-border bg-surface'
                }`}
            >
              <h3
                className={`font-medium text-sm font-mono mb-3 ${comp.isOurs ? 'text-success' : 'text-ink'
                  }`}
              >
                {comp.name}
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5">
                    Strengths
                  </p>
                  <TagList items={comp.strengths} variant="strength" />
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-1.5">
                    Weaknesses
                  </p>
                  <TagList items={comp.weaknesses} variant="weakness" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Desktop: table */}
        <div className="hidden md:block overflow-x-auto mb-16">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border font-mono text-xs uppercase tracking-wider text-ink-muted">
                <th className="p-4 pl-0">Approach</th>
                <th className="p-4">Strengths</th>
                <th className="p-4">Weaknesses</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp, idx) => (
                <motion.tr
                  key={comp.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`border-b border-border transition-colors hover:bg-surface-hover ${comp.isOurs ? 'bg-success/10 border-success/30' : ''}`}
                >
                  <td
                    className={`p-4 pl-0 font-medium ${comp.isOurs ? 'text-success' : 'text-ink'}`}
                  >
                    {comp.name}
                  </td>
                  <td className="p-4">
                    <TagList items={comp.strengths} variant="strength" />
                  </td>
                  <td className="p-4">
                    <TagList items={comp.weaknesses} variant="weakness" />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 md:mt-0 p-6 sm:p-8 rounded-2xl bg-background border border-border"
        >
          <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 sm:mb-6">What changes for users</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-success font-bold font-mono text-sm">1</span>
              </div>
              <div>
                <h4 className="font-bold text-ink mb-1">Learners: one enrollment path</h4>
                <p className="text-sm text-ink-muted font-mono leading-relaxed">
                  <strong className="text-ink">Student learner</strong> /{' '}
                  <strong className="text-ink">Professional learner</strong>: register once, then pay (if required) and enroll—profile reused for the cohort run.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-success font-bold font-mono text-sm">2</span>
              </div>
              <div>
                <h4 className="font-bold text-ink mb-1">Learners: on-time live sessions</h4>
                <p className="text-sm text-ink-muted font-mono leading-relaxed">
                  <strong className="text-ink">Join</strong> opens fifteen minutes before start; WhatsApp reminder about one hour before, when configured.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-success font-bold font-mono text-sm">3</span>
              </div>
              <div>
                <h4 className="font-bold text-ink mb-1">Administrators: materials + proof</h4>
                <p className="text-sm text-ink-muted font-mono leading-relaxed">
                  Files grouped by <strong className="text-ink">[Group]</strong> with <strong className="text-ink">expiry rules</strong>; completion issues a{' '}
                  <strong className="text-ink">certificate PDF</strong> scannable for <strong className="text-ink">QR verify</strong>.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-success font-bold font-mono text-sm">4</span>
              </div>
              <div>
                <h4 className="font-bold text-ink mb-1">Administrators: operational exports</h4>
                <p className="text-sm text-ink-muted font-mono leading-relaxed">
                  Enrollment and attendance-style summaries export to Excel-friendly formats where implemented.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
