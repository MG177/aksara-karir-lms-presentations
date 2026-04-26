import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Presentation | WIWOKDETOK',
  description: 'Slide presentation of the WIWOKDETOK project proposal.',
};

export default function PresentationLayout({ children }: { children: React.ReactNode }) {
  return children;
}
