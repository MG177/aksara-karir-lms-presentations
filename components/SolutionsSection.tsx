'use client';

import { motion } from 'motion/react';
import { UserPlus, CalendarClock, FolderOpen, BadgeCheck } from 'lucide-react';

const pillars = [
  {
    icon: <UserPlus className="w-6 h-6 text-success" />,
    title: 'Registration',
    description:
      'Student learner / Professional learner: sign up once, then pay (if required) and enroll in a cohort. Administrator: enrollment status and cohort membership in one place.',
    behaviors: ['Register once then pay/enroll', 'Admin visibility into who is in which cohort'],
  },
  {
    icon: <CalendarClock className="w-6 h-6 text-success" />,
    title: 'Schedule',
    description:
      'Published sessions with a gated Join control and reminders so live blocks start with people in the room. Administrator publishes the same schedule learners follow.',
    behaviors: ['Join opens 15 minutes before session start', 'WhatsApp reminder about 1 hour before when the channel is configured'],
  },
  {
    icon: <FolderOpen className="w-6 h-6 text-success" />,
    title: 'File repository',
    description:
      'Course materials scoped to the learner’s cohort slice. Administrator uploads and assigns visibility; learners download only what their Group should see.',
    behaviors: ['Files grouped by [Group]', 'Expiry rules end access when policy says so'],
  },
  {
    icon: <BadgeCheck className="w-6 h-6 text-success" />,
    title: 'Certificates',
    description:
      'When completion rules pass, learners receive proof they can share. Administrator issues or audits certificates tied to cohort completion.',
    behaviors: ['Certificate PDF for the learner', 'QR on the PDF for public verify without LMS login'],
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
              Four pillars for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-success">
                learners & admins
              </span>
            </h2>
            <p className="text-ink-muted text-base sm:text-lg font-mono leading-relaxed mb-6 sm:mb-8">
              Registration, schedule, file repository, and certificates are the product spine. Each pillar has clear learner value and administrator control, spelled out in the feature specs.
            </p>
            <div className="h-px w-full bg-gradient-to-r from-success/50 to-transparent" />
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="p-4 sm:p-6 border border-border bg-surface hover:bg-surface-hover transition-colors rounded-xl group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-surface-hover to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-background inline-block rounded-lg border border-border [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6">
                  {pillar.icon}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold mb-2 tracking-tight">{pillar.title}</h3>
                <p className="text-sm text-ink-muted font-mono leading-relaxed mb-3">{pillar.description}</p>
                <ul className="text-xs font-mono text-ink-muted space-y-1.5 border-t border-border/80 pt-3">
                  {pillar.behaviors.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="text-success shrink-0">→</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 md:mt-24"
        >
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-8 text-center uppercase tracking-tighter">Who each pillar serves</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Student learner</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Enroll once, see the cohort schedule, open materials for their Group, and collect a certificate PDF when rules pass.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Professional learner</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Same flows with self-serve expectations: reliable join windows, reminders, and downloads without chasing operators in chat.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Administrator</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Configure cohorts, sessions, files, and completion; export enrollment-style views; rely on QR verify for external trust.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
