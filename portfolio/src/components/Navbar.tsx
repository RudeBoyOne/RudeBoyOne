import { useEffect, useState } from 'react';
import { Icon } from '@/components/Icon';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

type NavItem = {
  icon: string;
  href: string;
  label: string;
};

const navItems: NavItem[] = [
  { icon: 'house', href: '#home', label: 'Home' },
  { icon: 'folder', href: '#projetos', label: 'Projetos' },
  { icon: 'briefcase', href: '#experiencia', label: 'Experiência' },
  { icon: 'pencil', href: '#formacao', label: 'Formação' },
];

export function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastY;

        if (y <= 80) setHidden(false);
        else if (delta > 4) setHidden(true);
        else if (delta < -4) setHidden(false);

        lastY = y;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <nav
      className={cn(
        'fixed left-1/2 top-[30px] z-50 flex h-12 w-[214px] -translate-x-1/2 items-center justify-center rounded-2xl bg-white/[0.03] px-5 transition-[translate,opacity] duration-300 ease-standard',
        hidden && 'pointer-events-none -translate-y-full opacity-0'
      )}
    >
      <ul className="flex items-center gap-[18px]">
        {navItems.map((item) => (
          <li key={item.href} className="shrink-0">
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={item.href}
                    className="flex h-[30px] w-[30px] items-center justify-center rounded-[15px] text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    aria-label={item.label}
                  />
                }
              >
                <Icon name={item.icon} className="text-[20px]" />
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={10}>
                {item.label}
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
