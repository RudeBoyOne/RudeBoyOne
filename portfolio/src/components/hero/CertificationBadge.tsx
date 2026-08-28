import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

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
    <Card
      className={cn(
        'flex flex-row md:flex-col items-center md:items-start justify-center md:justify-start',
        'gap-[15px] md:gap-[10px] w-full md:w-[300px] h-[152px] md:h-[174px]',
        'p-5 rounded-media ring-0 border border-black overflow-hidden',
        bgClassName
      )}
    >
      {logo && (
        <div className="w-[49px] h-[49px] flex items-center justify-center shrink-0">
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
    </Card>
  );
}