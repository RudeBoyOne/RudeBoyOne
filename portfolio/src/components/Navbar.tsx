'use client';

import { cn } from '@/lib/utils';
import { Icon } from '@/components/Icon';
import { useScrollDirection } from '@/hooks/useScrollDirection';

type NavItem = {
  icon: string;
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { icon: 'house', href: '#home', label: 'Home' },
  { icon: 'folder', href: '#projetos', label: 'Projetos' },
  { icon: 'briefcase', href: '#experiencia', label: 'Experiência' },
  { icon: 'pencil-square', href: '#artigos', label: 'Artigos' },
];

export function Navbar() {
  const { direction, isAtTop } = useScrollDirection();

  const handleClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        'fixed z-50 transition-all duration-300',
        'top-[30px] left-1/2 -translate-x-1/2',
        'flex items-center justify-center',
        'p-2',
        'rounded-full',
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
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleClick(item.href);
              }}
              className={cn(
                'flex items-center justify-center p-3 rounded-full',
                'text-muted hover:text-foreground',
                'hover:bg-foreground/10',
                'transition-colors duration-200'
              )}
              aria-label={item.label}
            >
              <Icon name={item.icon} className="text-2xl" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}