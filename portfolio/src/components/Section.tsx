import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useReveal } from '@/hooks/useReveal';

type SectionProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  const reveal = useReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={reveal.ref}
      style={reveal.style}
      className={cn('flex w-full flex-col gap-5', reveal.className, className)}
    >
      {children}
    </section>
  );
}
