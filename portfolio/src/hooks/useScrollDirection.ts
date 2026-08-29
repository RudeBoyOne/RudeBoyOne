import { useEffect, useRef, useState } from 'react';

type ScrollDirection = 'up' | 'down' | null;

type UseScrollDirectionReturn = {
  direction: ScrollDirection;
  isAtTop: boolean;
};

export function useScrollDirection(threshold = 50): UseScrollDirectionReturn {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const lastScrollY = useRef(0);
  const rafId = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;

        setIsAtTop(currentScrollY < threshold);

        if (Math.abs(currentScrollY - lastScrollY.current) >= threshold) {
          setDirection(currentScrollY > lastScrollY.current ? 'down' : 'up');
          lastScrollY.current = currentScrollY;
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold]);

  return { direction, isAtTop };
}