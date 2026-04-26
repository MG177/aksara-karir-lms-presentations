'use client';

import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

export default function MermaidDiagram({ source }: { source: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2, 9)}`);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!source?.trim() || !mounted) return;

    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    mermaid.initialize({
      startOnLoad: false,
      theme: 'neutral',
      securityLevel: 'loose',
    });

    const id = idRef.current;

    const run = () => {
      if (cancelled) return;
      mermaid
        .render(id, source)
        .then(({ svg, bindFunctions }) => {
          if (cancelled || !containerRef.current) return;
          containerRef.current.innerHTML = svg;
          bindFunctions?.(containerRef.current);
          setError(null);
        })
        .catch((err) => {
          if (!cancelled) setError(err?.message ?? 'Failed to render diagram');
        });
    };

    const raf = requestAnimationFrame(run);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [source, mounted]);

  if (error) {
    return (
      <pre className="my-4 p-4 rounded-lg bg-danger/10 border border-danger/30 text-danger text-sm overflow-x-auto">
        Mermaid error: {error}
      </pre>
    );
  }

  return (
    <div
      ref={containerRef}
      className="my-6 flex justify-center overflow-x-auto [&_svg]:max-w-full [&_svg]:h-auto min-h-[120px]"
      aria-label="Mermaid diagram"
    />
  );
}
