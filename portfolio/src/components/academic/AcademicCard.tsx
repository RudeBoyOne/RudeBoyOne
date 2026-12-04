type AcademicCardProps = {
  course: string;
  institution: string;
  period: string;
  logo: string;
  logoAlt?: string;
};

export function AcademicCard({
  course,
  institution,
  period,
  logo,
  logoAlt,
}: AcademicCardProps) {
  return (
    <div className="flex w-full items-center gap-3 rounded-2xl bg-transparent p-[20px_8px] transition-colors duration-[600ms] ease-spring-snappy hover:bg-white/[0.03] md:gap-5 md:p-[20px_16px]">
      <div className="flex h-[93px] w-[90px] shrink-0 items-center justify-center rounded-lg md:h-[134.73px] md:w-[130px]">
        <img
          src={logo}
          alt={logoAlt || `${institution} logo`}
          loading="lazy"
          decoding="async"
          className="h-auto w-[82px] object-contain md:w-[120px]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="font-heading text-[18px] font-semibold leading-[1.2] text-white md:text-[20px] lg:text-[26px]">
          {course}
        </h3>
        <p className="font-heading text-[16px] font-normal leading-[1.4] text-muted-foreground">
          {institution}  {period}
        </p>
      </div>
    </div>
  );
}
