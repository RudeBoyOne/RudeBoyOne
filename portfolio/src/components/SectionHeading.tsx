import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  variant?: 'title' | 'subtitle';
  className?: string;
  children: ReactNode;
};

export function SectionHeading({
  variant = 'title',
  className,
  children,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'font-heading text-center md:text-left',
        variant === 'title'
          ? 'text-section-title md:text-section-title-lg text-foreground'
          : 'text-subsection-title md:text-subsection-title-lg text-muted',
        className
      )}
    >
      {children}
    </h2>
  );
}