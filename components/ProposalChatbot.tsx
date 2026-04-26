'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type ChatMessage = { role: 'user' | 'model'; content: string };

const TYPING_CHARS_PER_MS = 18; // ~18 chars per 50ms ≈ 360 chars/sec

function ChatBubbleMarkdown({ content }: { content: string }) {
  return (
    <div className="chat-markdown text-sm text-ink [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
          ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-0.5">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-0.5">{children}</ol>,
          li: ({ children }) => <li className="text-ink">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-ink">{children}</strong>,
          code: ({ className, children, ...props }) => {
            const isBlock = typeof className === 'string' && className?.startsWith('language-');
            if (isBlock) {
              return (
                <pre className="my-2 p-2 rounded bg-surface border border-border overflow-x-auto text-xs">
                  <code {...props}>{children}</code>
                </pre>
              );
            }
            return (
              <code className="px-1.5 py-0.5 rounded bg-surface border border-border font-mono text-xs" {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-2 p-2 rounded bg-surface border border-border overflow-x-auto text-xs">
              {children}
            </pre>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-success underline hover:no-underline"
            >
              {children}
            </a>
          ),
          h1: ({ children }) => <p className="font-semibold mt-2 mb-1">{children}</p>,
          h2: ({ children }) => <p className="font-semibold mt-2 mb-1">{children}</p>,
          h3: ({ children }) => <p className="font-semibold mt-2 mb-1">{children}</p>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export function ProposalChatbot() {
  const pathname = usePathname();
  const onPresentation = pathname === '/presentation' || pathname?.startsWith('/presentation/');
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [typingState, setTypingState] = React.useState<{ index: number; displayedLength: number } | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const typingTotalLenRef = React.useRef(0);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typingState]);

  // Typing animation: reveal content over time (effect runs once per new message, ref for total len)
  React.useEffect(() => {
    if (typingState === null) return;
    const totalLen = typingTotalLenRef.current;
    if (totalLen <= 0 || typingState.displayedLength >= totalLen) {
      setTypingState(null);
      return;
    }

    const start = Date.now();
    const frame = () => {
      const elapsed = Date.now() - start;
      const targetLen = Math.min(totalLen, Math.floor((elapsed / 50) * TYPING_CHARS_PER_MS));
      setTypingState((prev) => {
        if (!prev || targetLen <= prev.displayedLength) return prev;
        if (targetLen >= totalLen) return null;
        return { ...prev, displayedLength: targetLen };
      });
      if (targetLen < totalLen) {
        requestAnimationFrame(frame);
      } else {
        setTypingState(null);
      }
    };
    const id = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(id);
  }, [typingState?.index]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    const userMsg: ChatMessage = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setTypingState(null);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          { role: 'model', content: data.error ?? 'Something went wrong.' },
        ]);
        return;
      }
      const fullContent = data.message ?? '';
      setMessages((prev) => [...prev, { role: 'model', content: fullContent }]);
      typingTotalLenRef.current = fullContent.length;
      setTypingState({ index: messages.length, displayedLength: 0 });
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'model', content: 'Failed to get a response. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const getDisplayContent = (m: ChatMessage, index: number) => {
    if (m.role !== 'model' || typingState?.index !== index) return m.content;
    const len = typingState.displayedLength;
    return m.content.slice(0, len);
  };

  if (onPresentation) return null;

  return (
    <div className="presentation-chrome contents">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[min(400px,calc(100vw-3rem))] rounded-xl border border-border bg-background shadow-xl flex flex-col overflow-hidden"
            style={{ maxHeight: 'min(70vh, 560px)' }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
              <span className="font-mono text-sm font-medium text-ink">
                Proposal assistant
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-ink-muted hover:bg-surface-hover hover:text-ink transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px]"
            >
              {messages.length === 0 && (
                <p className="text-sm text-ink-muted">
                  Ask anything about this proposal or the docs. I’ll only answer from that
                  content.
                </p>
              )}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={
                    m.role === 'user'
                      ? 'ml-4 text-right'
                      : 'mr-4 text-left'
                  }
                >
                  <span
                    className={
                      m.role === 'user'
                        ? 'inline-block px-3 py-2 rounded-lg bg-success/15 text-ink text-sm max-w-[85%]'
                        : 'inline-block px-3 py-2 rounded-lg bg-surface border border-border text-ink text-sm max-w-[95%] text-left'
                    }
                  >
                    {m.role === 'user' ? (
                      m.content
                    ) : (
                      <ChatBubbleMarkdown content={getDisplayContent(m, i)} />
                    )}
                    {typingState?.index === i && typingState.displayedLength < m.content.length && (
                      <span className="inline-block w-2 h-4 ml-0.5 bg-success animate-pulse align-middle" aria-hidden />
                    )}
                  </span>
                </div>
              ))}
              {loading && (
                <div className="mr-4 text-left">
                  <span className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-surface border border-border text-ink-muted text-sm">
                    <span className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-ink-muted animate-bounce [animation-delay:0ms]" />
                      <span className="w-2 h-2 rounded-full bg-ink-muted animate-bounce [animation-delay:150ms]" />
                      <span className="w-2 h-2 rounded-full bg-ink-muted animate-bounce [animation-delay:300ms]" />
                    </span>
                  </span>
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="p-3 border-t border-border bg-surface">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about the proposal…"
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-success/40"
                  disabled={loading}
                  aria-label="Chat message"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-success text-white hover:bg-success-hover disabled:opacity-50 disabled:pointer-events-none transition-colors"
                  aria-label="Send"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 flex h-12 items-center justify-center gap-2 rounded-full bg-success px-3 sm:px-4 py-3 text-white shadow-lg hover:bg-success-hover transition-colors interactive text-sm font-medium"
        aria-label={open ? 'Close chat' : 'Open proposal assistant'}
        title="Proposal assistant"
      >
        {open ? (
          <X className="w-5 h-5 shrink-0" />
        ) : (
          <>
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Ask chatbot</span>
          </>
        )}
      </motion.button>
    </div>
  );
}
