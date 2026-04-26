'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { motion } from 'motion/react';

const STORAGE_KEY = 'customCursorEnabled';

type CustomCursorContextValue = {
  customCursorEnabled: boolean;
  setCustomCursorEnabled: (enabled: boolean) => void;
  toggleCustomCursor: () => void;
};

const CustomCursorContext = createContext<CustomCursorContextValue | null>(null);

export function CustomCursorProvider({ children }: { children: ReactNode }) {
  const [customCursorEnabled, setCustomCursorEnabledState] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) setCustomCursorEnabledState(stored === 'true');
    } catch {
      /* ignore */
    }
  }, []);

  const setCustomCursorEnabled = useCallback((enabled: boolean) => {
    setCustomCursorEnabledState(enabled);
    try {
      localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      /* ignore */
    }
  }, []);

  const toggleCustomCursor = useCallback(() => {
    setCustomCursorEnabledState((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value: CustomCursorContextValue = {
    customCursorEnabled,
    setCustomCursorEnabled,
    toggleCustomCursor,
  };

  return (
    <CustomCursorContext.Provider value={value}>{children}</CustomCursorContext.Provider>
  );
}

export function useCustomCursor() {
  const ctx = useContext(CustomCursorContext);
  if (!ctx) {
    throw new Error('useCustomCursor must be used within CustomCursorProvider');
  }
  return ctx;
}

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], .cursor-pointer, [data-clickable], .interactive';

function isClickable(el: EventTarget | null): boolean {
  if (!el || !(el instanceof HTMLElement)) return false;
  return !!el.closest(CLICKABLE_SELECTOR);
}

export default function CustomCursor() {
  const { customCursorEnabled } = useCustomCursor();
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);

  useEffect(() => {
    // Only activate on devices that have a fine pointer (mouse/trackpad), not touch
    const mq = window.matchMedia('(pointer: fine)');
    setIsPointerDevice(mq.matches);

    const handlePointerChange = (e: MediaQueryListEvent) => setIsPointerDevice(e.matches);
    mq.addEventListener('change', handlePointerChange);
    return () => mq.removeEventListener('change', handlePointerChange);
  }, []);

  useEffect(() => {
    if (!isPointerDevice) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const nowClickable = isClickable(e.target);
      const wasClickable = isClickable(e.relatedTarget);
      if (nowClickable !== wasClickable) {
        setIsHovering(nowClickable);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isPointerDevice]);

  useEffect(() => {
    const active = customCursorEnabled && isPointerDevice;
    document.documentElement.classList.toggle('custom-cursor-active', active);
    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [customCursorEnabled, isPointerDevice]);

  if (!customCursorEnabled || !isPointerDevice) return null;

  return (
    <div className="presentation-chrome contents">
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-success rounded-full pointer-events-none z-[100]"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
          scale: isHovering ? 1.35 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className={`fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[100] border ${isHovering ? 'border-2 border-success' : 'border border-success/50'
          }`}
        animate={{
          x: mousePosition.x - 16,
          y: mousePosition.y - 16,
          scale: isHovering ? 1.2 : 1,
          opacity: 1,
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.8 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] whitespace-nowrap text-md text-success -translate-y-1/2 tracking-wider font-bold"
        animate={{
          x: mousePosition.x + 25,
          y: mousePosition.y + 10,
          opacity: isHovering ? 1 : 0,
          scale: isHovering ? 1 : 0.8,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        Click Here
      </motion.div>
    </div>
  );
}
