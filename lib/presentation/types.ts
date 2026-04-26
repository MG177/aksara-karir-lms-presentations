import type { ReactNode } from 'react';

/**
 * A single slide in a presentation deck.
 *
 * @typeParam TContext - Arbitrary data bag passed to every slide's `render`.
 *   Defaults to `Record<string, never>` (no context needed).
 */
export type SlideEntry<TContext = Record<string, never>> = {
  id: string;
  title: string;
  render: (ctx: TContext) => ReactNode;
};

export type PdfOrientation = 'portrait' | 'landscape';

export type PresentationDeckConfig = {
  /** File name used when downloading the PDF (without extension). */
  pdfFileName?: string;
  /** Default PDF orientation. @default 'landscape' */
  defaultPdfOrientation?: PdfOrientation;
  /** Home link href. @default '/' */
  homeHref?: string;
  /** Home link label. @default 'Home' */
  homeLabel?: string;
  /** Whether to show the PDF download button. @default true */
  showPdfDownload?: boolean;
  /** Whether to show the fullscreen toggle. @default true */
  showFullscreen?: boolean;
};

export type PresentationDeckProps<TContext = Record<string, never>> = {
  slides: SlideEntry<TContext>[];
  /** Passed to every slide's `render(ctx)`. */
  context: TContext;
  config?: PresentationDeckConfig;
};

export const DEFAULT_DECK_CONFIG: Required<PresentationDeckConfig> = {
  pdfFileName: 'presentation',
  defaultPdfOrientation: 'landscape',
  homeHref: '/',
  homeLabel: 'Home',
  showPdfDownload: true,
  showFullscreen: true,
};
