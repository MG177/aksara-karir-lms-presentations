'use client';

import { motion } from 'motion/react';
import { Lightbulb, FileText, Code, Rocket } from 'lucide-react';

export type TimelineSectionVariant = 'default' | 'presentation';

const timelineEvents = [
  {
    date: 'Phase 1',
    title: 'Discovery & docs',
    description: 'Align on Aksara Karir personas, MOC scope in/out, and feature acceptance under docs/features. Commercial items stay “to be agreed” until an SOW references amounts.',
    icon: <Lightbulb className="w-6 h-6 text-warning" />,
    color: 'border-warning/30 bg-warning/10',
    dotColor: 'bg-warning',
  },
  {
    date: 'Phase 2',
    title: 'Architecture lock',
    description: 'Next.js App Router, Supabase Auth, Postgres + TypeORM, R2, Resend, WAHA, certificate pipeline—captured in docs/architecture and docs/decisions.',
    icon: <FileText className="w-6 h-6 text-ink" />,
    color: 'border-border bg-surface',
    dotColor: 'bg-ink',
  },
  {
    date: 'Phase 3',
    title: 'Implementation',
    description: 'Build registration, schedules, repository, certificates, and notifications against feat-* docs; Playwright e2e on critical paths.',
    icon: <Code className="w-6 h-6 text-success" />,
    color: 'border-success/30 bg-success/10',
    dotColor: 'bg-success',
  },
  {
    date: 'Phase 4',
    title: 'Stabilization / handover',
    description: 'Address backlog P0 items (crons, backups, RLS evaluation, staging, observability) under retainer or sprint—no fabricated calendar dates in-repo.',
    icon: <Rocket className="w-6 h-6 text-danger" />,
    color: 'border-danger/30 bg-danger/10',
    dotColor: 'bg-danger',
  },
];

type TimelineSectionProps = {
  variant?: TimelineSectionVariant;
};

export default function TimelineSection({ variant = 'default' }: TimelineSectionProps) {
  const compact = variant === 'presentation';

  return (
    <section
      className={
        compact
          ? 'py-10 sm:py-14 px-4 sm:px-6 md:px-10 lg:px-16 relative bg-background border-t border-border'
          : 'py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-background border-t border-border'
      }
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={compact ? 'mb-8 md:mb-12 text-center' : 'mb-12 md:mb-20 text-center'}
        >
          <h2
            className={
              compact
                ? 'font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-3'
                : 'font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4'
            }
          >
            Delivery timeline
          </h2>
          <p
            className={
              compact
                ? 'text-ink-muted max-w-2xl mx-auto text-sm sm:text-base font-mono'
                : 'text-ink-muted max-w-2xl mx-auto text-base sm:text-lg font-mono'
            }
          >
            Phased delivery with explicit stabilization—calendar dates and IDR figures only when they appear in your executed SOW or commercial appendix, not in this repo.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className={compact ? 'space-y-5 sm:space-y-6 md:space-y-8' : 'space-y-8 md:space-y-12'}>
            {timelineEvents.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${compact ? 'gap-4 md:gap-0' : 'gap-6 md:gap-0'
                    } ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 border-background -translate-x-1/2 md:mt-0 z-10 shadow-sm ${compact ? 'mt-5' : 'mt-6'
                      }`}
                  >
                    <div className={`w-full h-full rounded-full ${event.dotColor}`} />
                  </div>

                  {/* Content Box */}
                  <div
                    className={`w-full md:w-1/2 md:pl-0 pl-12 ${compact
                      ? isEven
                        ? 'md:pr-10 lg:pr-12'
                        : 'md:pl-10 lg:pl-12'
                      : isEven
                        ? 'md:pr-12'
                        : 'md:pl-12'
                      }`}
                  >
                    <div
                      className={`border ${event.color} relative group overflow-hidden ${compact ? 'p-4 sm:p-5 rounded-xl' : 'p-6 rounded-2xl'
                        }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-b from-surface-hover to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div className={`flex items-center ${compact ? 'gap-3 mb-3' : 'gap-4 mb-4'}`}>
                          <div
                            className={`bg-background border border-border [&_svg]:shrink-0 ${compact
                              ? 'p-2.5 sm:p-3 rounded-xl [&_svg]:w-5 [&_svg]:h-5 sm:[&_svg]:w-6 sm:[&_svg]:h-6'
                              : 'p-3 rounded-xl'
                              }`}
                          >
                            {event.icon}
                          </div>
                          <div>
                            <div
                              className={`font-mono text-ink-muted font-bold tracking-wider uppercase ${compact
                                ? 'text-xs sm:text-sm mb-1'
                                : 'text-xs sm:text-sm mb-1'
                                }`}
                            >
                              {event.date}
                            </div>
                            <h3
                              className={`font-display font-bold uppercase tracking-wide ${compact
                                ? 'text-base sm:text-lg md:text-xl'
                                : 'text-lg sm:text-xl'
                                }`}
                            >
                              {event.title}
                            </h3>
                          </div>
                        </div>
                        <p
                          className={`text-ink-muted font-mono leading-relaxed ${compact ? 'text-sm md:text-base' : 'text-sm'
                            }`}
                        >
                          {event.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
