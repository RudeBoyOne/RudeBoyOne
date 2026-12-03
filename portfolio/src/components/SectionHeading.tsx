import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  muted?: boolean;
  className?: string;
  children: ReactNode;
};

export function SectionHeading({
  muted = false,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'w-full text-center font-heading text-[42px] font-bold leading-none md:text-[74px] lg:text-left lg:text-[90px]',
        muted ? 'text-soft-gray/20' : 'text-foreground',
        className
      )}
    >
      {children}
    </h2>
  );
}
