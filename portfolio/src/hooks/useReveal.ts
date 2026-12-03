import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type RevealTrigger = 'mount' | 'view';

type UseRevealOptions = {
  trigger?: RevealTrigger;
  delay?: number;
  threshold?: number;
};

export function useReveal<T extends HTMLElement = HTMLElement>({
  trigger = 'view',
  delay = 0,
  threshold = 0.5,
}: UseRevealOptions = {}) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    if (trigger === 'mount') {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRevealed(true);
        observer.disconnect();
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [trigger, threshold]);

  return {
    ref,
    className: cn(
      'transition-[opacity,translate] duration-500 ease-reveal motion-reduce:transition-none',
      revealed ? 'translate-y-0 opacity-100' : '-translate-y-5 opacity-0'
    ),
    style: delay ? { transitionDelay: `${delay}ms` } : undefined,
  };
}
