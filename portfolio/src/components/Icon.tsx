import { cn } from '@/lib/utils';

type IconSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'logo';

type IconProps = {
  name: string;
  className?: string;
  size?: IconSize;
  ariaLabel?: string;
};

const sizeClasses: Record<IconSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  icon: 'text-2xl',
  logo: 'text-[49px]',
};

export function Icon({ name, className = '', size = 'md', ariaLabel }: IconProps) {
  return (
    <i
      className={cn(`bi bi-${name}`, sizeClasses[size], className)}
      aria-hidden={!ariaLabel}
      aria-label={ariaLabel}
    />
  );
}