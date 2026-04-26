'use client';

import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-success/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-success/15 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-12 bg-success shrink-0" />
          <span className="font-mono text-success text-xs sm:text-sm tracking-widest uppercase">
            <span className="sm:hidden">LMS product overview</span>
            <span className="hidden sm:inline">LMS product overview · Registration · Schedule · Materials · Certificates</span>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] md:leading-[0.9] tracking-tighter mb-8 uppercase"
        >
          One place for <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-success">
            cohort learning
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="text-ink-muted font-mono text-base md:text-lg max-w-xl mb-8"
        >
          For <strong className="text-ink">Student learners</strong>, <strong className="text-ink">Professional learners</strong>, and{' '}
          <strong className="text-ink">Administrators</strong>: enroll once, join on time, open the right files for your group, and prove completion with a verifiable certificate.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-8 mt-12"
        >
          <div>
            <h3 className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">Product</h3>
            <p className="font-medium text-lg">Cohort LMS</p>
          </div>
          <div>
            <h3 className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">Learners</h3>
            <ul className="font-medium text-lg space-y-1">
              <li>Student learner</li>
              <li>Professional learner</li>
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">Operators</h3>
            <p className="font-medium text-lg">Administrator</p>
          </div>
          <div>
            <h3 className="font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">Surface</h3>
            <p className="font-medium text-lg text-success">Responsive web</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-12 left-6 md:left-12 lg:left-24 flex items-center gap-4"
      >
        <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center interactive hover:bg-surface-hover transition-colors">
          <ArrowDownRight className="w-5 h-5 text-success" />
        </div>
        <span className="font-mono text-xs text-ink-muted uppercase tracking-widest">Scroll to initialize</span>
      </motion.div>
    </section>
  );
}
