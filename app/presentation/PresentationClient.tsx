'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Home,
  Loader2,
  Maximize2,
  Minimize2,
  MousePointer2,
} from 'lucide-react';
import { useCustomCursor } from '@/components/CustomCursor';
import {
  DEFAULT_DECK_CONFIG,
  type PresentationDeckProps,
  type SlideEntry,
} from '@/lib/presentation/types';
import {
  getCaptureOptions,
  normalizeSvgOpacityInSubtree,
  snapshotAndForceReveal,
} from '@/lib/pdf/forceRevealForCapture';

/** relatedTarget / blur targets are not always a DOM Node (e.g. plugins, window); Node.contains requires a Node. */
function isDomNode(target: EventTarget | null | undefined): target is Node {
  return typeof Node !== 'undefined' && target instanceof Node;
}

function getFullscreenElement(): Element | null {
  const d = document as Document & {
    webkitFullscreenElement?: Element | null;
    mozFullScreenElement?: Element | null;
  };
  return (
    document.fullscreenElement ??
    d.webkitFullscreenElement ??
    d.mozFullScreenElement ??
    null
  );
}

async function exitFullscreenCompat() {
  const d = document as Document & {
    webkitExitFullscreen?: () => Promise<void> | void;
    mozCancelFullScreen?: () => Promise<void> | void;
  };
  if (document.exitFullscreen) await document.exitFullscreen();
  else if (d.webkitExitFullscreen) await d.webkitExitFullscreen();
  else if (d.mozCancelFullScreen) await d.mozCancelFullScreen();
}

async function requestFullscreenCompat(el: HTMLElement) {
  const anyEl = el as HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
    mozRequestFullScreen?: () => Promise<void> | void;
  };
  if (el.requestFullscreen) await el.requestFullscreen();
  else if (anyEl.webkitRequestFullscreen) await anyEl.webkitRequestFullscreen();
  else if (anyEl.mozRequestFullScreen) await anyEl.mozRequestFullScreen();
}

const CHROME_HIDE_MS = 380;

