import { ContentCard } from '@/components/ContentCard';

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
    <ContentCard
      title={course}
      description={`${institution}  ${period}`}
      image={logo}
      imageAlt={logoAlt || `${institution} logo`}
      icon="mortarboard"
      hoverClassName="card-no-link-hover"
      className="flex-col md:flex-row justify-between items-center md:h-[250px] p-2.5"
      mediaClassName="w-full md:w-card-media md:h-full"
      imageClassName="object-contain max-w-logo max-h-logo"
      textClassName="w-full md:w-[559px] md:shrink-0 justify-center items-start p-2.5"
      descriptionClassName="text-paragraph-1 font-normal text-muted"
    />
  );
}
