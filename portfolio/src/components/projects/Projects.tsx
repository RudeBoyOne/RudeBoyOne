import { ProjectCard } from './ProjectCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

const projects = [
  {
    title: 'Portfólio',
    subtitle: 'Psicologa camila melissa',
  },
  {
    title: 'Projeto 2',
    subtitle: 'Descrição do projeto 2',
  },
  {
    title: 'Projeto 3',
    subtitle: 'Descrição do projeto 3',
  },
];

export function Projects() {
  return (
    <Section id="projetos" className="gap-0 md:gap-5">
      <SectionHeading className="max-md:leading-[1.25]">Projetos</SectionHeading>

      <div className="flex flex-col gap-0 md:gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            subtitle={project.subtitle}
          />
        ))}
      </div>
    </Section>
  );
}
