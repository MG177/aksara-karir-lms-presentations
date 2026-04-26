import Link from 'next/link';
import DocsSidebar from './DocsSidebar';
import { DOCS } from '@/lib/docs-config';

export default function DocsFeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          <aside className="md:w-56 flex-shrink-0">
            <Link
              href="/"
              className="font-mono text-xs text-ink-muted hover:text-ink uppercase tracking-widest mb-4 inline-flex items-center min-h-[44px]"
            >
              ← Proposal
            </Link>
            <DocsSidebar docs={DOCS} />
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