export default function PresentationClient<TContext>({
  slides,
  context,
  config: configOverrides,
}: PresentationDeckProps<TContext>) {
  const cfg = { ...DEFAULT_DECK_CONFIG, ...configOverrides };
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [[slidePage, direction], setSlide] = useState([0, 0]);
  const reduceMotion = useReducedMotion();
  const liveRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const topChromeRef = useRef<HTMLDivElement>(null);
  const bottomChromeRef = useRef<HTMLDivElement>(null);
  const topHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bottomHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [topChromeOpen, setTopChromeOpen] = useState(false);
  const [bottomChromeOpen, setBottomChromeOpen] = useState(false);
  const [pdfExporting, setPdfExporting] = useState(false);
  const { customCursorEnabled, toggleCustomCursor } = useCustomCursor();
  const pdfSlideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pdfCaptureRootRef = useRef<HTMLDivElement>(null);

  const clearTopHide = useCallback(() => {
    if (topHideTimer.current) {
      clearTimeout(topHideTimer.current);
      topHideTimer.current = null;
    }
  }, []);

  const clearBottomHide = useCallback(() => {
    if (bottomHideTimer.current) {
      clearTimeout(bottomHideTimer.current);
      bottomHideTimer.current = null;
    }
  }, []);

  const scheduleTopHide = useCallback(() => {
    clearTopHide();
    topHideTimer.current = setTimeout(() => setTopChromeOpen(false), CHROME_HIDE_MS);
  }, [clearTopHide]);

  const scheduleBottomHide = useCallback(() => {
    clearBottomHide();
    bottomHideTimer.current = setTimeout(() => setBottomChromeOpen(false), CHROME_HIDE_MS);
  }, [clearBottomHide]);

  const onTopChromeLeave = useCallback(
    (e: React.MouseEvent) => {
      const next = e.relatedTarget;
      if (isDomNode(next) && topChromeRef.current?.contains(next)) return;
      scheduleTopHide();
    },
    [scheduleTopHide],
  );

  const onBottomChromeLeave = useCallback(
    (e: React.MouseEvent) => {
      const next = e.relatedTarget;
      if (isDomNode(next) && bottomChromeRef.current?.contains(next)) return;
      scheduleBottomHide();
    },
    [scheduleBottomHide],
  );

  useEffect(() => {
    return () => {
      clearTopHide();
      clearBottomHide();
    };
  }, [clearTopHide, clearBottomHide]);

  const goTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    setSlide([clamped, clamped > index ? 1 : -1]);
    setIndex(clamped);
  }, [index, total]);

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(async () => {
    const el = rootRef.current;
    if (!el) return;
    try {
      if (getFullscreenElement()) await exitFullscreenCompat();
      else await requestFullscreenCompat(el);
    } catch {
      /* user gesture / unsupported */
    }
  }, []);

  useEffect(() => {
    const syncFs = () => setIsFullscreen(!!getFullscreenElement());
    document.addEventListener('fullscreenchange', syncFs);
    document.addEventListener('webkitfullscreenchange', syncFs);
    return () => {
      document.removeEventListener('fullscreenchange', syncFs);
      document.removeEventListener('webkitfullscreenchange', syncFs);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target;
      if (t instanceof HTMLElement) {
        const tag = t.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || t.isContentEditable) return;
      }
      if (e.key === 'f' || e.key === 'F') {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        void toggleFullscreen();
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(total - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, goTo, total, toggleFullscreen]);

  useEffect(() => {
    document.documentElement.classList.add('presentation-active');
    return () => document.documentElement.classList.remove('presentation-active');
  }, []);

  const handleDownloadPdf = useCallback(async () => {
    setPdfExporting(true);
    const docEl = document.documentElement;
    const captureRoot = pdfCaptureRootRef.current;
    docEl.setAttribute('data-pdf-export', '1');

    const rootInline = captureRoot
      ? {
        left: captureRoot.style.left,
        top: captureRoot.style.top,
        zIndex: captureRoot.style.zIndex,
        transform: captureRoot.style.transform,
      }
      : null;
    if (captureRoot) {
      captureRoot.style.left = '0';
      captureRoot.style.top = '0';
      captureRoot.style.zIndex = '2147483646';
      captureRoot.style.transform = 'none';
    }

    const slideEls =
      captureRoot != null ? (Array.from(captureRoot.children) as HTMLElement[]) : [];

    try {
      const [{ toCanvas }, { jsPDF }] = await Promise.all([
        import('html-to-image'),
        import('jspdf'),
      ]);
      await document.fonts.ready;
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = `${window.location.origin}/images/problem-media-noise-bg.png`;
      });
      await new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

      const orient = cfg.defaultPdfOrientation === 'landscape' ? 'l' : 'p';
      const pdf = new jsPDF({ orientation: orient, unit: 'mm', format: 'a4' });
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const pageAspect = pageW / pageH;

      for (let i = 0; i < total; i++) {
        if (i > 0) pdf.addPage('a4', orient);
        const el = pdfSlideRefs.current[i];
        if (!el) continue;

        for (let j = 0; j < slideEls.length; j++) {
          slideEls[j].style.display = j === i ? 'block' : 'none';
        }
        await new Promise<void>((r) => requestAnimationFrame(() => r()));

        let canvas: HTMLCanvasElement;
        await new Promise<void>((r) => requestAnimationFrame(() => r()));
        await new Promise<void>((r) => requestAnimationFrame(() => r()));
        await new Promise<void>((r) => setTimeout(r, 320));
        const restoreReveal = snapshotAndForceReveal(el);
        const restoreSvg = normalizeSvgOpacityInSubtree(el);
        const prevWidth = el.style.width;
        const prevMinWidth = el.style.minWidth;
        const prevMinHeight = el.style.minHeight;
        try {
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
          const { width, height, pixelRatio } = getCaptureOptions(el, pageAspect);
          /*
           * getCaptureOptions can widen or increase height on the raster to match the PDF page aspect ratio while
           * the slide DOM is still ~capture-root width. html-to-image then draws that wide canvas with
           * the narrow subtree left-aligned — white band on the right (grid/bg stops). Matching the
           * shell to the target dimensions forces a reflow so backgrounds and flex children fill the raster.
           */
          el.style.width = `${width}px`;
          el.style.minWidth = `${width}px`;
          el.style.minHeight = `${height}px`;
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
          await new Promise<void>((r) => requestAnimationFrame(() => r()));
          const fullBleed =
            el.querySelector<HTMLElement>('[data-pdf-fullbleed="true"]') != null;
          canvas = await toCanvas(el, {
            width,
            height,
            pixelRatio,
            /* Dark canvas behind full-bleed slides so letterboxing / bleed isn’t harsh white */
            backgroundColor: fullBleed ? '#050505' : '#ffffff',
            cacheBust: true,
          });
        } finally {
          if (prevWidth) el.style.width = prevWidth;
          else el.style.removeProperty('width');
          if (prevMinWidth) el.style.minWidth = prevMinWidth;
          else el.style.removeProperty('min-width');
          if (prevMinHeight) el.style.minHeight = prevMinHeight;
          else el.style.removeProperty('min-height');
          restoreSvg();
          restoreReveal();
        }

        const imgData = canvas.toDataURL('image/jpeg', 0.9);
        const cw = canvas.width;
        const ch = canvas.height;
        const imgAspect = cw / ch;
        let drawW: number;
        let drawH: number;
        if (imgAspect > pageAspect) {
          drawW = pageW;
          drawH = pageW / imgAspect;
        } else {
          drawH = pageH;
          drawW = pageH * imgAspect;
        }
        const x = (pageW - drawW) / 2;
        const y = (pageH - drawH) / 2;
        pdf.addImage(imgData, 'JPEG', x, y, drawW, drawH, undefined, 'FAST');
      }

      pdf.save(`${cfg.pdfFileName}.pdf`);
    } catch (e) {
      console.error('PDF export failed', e);
    } finally {
      for (const s of slideEls) {
        s.style.removeProperty('display');
      }
      if (captureRoot && rootInline) {
        captureRoot.style.left = rootInline.left;
        captureRoot.style.top = rootInline.top;
        captureRoot.style.zIndex = rootInline.zIndex;
        captureRoot.style.transform = rootInline.transform;
      }
      docEl.removeAttribute('data-pdf-export');
      setPdfExporting(false);
    }
  }, [cfg.defaultPdfOrientation, total, cfg.pdfFileName]);

  const entry = slides[index];
  const transition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 380, damping: 32 };

  const slideVariants = {
    enter: (dir: number) => ({
      x: reduceMotion ? 0 : dir > 0 ? 48 : -48,
      opacity: reduceMotion ? 1 : 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: reduceMotion ? 0 : dir < 0 ? 48 : -48,
      opacity: reduceMotion ? 1 : 0,
    }),
  };

  const chromeTransition = reduceMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 420, damping: 36 };

  return (
    <div
      ref={rootRef}
      className="presentation-root relative h-[100dvh] min-h-[100dvh] w-full max-w-[100vw] overflow-hidden bg-background text-ink"
    >
      {pdfExporting ? (
        <div
          className="fixed inset-0 z-[2147483647] flex items-center justify-center bg-background/90 backdrop-blur-md pointer-events-auto"
          role="status"
          aria-live="polite"
        >
          <span className="text-sm font-medium text-ink">Generating PDF…</span>
        </div>
      ) : null}
      <div
        ref={liveRef}
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        Slide {index + 1} of {total}: {entry.title}
      </div>

      <div
        ref={topChromeRef}
        className="presentation-deck-chrome pointer-events-none fixed top-0 left-0 right-0 z-[65]"
        onMouseEnter={() => {
          clearTopHide();
          setTopChromeOpen(true);
        }}
        onMouseLeave={onTopChromeLeave}
        onFocusCapture={() => {
          clearTopHide();
          setTopChromeOpen(true);
        }}
        onBlurCapture={(e) => {
          const rt = e.relatedTarget;
          if (isDomNode(rt) && topChromeRef.current?.contains(rt)) return;
          scheduleTopHide();
        }}
      >
        <div
          className="pointer-events-auto h-10 shrink-0"
          aria-hidden
        />
        <motion.header
          initial={false}
          animate={topChromeOpen ? { y: 0 } : { y: '-100%' }}
          transition={chromeTransition}
          className="pointer-events-auto absolute left-0 right-0 top-0 flex items-center justify-between gap-3 px-4 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top,0px))] pb-3 bg-background/92 backdrop-blur-md border-b border-border shadow-lg"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={cfg.homeHref}
              className="presentation-chrome inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink hover:bg-surface-hover transition-colors interactive shrink-0"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">{cfg.homeLabel}</span>
            </Link>
            <span className="font-mono text-xs text-ink-muted truncate uppercase tracking-wider">
              {entry.title}
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-mono text-xs text-success tabular-nums">
              {index + 1} / {total}
            </span>
            {cfg.showFullscreen && (
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                className="inline-flex items-center justify-center rounded-xl border border-border bg-surface p-2.5 min-h-[44px] min-w-[44px] text-ink hover:bg-surface-hover transition-colors interactive"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                aria-pressed={isFullscreen}
                title={isFullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'}
              >
                {isFullscreen ? (
                  <Minimize2 className="w-5 h-5" aria-hidden />
                ) : (
                  <Maximize2 className="w-5 h-5" aria-hidden />
                )}
              </button>
            )}
          </div>
        </motion.header>
      </div>

      <div
        data-presentation-deck
        className="presentation-screen-only absolute inset-0 z-0 flex min-h-0 w-full flex-col overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden>
          <div className="presentation-deck-atmosphere" />
          <div
            className="pointer-events-none absolute inset-0 bg-grain opacity-[0.045] mix-blend-multiply dark:opacity-[0.07] dark:mix-blend-soft-light"
            aria-hidden
          />
        </div>
        <div className="relative z-[2] flex min-h-0 flex-1 w-full min-w-0 flex-col">
          <div className="min-h-0 flex-1 w-full overflow-y-auto overflow-x-hidden">
            <div className="presentation-slide-viewport flex min-h-full w-full flex-col items-stretch justify-center">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={slidePage}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={transition}
                  className="presentation-slide-shell will-change-transform w-full min-w-0"
                >
                  {entry.render(context)}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Edge prev/next: full 15% hit targets; gradient + chevron only on hover / active (touch) */}
        <div
          className="presentation-side-nav pointer-events-none absolute inset-0 z-[15] flex select-none"
          aria-hidden
        >
          <button
            type="button"
            tabIndex={-1}
            onClick={prev}
            disabled={index === 0}
            title="Previous slide"
            className="group relative flex h-full w-[15%] shrink-0 cursor-pointer items-center justify-start border-0 bg-transparent p-0 pl-2 sm:pl-4 text-left pointer-events-auto transition-none disabled:pointer-events-none disabled:opacity-40"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/22 via-black/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100 dark:from-black/35 dark:via-black/14 motion-reduce:transition-none"
            />
            <span className="relative z-[1] inline-flex h-14 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-full border border-border/70 bg-background/90 text-ink shadow-lg backdrop-blur-md opacity-0 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:scale-[1.02] group-active:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <ChevronLeft className="h-7 w-7 opacity-90 sm:h-6 sm:w-6" aria-hidden />
            </span>
          </button>
          <div className="min-w-0 flex-1 pointer-events-none" aria-hidden />
          <button
            type="button"
            tabIndex={-1}
            onClick={next}
            disabled={index === total - 1}
            title="Next slide"
            className="group relative flex h-full w-[15%] shrink-0 cursor-pointer items-center justify-end border-0 bg-transparent p-0 pr-2 sm:pr-4 text-right pointer-events-auto transition-none disabled:pointer-events-none disabled:opacity-40"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/22 via-black/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-active:opacity-100 dark:from-black/35 dark:via-black/14 motion-reduce:transition-none"
            />
            <span className="relative z-[1] inline-flex h-14 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-full border border-border/70 bg-background/90 text-ink shadow-lg backdrop-blur-md opacity-0 transition-[opacity,transform] duration-200 group-hover:opacity-100 group-hover:scale-[1.02] group-active:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <ChevronRight className="h-7 w-7 opacity-90 sm:h-6 sm:w-6" aria-hidden />
            </span>
          </button>
        </div>
      </div>

      <div
        className="presentation-print-only hidden"
        aria-hidden="true"
      >
        {slides.map((s) => (
          <div
            key={s.id}
            className="presentation-print-slide min-h-[100vh] box-border"
          >
            {s.render(context)}
          </div>
        ))}
      </div>

      <div ref={pdfCaptureRootRef} className="presentation-pdf-capture-root" aria-hidden="true">
        <MotionConfig reducedMotion="always" transition={{ duration: 0 }} skipAnimations>
          {slides.map((s, i) => (
            <div
              key={s.id}
              ref={(el) => {
                pdfSlideRefs.current[i] = el;
              }}
              className="presentation-pdf-capture-slide presentation-slide-shell bg-background text-ink"
            >
              {s.render(context)}
            </div>
          ))}
        </MotionConfig>
      </div>

      <div
        ref={bottomChromeRef}
        className="presentation-deck-chrome pointer-events-none fixed bottom-0 left-0 right-0 z-[65]"
        onMouseEnter={() => {
          clearBottomHide();
          setBottomChromeOpen(true);
        }}
        onMouseLeave={onBottomChromeLeave}
        onFocusCapture={() => {
          clearBottomHide();
          setBottomChromeOpen(true);
        }}
        onBlurCapture={(e) => {
          const rt = e.relatedTarget;
          if (isDomNode(rt) && bottomChromeRef.current?.contains(rt)) return;
          scheduleBottomHide();
        }}
      >
        <div
          className="pointer-events-auto h-10 shrink-0"
          aria-hidden
        />
        <motion.div
          initial={false}
          animate={bottomChromeOpen ? { y: 0 } : { y: '100%' }}
          transition={chromeTransition}
          className="pointer-events-auto absolute bottom-0 left-0 right-0 rounded-t-2xl border border-border/90 border-b-0 bg-background/95 shadow-[0_-16px_48px_rgba(0,0,0,0.12)] backdrop-blur-xl pb-[max(0.75rem,env(safe-area-inset-bottom))] ring-1 ring-black/[0.04] dark:ring-white/[0.06]"
        >
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-3 pt-3 sm:gap-4 sm:px-5 sm:pt-4 lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center lg:gap-x-3 lg:gap-y-0 lg:px-6 lg:py-2 lg:pt-3 xl:px-8 2xl:px-12">
            {/* Progress: dots + index (tight cluster; grid left column) */}
            <div className="flex w-full min-w-0 flex-col items-center gap-2 sm:flex-row sm:justify-center lg:justify-self-start lg:justify-start lg:gap-3">
              <nav
                className="flex min-h-[28px] max-w-full items-center justify-center gap-1.5 overflow-x-auto px-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Slide navigation"
              >
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(i)}
                    className={`h-2 shrink-0 rounded-full transition-all duration-300 interactive lg:h-1.5 ${i === index
                      ? 'w-7 bg-success lg:w-6'
                      : 'w-2 bg-border hover:bg-ink-muted-light'
                      }`}
                    aria-label={`Go to slide ${i + 1}: ${s.title}`}
                    aria-current={i === index ? 'true' : undefined}
                  />
                ))}
              </nav>
              <p className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted tabular-nums sm:text-[11px] lg:text-[11px]">
                Slide {index + 1} / {total}
              </p>
            </div>

            {/* Export: download PDF + cursor (grid middle column) */}
            <div
              className={`flex w-full flex-col gap-2 border-t border-border/70 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-2 lg:w-auto lg:max-w-none lg:flex-nowrap lg:items-center lg:justify-center lg:justify-self-center lg:gap-2 lg:border-l lg:border-t-0 lg:border-border/70 lg:pl-4 lg:pt-0 ${cfg.showPdfDownload ? '' : 'sm:justify-center'
                }`}
            >
              {cfg.showPdfDownload && (
                <button
                  type="button"
                  onClick={() => void handleDownloadPdf()}
                  disabled={pdfExporting}
                  aria-busy={pdfExporting}
                  title="Download PDF"
                  className="inline-flex h-11 min-h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-success/25 bg-success text-white shadow-sm transition-colors hover:bg-success-hover disabled:pointer-events-none disabled:opacity-60 interactive sm:h-10 sm:min-h-10 sm:w-10"
                  aria-label={pdfExporting ? 'Exporting PDF' : 'Download presentation as PDF'}
                >
                  {pdfExporting ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden />
                  ) : (
                    <Download className="h-4 w-4 shrink-0 opacity-95" aria-hidden />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={toggleCustomCursor}
                aria-pressed={customCursorEnabled}
                title={customCursorEnabled ? 'Custom cursor on' : 'Custom cursor off'}
                className={`inline-flex h-11 min-h-11 w-11 shrink-0 items-center justify-center rounded-lg border shadow-sm transition-colors interactive sm:h-10 sm:min-h-10 sm:w-10 ${customCursorEnabled
                  ? 'border-success/40 bg-success/10 text-success hover:bg-success/16'
                  : 'border-border bg-surface text-ink-muted hover:bg-surface-hover hover:text-ink'
                  }`}
                aria-label={
                  customCursorEnabled ? 'Disable custom presentation cursor' : 'Enable custom presentation cursor'
                }
              >
                <MousePointer2 className="h-4 w-4 shrink-0" aria-hidden />
              </button>
            </div>

            {/* Slide navigation: Back + Next (rightmost column) */}
            <div
              className="flex w-full justify-center justify-self-end lg:w-auto lg:shrink-0 lg:border-l lg:border-border/70 lg:pl-4"
              role="group"
              aria-label="Previous and next slide"
            >
              <div className="inline-flex w-full max-w-sm justify-center gap-1.5 sm:max-w-none lg:w-auto lg:rounded-xl lg:border lg:border-border/90 lg:bg-surface/70 lg:p-0.5 lg:shadow-inner">
                <button
                  type="button"
                  onClick={prev}
                  disabled={index === 0}
                  title="Previous slide"
                  className="inline-flex h-11 min-h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface shadow-sm transition-colors hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-35 interactive sm:h-10 sm:min-h-10 sm:w-10 lg:border-0 lg:bg-transparent lg:shadow-none"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5 shrink-0 opacity-80 lg:h-4 lg:w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={next}
                  disabled={index === total - 1}
                  title="Next slide"
                  className="inline-flex h-11 min-h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface shadow-sm transition-colors hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-35 interactive sm:h-10 sm:min-h-10 sm:w-10 lg:border-0 lg:bg-transparent lg:shadow-none"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5 shrink-0 opacity-80 lg:h-4 lg:w-4" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
