'use client';

import { useEffect } from 'react';

const STORAGE_KEY = 'notify-open-sent';

export default function NotifyOnOpen() {
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      process.env.NODE_ENV === 'development' ||
      sessionStorage.getItem(STORAGE_KEY)
    ) {
      return;
    }
    fetch('/api/notify-open', { method: 'GET' }).finally(() => {
      sessionStorage.setItem(STORAGE_KEY, '1');
    });
  }, []);
  return null;
}
