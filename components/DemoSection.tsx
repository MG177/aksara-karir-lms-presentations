'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { PlayCircle, Video } from 'lucide-react';

type Props = {
  videoMp4Url?: string;
  videoWebmUrl?: string;
};

export default function DemoSection({
  videoMp4Url = process.env.NEXT_PUBLIC_DEMO_VIDEO_MP4_URL ?? '',
  videoWebmUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_WEBM_URL ?? '',
}: Props) {
  const hasVideo = !!videoMp4Url;
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 relative bg-background border-t border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-success/20 rounded-t-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12 md:mb-16 text-center"
        >
          <h2 className="font-display text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-3 md:mb-4 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <Video className="w-8 h-8 sm:w-10 sm:h-10 text-success shrink-0" />
            <span>Aksara Karir walkthrough</span>
          </h2>
          <p className="text-ink-muted max-w-2xl mx-auto text-base sm:text-lg font-mono mb-4">
            Registration, cohort schedule, R2-backed reader, certificate download, Resend/WAHA touchpoints—when a narrated capture is available.
          </p>
          <Link
            href="/demo"
            className="inline-flex items-center gap-2 font-mono text-xs text-success hover:text-success-hover uppercase tracking-widest transition-colors"
          >
            Open demo page
            <span className="text-ink-muted">→</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="relative aspect-video rounded-xl sm:rounded-2xl md:rounded-3xl border border-border bg-surface overflow-hidden group border-glow"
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
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1920')] opacity-20 bg-cover bg-center" />

              <div className="relative z-10 flex flex-col items-center">
                <button
                  onClick={() => hasVideo ? setIsPlaying(true) : alert('Configure NEXT_PUBLIC_DEMO_VIDEO_MP4_URL for a narrated walkthrough.')}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-success/20 border border-success/50 flex items-center justify-center text-success hover:bg-success hover:text-white transition-all duration-300 group-hover:scale-110 [&>svg]:w-8 [&>svg]:h-8 sm:[&>svg]:w-10 sm:[&>svg]:h-10 md:[&>svg]:w-12 md:[&>svg]:h-12"
                >
                  <PlayCircle className="w-12 h-12" />
                </button>
                <span className="mt-4 sm:mt-6 font-mono text-xs sm:text-sm uppercase tracking-widest text-ink-muted">
                  {hasVideo ? 'Play walkthrough' : 'Video not configured'}
                </span>
              </div>
            </div>
          )}

          {!isPlaying && (
            <>
              <div className="absolute top-3 left-3 sm:top-6 sm:left-6 font-mono text-[10px] sm:text-xs text-success uppercase tracking-widest flex items-center gap-1.5 sm:gap-2">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-success animate-pulse" /> LMS_PREVIEW
              </div>
              <div className="absolute top-3 right-3 sm:top-6 sm:right-6 font-mono text-[10px] sm:text-xs text-ink-muted uppercase tracking-widest">
                AKSARA_KARIR
              </div>
              <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 font-mono text-[10px] sm:text-xs text-ink-muted uppercase tracking-widest">
                00:00:00 / --:--
              </div>
              <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 flex gap-0.5 sm:gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-0.5 sm:w-1 h-3 sm:h-4 bg-success/50 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
