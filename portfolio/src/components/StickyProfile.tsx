import { Icon } from '@/components/Icon';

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
    <div className="relative flex h-[505px] w-full flex-col items-center gap-6 overflow-hidden rounded-2xl bg-white px-5 py-[30px] md:h-[540px] lg:h-[640px] lg:w-[344px]">
      <img
        src={imageUrl}
        alt={`Foto de perfil de ${name}`}
        className="h-[210px] w-[200px] shrink-0 rounded-2xl object-cover md:h-[284px] md:w-[240px]"
      />

      <div className="flex w-full max-w-[310px] flex-col items-center gap-4 md:h-[172px] md:max-w-[710px] md:justify-between md:gap-0 lg:h-[272px] lg:max-w-[304px]">
        <h2 className="w-full text-center font-body text-[36px] font-semibold leading-[1.1] text-black">
          {name}
        </h2>

        <div className="flex w-full flex-col items-center gap-4 md:gap-5 lg:gap-2">
          <p className="w-[300px] max-w-full text-center font-body text-[16px] font-semibold leading-[1.3] text-black lg:w-full">
            {description}
          </p>

          <div className="flex items-center justify-center gap-4">
            {socialItems.map((item) => (
              <a
                key={item.key}
                href={socialLinks[item.key]}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                aria-label={item.label}
                className="flex h-9 w-9 items-center justify-center rounded-[6px] text-orange transition-colors duration-[600ms] ease-spring-snappy hover:bg-black/[0.08] focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
              >
                <Icon name={item.icon} className="text-[24px]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <img
        src="/assets/sticky/arch-top.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 -top-[37px] h-[100px] w-[194px] select-none md:left-[155.5px] md:-top-[34px] lg:left-0 lg:-top-[18px]"
      />
      <img
        src="/assets/sticky/arch-bottom-phone.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[-165px] top-[157px] h-[151px] w-[252px] select-none md:hidden"
      />
      <img
        src="/assets/sticky/arch-bottom.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-[135px] top-[348px] hidden h-[166px] w-[270px] select-none md:block lg:top-[372px]"
      />
    </div>
  );
}
