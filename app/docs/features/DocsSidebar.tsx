'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText } from 'lucide-react';

type Doc = { slug: string; label: string; featureId: string };

export default function DocsSidebar({ docs }: { docs: readonly Doc[] }) {
  const pathname = usePathname();
  const sorted = [...docs].sort((a, b) => a.featureId.localeCompare(b.featureId));
  return (
    <nav className="space-y-1">
      <p className="font-mono text-xs text-ink-muted uppercase tracking-widest mb-3">
        Feature specs
      </p>
      {sorted.map(({ slug, label }) => {
        const href = `/docs/features/${slug}`;
        const isActive = pathname === href;
        return (
          <Link
            key={slug}
            href={href}
            className={`group flex items-center gap-2 py-3 px-3 rounded-lg font-mono text-sm transition-colors ${isActive
              ? 'bg-surface-hover text-ink border-l-2 border-success'
              : 'text-ink-muted hover:bg-surface-hover hover:text-ink'
              }`}
          >
            <FileText className="w-4 h-4 flex-shrink-0 opacity-60 group-hover:opacity-100" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
