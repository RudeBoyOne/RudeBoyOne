import { cn } from '@/lib/utils';
import { Icon } from '@/components/Icon';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';

type NavItem = {
  icon: string;
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { icon: 'house', href: '#home', label: 'Home' },
  { icon: 'folder', href: '#projetos', label: 'Projetos' },
  { icon: 'briefcase', href: '#experiencia', label: 'Experiência' },
  { icon: 'pencil-square', href: '#formacao', label: 'Formação' },
];

export function Navbar() {
  const { direction, isAtTop } = useScrollDirection();

  const handleClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        'fixed z-50 transition-all duration-300',
        'top-[30px] left-1/2 -translate-x-1/2',
        'flex items-center justify-center',
        'p-2',
        'rounded-default',
        'bg-background/80 backdrop-blur-sm',
        // Scroll behavior
        direction === 'down' && !isAtTop && '-translate-y-full opacity-0',
        direction === 'up' && !isAtTop && 'translate-y-0 opacity-100',
        isAtTop && 'translate-y-0 opacity-100'
      )}
    >
      <ul className="flex items-center justify-around gap-0">
        {navItems.map((item) => (
          <li key={item.href}>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item.href);
                    }}
                    className={cn(
                      'flex items-center justify-center p-3 rounded-default',
                      'text-muted hover:text-foreground',
                      'hover:bg-foreground/10',
                      'transition-colors duration-200',
                      'focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none'
                    )}
                    aria-label={item.label}
                  />
                }
              >
                <Icon name={item.icon} size="icon" />
              </TooltipTrigger>
              <TooltipContent side="bottom">{item.label}</TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
