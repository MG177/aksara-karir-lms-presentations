'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, PlayCircle, Video } from 'lucide-react';

type Props = {
  videoMp4Url: string;
  videoWebmUrl: string;
};

export default function DemoPageClient({ videoMp4Url, videoWebmUrl }: Props) {
  const hasVideo = !!videoMp4Url;
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <main className="min-h-screen bg-background flex flex-col">
      {/* Minimal header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-24 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-xs text-ink-muted hover:text-success uppercase tracking-widest flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to proposal
          </Link>
          <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest hidden sm:inline">
            WIWOKDETOK
          </span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.07] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-success/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-center gap-3 sm:gap-4"
          >
            <div className="flex items-center justify-center gap-2">
              <Video className="w-6 h-6 text-success shrink-0" />
              <h1 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tighter text-ink">
                Demo
              </h1>
            </div>
            <p className="text-ink-muted font-mono text-sm text-center sm:text-left max-w-md">
              Walk-o-Meter map · Bang Jaga AI chat · Talk Ledger promise feed
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
            className="relative aspect-video rounded-xl sm:rounded-2xl border border-border bg-surface overflow-hidden group border-glow"
          >
            {hasVideo && isPlaying ? (
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
                onEnded={() => setIsPlaying(false)}
              >
                {videoWebmUrl && <source src={videoWebmUrl} type="video/webm" />}
                <source src={videoMp4Url} type="video/mp4" />
              </video>
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-surface to-background flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1920')] opacity-15 bg-cover bg-center" />

                <div className="relative z-10 flex flex-col items-center">
                  <button
                    onClick={() =>
                      hasVideo ? setIsPlaying(true) : alert('Demo video coming soon!')
                    }
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-success/15 border border-success/40 flex items-center justify-center text-success hover:bg-success hover:text-white hover:border-success transition-all duration-300 group-hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-success focus-visible:ring-offset-2 focus-visible:ring-offset-background [&>svg]:w-10 [&>svg]:h-10 sm:[&>svg]:w-12 sm:[&>svg]:h-12"
                  >
                    <PlayCircle className="w-12 h-12" />
                  </button>
                  <span className="mt-5 font-mono text-xs uppercase tracking-widest text-ink-muted">
                    {hasVideo ? 'Play' : 'Video coming soon'}
                  </span>
                </div>
              </div>
            )}

            {!isPlaying && (
              <>
                <div className="absolute top-4 left-4 font-mono text-[10px] text-success uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  LIVE_FEED
                </div>
                <div className="absolute top-4 right-4 font-mono text-[10px] text-ink-muted uppercase tracking-widest">
                  REC_001
                </div>
                <div className="absolute bottom-4 left-4 font-mono text-[10px] text-ink-muted uppercase tracking-widest">
                  00:00:00 / 00:05:32
                </div>
                <div className="absolute bottom-4 right-4 flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-0.5 h-3 bg-success/40 rounded-full animate-pulse"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              </>
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="mt-6 text-center font-mono text-[11px] text-ink-muted uppercase tracking-widest"
          >
            Full product walkthrough · LumenDev
          </motion.p>
        </div>
      </div>

      <footer className="py-6 px-4 border-t border-border">
        <div className="font-mono text-[10px] text-ink-muted uppercase tracking-widest text-center">
          &copy; {new Date().getFullYear()} LumenDev
        </div>
      </footer>
    </main>
  );
}
