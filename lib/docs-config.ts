import path from 'path';

/**
 * Doc entries for /docs/features. path is relative to project root `specs/` directory
 * (the `docs/` path is a git submodule in this repo; feature markdown lives under `specs/features/`).
 */
export type DocEntry = {
  slug: string;
  label: string;
  featureId: string;
  /** Path relative to specs/ — served at /docs/features/:slug */
  path: string;
};

export const DOCS: readonly DocEntry[] = [
  { slug: 'prd-summary', label: 'PRD summary', featureId: 'P-000', path: 'features/feat-prd-summary.md' },
  { slug: 'registration', label: 'Registration', featureId: 'F-101', path: 'features/feat-registration.md' },
  { slug: 'schedule', label: 'Schedule', featureId: 'F-102', path: 'features/feat-schedule.md' },
  { slug: 'file-repository', label: 'File repository', featureId: 'F-103', path: 'features/feat-file-repository.md' },
  {
    slug: 'file-repository-implementation',
    label: 'File repository (implementation)',
    featureId: 'F-103b',
    path: 'features/feat-file-repository-implementation.md',
  },
  { slug: 'certificates', label: 'Certificates', featureId: 'F-104', path: 'features/feat-certificates.md' },
  { slug: 'api-overview', label: 'API overview', featureId: 'API', path: 'features/api-overview.md' },
  { slug: 'deck-copy-mapping', label: 'Deck copy → specs', featureId: 'META', path: 'features/deck-copy-source-mapping.md' },
];

export function getDocFilePath(relativePath: string): string {
  return path.join(process.cwd(), 'specs', relativePath);
}
