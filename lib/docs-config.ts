import path from 'path';

/**
 * Doc entries for /docs/features. path is relative to project root docs/ directory.
 */
export type DocEntry = {
  slug: string;
  label: string;
  featureId: string;
  /** Path relative to docs/ — can be anywhere under docs/ (e.g. features/feat-x.md, architecture/adr.md) */
  path: string;
};

export const DOCS: readonly DocEntry[] = [
  { slug: 'db-erd', label: 'DB ERD', featureId: 'DB', path: 'db-erd.md' },
  { slug: 'promise-tracker', label: 'Promise Tracker (Talk Ledger)', featureId: 'F-001', path: 'features/feat-promise-tracker.md' },
  { slug: 'bang-jaga', label: 'Bang Jaga AI', featureId: 'F-002', path: 'features/feat-bang-jaga.md' },
  { slug: 'walk-o-meter', label: 'Walk-o-Meter', featureId: 'F-003', path: 'features/feat-walk-o-meter.md' },
  { slug: 'profile', label: 'Profile & Gamification', featureId: 'F-004', path: 'features/feat-profile.md' },
];

export function getDocFilePath(relativePath: string): string {
  return path.join(process.cwd(), 'docs', relativePath);
}
