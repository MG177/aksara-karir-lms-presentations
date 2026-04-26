'use client';

import * as React from 'react';
import { Moon, Sun, CloudSun, Landmark } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'motion/react';

const THEME_ORDER = ['civic', 'gray', 'dark', 'light'] as const;
type ThemeName = (typeof THEME_ORDER)[number];

const THEME_META: Record<ThemeName, { icon: typeof Sun; label: string }> = {
  civic: { icon: Landmark, label: 'Civic' },
  gray: { icon: CloudSun, label: 'Gray' },
  dark: { icon: Moon, label: 'Dark' },
  light: { icon: Sun, label: 'Light' },
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="presentation-chrome fixed top-6 right-6 w-10 h-10 z-50" />;
  }

  const currentTheme = (theme as ThemeName) || 'dark';
  const currentIndex = THEME_ORDER.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % THEME_ORDER.length;
  const nextTheme = THEME_ORDER[nextIndex];
  const { icon: Icon } = THEME_META[currentTheme];

  return (
    <motion.button
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={() => setTheme(nextTheme)}
      className="presentation-chrome fixed top-6 right-6 z-50 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-background/80 border border-border backdrop-blur-md text-ink hover:bg-surface-hover transition-colors interactive shadow-sm"
      aria-label={`Switch to ${THEME_META[nextTheme].label} theme`}
      title={`Current: ${THEME_META[currentTheme].label} — Click for ${THEME_META[nextTheme].label}`}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={currentTheme}
          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.2 }}
          className="block"
        >
          <Icon className="w-5 h-5" />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
