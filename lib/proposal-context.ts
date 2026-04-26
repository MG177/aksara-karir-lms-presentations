import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const DOCS_DIR = 'docs';
const README_PATH = 'README.md';

/**
 * Recursively collect all .md file paths under dir.
 */
function collectMdPaths(dir: string, base: string): string[] {
  const full = join(base, dir);
  let paths: string[] = [];
  try {
    const entries = readdirSync(full, { withFileTypes: true });
    for (const e of entries) {
      const rel = join(dir, e.name);
      if (e.isDirectory()) {
        paths = paths.concat(collectMdPaths(rel, base));
      } else if (e.isFile() && e.name.endsWith('.md')) {
        paths.push(join(base, rel));
      }
    }
  } catch {
    // ignore missing dir
  }
  return paths;
}

/**
 * Load README and all .md files under docs/ for chatbot context. Server-only (Node fs).
 */
export function loadProposalAndDocsContext(projectRoot: string): string {
  const parts: string[] = [];

  try {
    const readmePath = join(projectRoot, README_PATH);
    const readme = readFileSync(readmePath, 'utf-8');
    parts.push(`--- README ---\n${readme}`);
  } catch {
    // no README
  }

  const mdPaths = collectMdPaths(DOCS_DIR, projectRoot);
  for (const p of mdPaths) {
    try {
      const content = readFileSync(p, 'utf-8');
      const rel = p.replace(projectRoot, '').replace(/^\//, '');
      parts.push(`--- ${rel} ---\n${content}`);
    } catch {
      // skip
    }
  }

  return parts.join('\n\n');
}
