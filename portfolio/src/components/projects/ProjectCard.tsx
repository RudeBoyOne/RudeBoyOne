type ProjectCardProps = {
  title: string;
  subtitle: string;
  image?: string;
  link?: string;
  semester?: string;
  techs?: string[];
};

export function ProjectCard({
  title,
  subtitle,
  image,
  link,
  semester,
  techs,
}: ProjectCardProps) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-full items-center gap-3 rounded-2xl bg-transparent p-[20px_8px] transition-colors duration-[600ms] ease-spring-snappy hover:bg-white/[0.03] md:gap-5 md:p-[20px_16px] focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
    >
      {image ? (
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-[124px] shrink-0 rounded-lg object-cover md:w-[180px]"
        />
      ) : (
        <div className="flex aspect-[4/3] w-[124px] shrink-0 items-center justify-center rounded-lg bg-black md:w-[180px]">
          <i
            className="bi bi-folder text-[28px] text-white md:text-[40px]"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-1 pr-6 md:max-w-[480px] md:pr-0">
        {semester && (
          <span className="font-body text-[11px] font-bold uppercase tracking-[0.14em] text-orange">
            {semester}
          </span>
        )}
        <h3 className="font-heading text-[18px] font-semibold leading-[1.2] text-white md:text-[20px] lg:text-[26px]">
          {title}
        </h3>
        <p className="font-heading text-[16px] font-normal leading-[1.4] text-muted-foreground">
          {subtitle}
        </p>
        {techs && techs.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-1.5" aria-label="Tecnologias utilizadas">
            {techs.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-card-border px-2 py-0.5 font-body text-[11px] leading-[1.4] text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <svg
        viewBox="0 0 24 24"
        className="absolute right-4 top-[36px] hidden h-5 w-5 shrink-0 -rotate-45 fill-current text-orange transition-[right,top] duration-[600ms] ease-spring-snappy group-hover:right-1.5 group-hover:top-6 md:block"
        aria-hidden="true"
      >
        <path d="M15 5l-1.41 1.41L18.17 11H2v2h16.17l-4.59 4.59L15 19l7-7-7-7z" />
      </svg>
    </a>
  );
}
