import { ContentCard } from '@/components/ContentCard';

type ProjectCardProps = {
  title: string;
  subtitle: string;
  image?: string;
  link?: string;
};

export function ProjectCard({ title, subtitle, image, link }: ProjectCardProps) {
  return (
    <ContentCard
      title={title}
      description={subtitle}
      image={image}
      icon="folder"
      trailingIcon="box-arrow-up-right"
      href={link}
      className="flex-col md:flex-row md:items-center md:h-[217px] gap-2.5 md:gap-5 p-5 cursor-pointer"
      mediaClassName="w-full md:w-[181px] h-[241.5px] md:h-[136px] rounded-medium bg-black border border-card-border overflow-hidden"
      textClassName="items-center md:items-start gap-2.5"
      titleClassName="font-body text-center md:text-left"
      descriptionClassName="font-body text-[16px] font-semibold leading-none text-muted-foreground text-center md:text-left"
    />
  );
}