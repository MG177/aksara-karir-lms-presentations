'use client';

import { motion } from 'motion/react';
import { CalendarDays, FileStack, GraduationCap, Mail } from 'lucide-react';

const objectives = [
  {
    icon: <GraduationCap className="w-6 h-6 text-success" />,
    title: 'Registration & access',
    description: 'Supabase Auth sessions plus TypeORM-backed roles so learners, instructors, and admins see the right cohorts and actions.',
  },
  {
    icon: <CalendarDays className="w-6 h-6 text-success" />,
    title: 'Schedules',
    description: 'Published programs and sessions per docs/features/feat-schedule.md. Zoom or other live attendance as a system of record is out of current scope unless labeled future.',
  },
  {
    icon: <FileStack className="w-6 h-6 text-success" />,
    title: 'File repository',
    description: 'Course packs and evidence attachments on Cloudflare R2 with server-mediated access—see feat-file-repository.md.',
  },
  {
    icon: <Mail className="w-6 h-6 text-ink-muted" />,
    title: 'Certificates & comms',
    description: 'PDF certificates per feat-certificates.md; Resend for email; WAHA for WhatsApp where the instance is configured (ADR: WAHA vs Meta).',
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
              Solution &amp; <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-success">
                objectives
              </span>
            </h2>
            <p className="text-ink-muted text-base sm:text-lg font-mono leading-relaxed mb-6 sm:mb-8">
              Lumen Dev&apos;s build gives Aksara Karir operators and learners one place to run Indonesian mining/geology training: enroll, follow the schedule, pull the canonical file set, and download a certificate—without claiming payment-gateway, Zoom-attendance, or marketing-site scope the MOC marks as out.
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
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-8 text-center uppercase tracking-tighter">Who benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Learners</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Clear schedule, stable materials, and a certificate they can show supervisors or clients.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Operators</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Less manual chasing; repository + completion records centralized for audits (with stabilization backlog items tracked openly).
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-surface border border-border">
              <h4 className="font-display font-bold text-lg mb-3 text-success">Lumen Dev</h4>
              <p className="text-ink-muted font-mono text-sm leading-relaxed">
                Delivery anchored in docs/MOC.md and docs/features so scope, risks, and “next steps” stay aligned with stakeholders.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
