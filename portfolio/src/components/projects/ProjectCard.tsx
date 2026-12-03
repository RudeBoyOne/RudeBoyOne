type ProjectCardProps = {
  title: string;
  subtitle: string;
  image?: string;
  link?: string;
};

export function ProjectCard({ title, subtitle, image, link }: ProjectCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-full items-center gap-3 rounded-2xl bg-white/[0.03] p-[20px_8px] md:gap-5 md:p-[20px_16px] focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
    >
      {image ? (
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="h-[93px] w-[90px] shrink-0 rounded-lg object-cover md:h-[134.73px] md:w-[130px]"
        />
      ) : (
        <div className="flex h-[93px] w-[90px] shrink-0 items-center justify-center rounded-lg bg-black md:h-[134.73px] md:w-[130px]">
          <i
            className="bi bi-folder text-[28px] text-white md:text-[40px]"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1 md:max-w-[420px]">
        <h3 className="font-heading text-[18px] font-semibold leading-[1.2] text-white md:text-[20px] lg:text-[26px]">
          {title}
        </h3>
        <p className="font-heading text-[16px] font-normal leading-[1.4] text-muted-foreground">
          {subtitle}
        </p>
      </div>

      <svg
        viewBox="0 0 20 20"
        className="absolute right-4 top-[36px] hidden h-5 w-5 shrink-0 transition-[right,top] duration-[600ms] ease-spring-snappy group-hover:right-1.5 group-hover:top-6 md:block"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6.464 13.536 13.536 6.464M6.464 6.464h7.072v7.072"
          stroke="#f46c38"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}
