import { ContentCard } from '@/components/ContentCard';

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
    <ContentCard
      title={company}
      description={`${role}\n${period}`}
      image={logo}
      imageAlt={logoAlt || `${company} logo`}
      icon="building"
      hoverClassName="card-no-link-hover"
      className="flex-col md:flex-row-reverse justify-between items-center md:h-[243px] p-2.5"
      mediaClassName="w-full md:w-card-media h-[153px] md:h-full"
      imageClassName="object-contain max-w-logo max-h-logo"
      textClassName="w-full md:flex-1 justify-center items-start gap-2.5 p-2.5"
      descriptionClassName="text-card-subtitle text-muted"
    />
  );
}