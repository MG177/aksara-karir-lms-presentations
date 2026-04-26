import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css'; // Global styles
import CustomCursor, { CustomCursorProvider } from '@/components/CustomCursor';
import NotifyOnOpen from '@/components/NotifyOnOpen';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProposalChatbot } from '@/components/ProposalChatbot';

const inter = Inter({
  weight: ['400', '500', '700', '900'],
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Project Proposal | WIWOKDETOK',
  description: 'A single-page, production-grade project proposal for WIWOKDETOK.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="bg-background text-ink font-body antialiased selection:bg-success/30 selection:text-ink" suppressHydrationWarning>
        {/* <ThemeProvider attribute="class" defaultTheme="civic" themes={['light', 'gray', 'dark', 'civic']} disableTransitionOnChange> */}
        <ThemeProvider attribute="class" defaultTheme="civic" themes={['civic', 'gray', 'dark', 'light']} disableTransitionOnChange>
          <CustomCursorProvider>
            <NotifyOnOpen />
            <CustomCursor />
            <ThemeToggle />
            <ProposalChatbot />
            {children}
          </CustomCursorProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
