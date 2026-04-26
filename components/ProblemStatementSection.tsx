'use client';

import { useLayoutEffect, useState } from 'react';
import { motion } from 'motion/react';

const PROBLEM_BG = '/images/problem-media-noise-bg.png';

/**
 * PDF export uses html-to-image off-screen; next/image often rasterizes blank here.
 * A real CSS background + absolute URL is reliable. `data-pdf-fullbleed` keeps min-height
 * during `data-pdf-export` (see globals.css).
 */
export default function ProblemStatementSection() {
  const [bgUrl, setBgUrl] = useState(PROBLEM_BG);

  useLayoutEffect(() => {
    setBgUrl(new URL(PROBLEM_BG, window.location.origin).href);
  }, []);

  return (
    <section
      data-pdf-fullbleed="true"
      className="relative isolate box-border min-h-full h-full w-full min-w-0 flex flex-1 flex-col self-stretch overflow-hidden bg-[#050505]"
    >
      {/* CSS background — html-to-image captures this; next/image often does not */}
      <div
        className="absolute inset-0 z-0 min-h-full min-w-full bg-no-repeat"
        style={{
          backgroundImage: `url('${bgUrl.replace(/'/g, "\\'")}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.38)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_95%_70%_at_50%_50%,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.28)_55%,transparent_72%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.35)_30%,transparent_55%)]"
        aria-hidden
      />

      <div className="relative z-10 flex flex-1 flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mx-auto w-full max-w-5xl text-center"
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-red-400/95 mb-5 sm:mb-7 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
            The problem
          </p>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tighter leading-[0.92] text-white [text-shadow:0_6px_40px_rgba(0,0,0,0.9)]">
            Compliance
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-300 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
              without a paper trail.
            </span>
          </h2>
          <p className="mt-6 sm:mt-8 font-mono text-sm sm:text-base md:text-lg text-white/80 tracking-wide max-w-lg mx-auto leading-relaxed [text-shadow:0_2px_16px_rgba(0,0,0,0.85)]">
            Training for mining and geology teams is only as strong as enrollment, schedules, materials, and proof of completion—often scattered across spreadsheets, chat threads, and ad hoc files.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
