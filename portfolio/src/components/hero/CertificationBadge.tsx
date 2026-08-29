import { cn } from '@/lib/utils';

export type CertificationBadgeProps = {
  name: string;
  certification: string;
  bgClassName?: string;
  textClassName?: string;
  certificationClassName?: string;
  logo?: React.ReactNode;
};

export function CertificationBadge({
  certification,
  bgClassName = 'bg-orange',
  textClassName = 'text-white',
  certificationClassName = 'text-[22px]',
  logo,
}: CertificationBadgeProps) {
  return (
    <div
      className={cn(
        'flex flex-row md:flex-col items-center md:items-start justify-center md:justify-start',
        'gap-[15px] md:gap-2.5 w-full md:w-[300px] h-[152px] md:h-[174px]',
        'p-5 rounded-medium border border-black overflow-hidden',
        bgClassName
      )}
    >
      {logo && (
        <div className="w-[49px] h-[49px] max-md:w-[64px] max-md:h-[64px] flex items-center justify-center shrink-0">
          {logo}
        </div>
      )}
      <span
        className={cn(
          'font-body font-semibold leading-none text-center md:text-left',
          textClassName,
          certificationClassName
        )}
      >
        {certification}
      </span>
    </div>
  );
}