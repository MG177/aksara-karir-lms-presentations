import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Demo | WIWOKDETOK',
  description: 'Watch the WIWOKDETOK product demo — Walk-o-Meter, Bang Jaga AI, Talk Ledger.',
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
