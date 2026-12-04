import { cn } from '@/lib/utils';

type HeroCardVariant = 'aws' | 'stack';

type HeroCardProps = {
  variant: HeroCardVariant;
  label: string;
};

const cardStyles: Record<
  HeroCardVariant,
  {
    card: string;
    label: string;
    border: string;
    icon: string;
    decor1: string;
    decor2: string;
    decor1Pos: string;
    decor2Pos: string;
  }
> = {
  aws: {
    card: 'min-h-[183px] w-full md:h-[240px] lg:h-[260px] xl:h-[240px]!',
    label: 'text-white',
    border: 'border-white text-white hover:bg-white hover:text-orange',
    icon: '/assets/hero/amazon.svg',
    decor1: '/assets/hero/decor-aws-1.svg',
    decor2: '/assets/hero/decor-aws-2.svg',
    decor1Pos:
      'left-[-58px] top-[-3.75px] w-[381.348px] md:left-[-19.3333%] md:top-0 md:w-[127.116%] md:translate-y-[-2.5754%] lg:left-[-22.3077%] lg:w-[146.6723%] xl:left-[-19.3333%]! xl:w-[127.116%]! xl:translate-y-[-2.5754%]!',
    decor2Pos:
      'left-[-54px] bottom-[6.164px] w-[367.348px] md:bottom-auto md:left-[-18%] md:top-0 md:w-[122.4493%] md:translate-y-[63.9973%] lg:left-[-20.7692%] lg:w-[141.2877%] lg:translate-y-[78.0238%] xl:left-[-18%]! xl:w-[122.4493%]! xl:translate-y-[63.9973%]!',
  },
  stack: {
    card: 'min-h-[183px] w-full md:h-[240px] lg:h-[260px] xl:h-[240px]!',
    label: 'text-black',
    border: 'border-black text-black hover:bg-black hover:text-green',
    icon: '/assets/hero/tux.svg',
    decor1: '/assets/hero/decor-stack-1.svg',
    decor2: '/assets/hero/decor-stack-2.svg',
    decor1Pos:
      'left-[-26.21px] top-[-58.89px] w-[412.214px] md:left-[10.4262%] md:top-0 md:w-[98.1462%] md:translate-y-[-23.8721%] lg:left-[-19.0545%] lg:w-[130.4475%] xl:left-[-2.7896%]! xl:w-[112.6268%]!',
    decor2Pos:
      'left-[-38.8px] bottom-[-161.14px] w-[455.775px] md:bottom-auto md:left-[-15.4286%] md:top-0 md:w-[108.5179%] md:translate-y-[31.8187%] lg:left-[-22.7215%] lg:w-[144.2326%] lg:translate-y-[26.8461%] xl:left-[-10.6011%]! xl:w-[124.529%]! xl:translate-y-[20.6303%]!',
  },
};

export function HeroCard({ variant, label }: HeroCardProps) {
  const styles = cardStyles[variant];

  return (
    <div
      className={cn(
        'relative flex shrink-0 flex-col items-start gap-6 overflow-hidden rounded-[10px] px-5 pt-10 pb-[22px]',
        variant === 'aws' ? 'bg-orange' : 'bg-green',
        styles.card
      )}
    >
      <img
        src={styles.icon}
        alt=""
        aria-hidden="true"
        className="relative h-[38px] w-[38px] select-none"
      />

      <img
        src={styles.decor1}
        alt=""
        aria-hidden="true"
        className={cn('pointer-events-none absolute h-auto max-w-none select-none', styles.decor1Pos)}
      />
      <img
        src={styles.decor2}
        alt=""
        aria-hidden="true"
        className={cn('pointer-events-none absolute h-auto max-w-none select-none', styles.decor2Pos)}
      />

      <div className="relative z-10 flex w-full flex-col items-end md:h-[116px] md:justify-between lg:h-[136px] xl:h-[116px]!">
        <span
          className={cn(
            'w-full text-left font-heading text-[24px] font-medium leading-[1.1]',
            styles.label
          )}
        >
          {label}
        </span>

        <span
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-[6px] border transition-colors duration-[600ms] ease-spring-snappy',
            styles.border
          )}
        >
          <svg
            viewBox="0 0 20 20"
            className="h-5 w-5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5 10h10M10 5l5 5-5 5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
