import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import MermaidDiagram from '@/components/MermaidDiagram';

const proseClass =
  'prose prose-neutral dark:prose-invert max-w-none prose-headings:font-display prose-headings:tracking-tight prose-p:text-ink prose-p:leading-relaxed prose-li:text-ink prose-code:font-mono prose-code:text-sm prose-code:bg-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-pre:bg-surface prose-pre:border prose-pre:border-border';

export default function MarkdownContent({ content }: { content: string }) {
  return (
    <div className={proseClass}>
      <div className="overflow-x-auto">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code: ({ className, children, ...props }) => {
              const classStr = Array.isArray(className) ? className.join(' ') : String(className ?? '');
              const isMermaid = classStr.includes('language-mermaid');
              if (isMermaid) {
                const raw =
                  typeof children === 'string'
                    ? children
                    : Array.isArray(children)
                      ? children.map((c) => (typeof c === 'string' ? c : String(c ?? ''))).join('')
                      : String(children ?? '');
                const source = raw.trim();
                return (
                  <div className="mermaid-block not-prose my-6">
                    <MermaidDiagram source={source} />
                  </div>
                );
              }
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
            table: ({ children }) => (
              <div className="overflow-x-auto my-6 -mx-2">
                <table className="min-w-full border-collapse border border-border rounded-lg overflow-hidden">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-surface border-b border-border">{children}</thead>
            ),
            th: ({ children }) => (
              <th className="border-b border-border px-4 py-3 text-left font-display font-semibold text-ink">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="border-b border-border px-4 py-3 text-ink">{children}</td>
            ),
            tr: ({ children }) => (
              <tr className="border-b border-border last:border-b-0">{children}</tr>
            ),
            tbody: ({ children }) => <tbody>{children}</tbody>,
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
