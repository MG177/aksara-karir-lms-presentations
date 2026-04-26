import { readFileSync, existsSync } from 'fs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FileText } from 'lucide-react';
import MarkdownContent from '@/components/MarkdownContent';
import { DOCS, getDocFilePath } from '@/lib/docs-config';

export function generateStaticParams() {
  const docParams = DOCS.map(({ slug }) => ({ slug: [slug] }));
  return [{ slug: [] }, ...docParams];
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug: slugSegments } = await params;
  const slug = slugSegments?.[0];

  if (!slug) {
    return <DocIndex />;
  }

  const doc = DOCS.find((d) => d.slug === slug);
  if (!doc) notFound();
  const filePath = getDocFilePath(doc.path);
  if (!existsSync(filePath)) {
    notFound();
  }

  const content = readFileSync(filePath, 'utf-8');
  return (
    <article className="py-4">
      <MarkdownContent content={content} />
    </article>
  );
}

function DocIndex() {
  return (
    <div className="py-8">
      <h1 className="font-display text-3xl font-bold text-ink uppercase tracking-tighter mb-2">
        Feature specs
      </h1>
      <p className="text-ink-muted font-mono text-sm mb-8">
        LMS feature specs — registration, schedule, file repository, certificates (see PRD summary).
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {DOCS.map(({ slug, label }) => (
          <Link
            key={slug}
            href={`/docs/features/${slug}`}
            className="group block p-6 rounded-2xl border border-border bg-background hover:bg-surface-hover transition-all"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-success/10 border border-success/20 text-success">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="font-display text-xl font-bold text-ink group-hover:text-success transition-colors">
                {label}
              </h2>
            </div>
            <span className="font-mono text-xs text-ink-muted uppercase tracking-widest">
              View spec →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
