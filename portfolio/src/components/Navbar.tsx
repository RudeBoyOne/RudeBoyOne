import { Icon } from '@/components/Icon';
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
  { icon: 'pencil', href: '#formacao', label: 'Formação' },
];

export function Navbar() {
  return (
    <nav className="absolute left-1/2 top-[30px] z-50 flex h-12 w-[214px] -translate-x-1/2 items-center justify-center rounded-2xl bg-white/[0.03] px-5">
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
