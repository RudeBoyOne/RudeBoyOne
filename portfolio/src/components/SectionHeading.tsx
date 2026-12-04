import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id?: string;
  muted?: boolean;
  className?: string;
  children: ReactNode;
};

export function SectionHeading({
  id,
  muted = false,
  className,
  children,
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        'w-full scroll-mt-0 text-center font-heading text-[42px] font-bold leading-none md:text-[74px] lg:scroll-mt-[40px] lg:text-left lg:text-[90px]',
        muted ? 'text-soft-gray/20' : 'text-foreground',
        className
      )}
    >
      {children}
    </h2>
  );
}
