'use client';

import { motion, useReducedMotion } from 'motion/react';

const stack = [
  { name: 'Registration & roles', line: 'Supabase Auth–backed access; learners and operators see what their role allows.' },
  { name: 'Schedule & cohorts', line: 'Published programs and sessions so nobody trains on the wrong day or version.' },
  { name: 'Repository & certificates', line: 'R2-backed files plus PDF certificates—evidence that completion actually happened.' },
];

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.14 },
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring' as const, stiffness: 420, damping: 26 },
  },
};

export default function SolutionStatementSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-surface min-h-0 py-20 sm:py-28 px-4 sm:px-6 md:px-12 lg:px-24">
      {/* Top spectral rail */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-success/50 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-[12%] top-0 z-[2] h-24 bg-[radial-gradient(ellipse_80%_100%_at_50%_0%,rgba(16,185,129,0.14),transparent)] blur-xl"
        aria-hidden
      />

      {/* Blooms — slow breathe */}
      <motion.div
        className="pointer-events-none absolute -left-1/4 top-0 h-[min(75%,32rem)] w-[min(85%,46rem)] rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,0.2),transparent)] blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : {
              scale: [1, 1.06, 1],
              opacity: [0.85, 1, 0.85],
            }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-1/5 bottom-0 h-[min(60%,28rem)] w-[min(75%,40rem)] rounded-full bg-[radial-gradient(closest-side,rgba(52,211,153,0.18),transparent)] blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : {
              scale: [1.04, 1, 1.04],
              opacity: [0.9, 0.75, 0.9],
            }
        }
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />

      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(248,250,252,0.88)_100%)] dark:bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,10,0.94)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4] [background-image:linear-gradient(var(--grid-color)_1px,transparent_1px),linear-gradient(90deg,var(--grid-color)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_28%,black,transparent)]"
        aria-hidden
      />

      {/* Giant watermark */}
      <p
        className="pointer-events-none absolute left-1/2 top-[6%] z-0 -translate-x-1/2 select-none font-display text-[clamp(6rem,22vw,14rem)] font-bold uppercase leading-none tracking-tighter text-success/[0.045] dark:text-success/[0.07]"
        aria-hidden
      >
        One
      </p>

      <div className="relative z-[1] mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-success/30 bg-background/75 px-4 py-1.5 shadow-[0_0_0_1px_rgba(16,185,129,0.08)_inset,0_8px_32px_-12px_rgba(16,185,129,0.25)] backdrop-blur-md sm:mb-10">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success/40 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success shadow-[0_0_16px_rgba(16,185,129,0.9)]" />
            </span>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-success">Our answer</p>
          </div>

          <div className="relative">
            {/* Rotating conic halo behind headline */}
            <motion.div
              className="pointer-events-none absolute -left-[min(40%,12rem)] -top-[min(35%,8rem)] h-[min(90%,24rem)] w-[min(90%,24rem)] rounded-full opacity-[0.35] blur-3xl dark:opacity-[0.45]"
              style={{
                background:
                  'conic-gradient(from 0deg at 50% 50%, transparent, rgba(16,185,129,0.5), rgba(52,211,153,0.35), transparent, transparent)',
              }}
              aria-hidden
              animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />

            <motion.h2
              className="relative font-display text-4xl font-bold uppercase leading-[0.92] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5rem]"
              initial={{ opacity: 0.92, scale: reduceMotion ? 1 : 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="relative inline-block">
                <span className="relative z-[1] text-transparent bg-clip-text bg-gradient-to-br from-[#6EE7B7] via-success to-emerald-700 [filter:drop-shadow(0_4px_32px_rgba(16,185,129,0.35))] dark:from-[#34D399] dark:via-success dark:to-emerald-400">
                  One system
                </span>
                {/* Animated shimmer bar */}
                <span
                  className="pointer-events-none absolute -bottom-2 left-0 h-1 w-full max-w-[6rem] overflow-hidden rounded-full sm:-bottom-2.5 sm:max-w-[7.5rem]"
                  aria-hidden
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-success/40 via-emerald-300 to-success/40" />
                  <motion.span
                    className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                    animate={reduceMotion ? { x: '-100%' } : { x: ['-100%', '200%'] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }}
                  />
                </span>
              </span>
              <br />
              <span className="relative z-[1] text-ink [text-shadow:0_2px_40px_rgba(15,23,42,0.06)] dark:[text-shadow:0_4px_48px_rgba(0,0,0,0.5)]">
                for the training lifecycle
              </span>
            </motion.h2>
          </div>

          <p className="relative z-[1] mt-9 max-w-3xl font-display text-xl font-bold tracking-tight text-ink sm:mt-11 sm:text-2xl md:text-3xl">
            Aksara Karir — registration, schedules, R2-backed materials, PDF certificates, Resend email, and WAHA WhatsApp where configured—all specified under <span className="font-mono text-lg sm:text-xl md:text-2xl">docs/features</span>.
          </p>

          <motion.ul
            className="relative z-[1] mt-12 space-y-4 sm:mt-16 sm:space-y-5"
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-40px' }}
          >
            {stack.map((item, i) => (
              <motion.li
                key={item.name}
                variants={rowVariants}
                className="group relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-background/80 to-background/40 shadow-[0_16px_48px_-24px_rgba(15,23,42,0.18),0_0_0_1px_rgba(255,255,255,0.06)_inset] backdrop-blur-[12px] transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-0.5 hover:border-success/40 hover:shadow-[0_24px_56px_-18px_rgba(16,185,129,0.22),0_0_0_1px_rgba(16,185,129,0.12)_inset] dark:from-background/50 dark:to-background/20 dark:shadow-[0_16px_48px_-24px_rgba(0,0,0,0.55)] dark:hover:border-success/35"
              >
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-emerald-300 via-success to-emerald-800 shadow-[0_0_20px_rgba(16,185,129,0.5)]"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
                  aria-hidden
                >
                  <div className="absolute inset-y-0 left-0 w-[45%] -translate-x-full skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[320%] dark:via-white/[0.14]" />
                </div>
                <div
                  className="pointer-events-none absolute -right-10 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full bg-success/[0.1] blur-2xl transition-all duration-500 group-hover:h-36 group-hover:w-36 group-hover:bg-success/[0.16]"
                  aria-hidden
                />

                <div className="relative flex gap-4 px-5 py-5 pl-7 sm:gap-6 sm:px-7 sm:py-6 sm:pl-8">
                  <span className="shrink-0 font-mono text-2xl font-bold tabular-nums text-success/[0.2] transition-all duration-300 group-hover:scale-105 group-hover:text-success/40 sm:text-3xl">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-bold text-success sm:text-xl">{item.name}</p>
                    <p className="mt-1 font-mono text-sm leading-relaxed text-ink-muted sm:text-base">{item.line}</p>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
