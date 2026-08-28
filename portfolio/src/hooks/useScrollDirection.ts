'use client';

import { useState, useEffect } from 'react';

type ScrollDirection = 'up' | 'down' | null;

type UseScrollDirectionReturn = {
  direction: ScrollDirection;
  isAtTop: boolean;
};

export function useScrollDirection(threshold = 50): UseScrollDirectionReturn {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsAtTop(currentScrollY < threshold);

      if (Math.abs(currentScrollY - lastScrollY) < threshold) {
        return;
      }

      setDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, threshold]);

  return { direction, isAtTop };
}