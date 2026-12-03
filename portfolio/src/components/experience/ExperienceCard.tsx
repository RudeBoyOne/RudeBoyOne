type ExperienceCardProps = {
  company: string;
  role: string;
  period: string;
  logo?: string;
  logoAlt?: string;
};

export function ExperienceCard({
  company,
  role,
  period,
  logo,
  logoAlt,
}: ExperienceCardProps) {
  return (
    <div className="flex w-full flex-col gap-5 rounded-2xl px-2 py-4 transition-colors duration-[600ms] ease-spring-snappy hover:bg-white/[0.03] md:px-4 md:py-6">
      <div className="flex w-full items-start gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-[14px]">
          <h3 className="font-heading text-[18px] font-semibold leading-[1.2] text-white md:text-[20px] lg:text-[26px]">
            {company}
          </h3>
          <p className="font-heading text-[16px] font-normal leading-[1.4] text-muted-foreground">
            {role}
          </p>
        </div>

        {logo && (
          <img
            src={logo}
            alt={logoAlt || `${company} logo`}
            loading="lazy"
            decoding="async"
            className="h-10 w-auto shrink-0 object-contain md:h-14"
          />
        )}
      </div>

      <p className="font-heading text-[16px] font-normal leading-[1.1] text-muted-foreground">
        {period}
      </p>
    </div>
  );
}
