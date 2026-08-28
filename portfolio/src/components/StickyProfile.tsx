import { Icon } from '@/components/Icon';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

type SocialLinks = {
  linkedin: string;
  github: string;
  email: string;
  whatsapp: string;
};

type StickyProfileProps = {
  name: string;
  description: string;
  imageUrl: string;
  socialLinks: SocialLinks;
};

const socialItems: { key: keyof SocialLinks; icon: string; label: string; external?: boolean }[] = [
  { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn', external: true },
  { key: 'github', icon: 'github', label: 'GitHub', external: true },
  { key: 'email', icon: 'envelope-fill', label: 'Email' },
  { key: 'whatsapp', icon: 'whatsapp', label: 'WhatsApp', external: true },
];

export function StickyProfile({
  name,
  description,
  imageUrl,
  socialLinks,
}: StickyProfileProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl border border-black flex flex-col',
        'w-[344px] max-w-full max-h-[640px]',
        'justify-between items-center px-[30px] py-[36px] gap-[6.5px]',
        'md:sticky md:top-0'
      )}
    >
      <img
        src={imageUrl}
        alt={`Foto de perfil de ${name}`}
        className="w-[284px] h-[284px] rounded-2xl object-cover"
      />

      <div className="flex flex-col items-center gap-[6.5px] w-full">
        <h2 className="text-[36px] font-semibold text-black leading-[1.2] text-center">
          {name}
        </h2>
        <p className="text-[18px] font-semibold text-black leading-[1.2] text-center">
          {description}
        </p>
      </div>

      <div className="flex items-center justify-around w-full">
        {socialItems.map((item) => (
          <Tooltip key={item.key}>
            <TooltipTrigger
              className="text-black hover:scale-110 transition-transform duration-200"
              aria-label={item.label}
              onClick={() => {
                const href = socialLinks[item.key];
                if (item.external) {
                  window.open(href, '_blank');
                } else {
                  window.location.href = href;
                }
              }}
            >
              <Icon name={item.icon} className="text-2xl" />
            </TooltipTrigger>
            <TooltipContent>{item.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
