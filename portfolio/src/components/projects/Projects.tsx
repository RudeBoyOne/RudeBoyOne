import { ProjectCard } from './ProjectCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

const projects = [
  {
    title: 'Psicóloga Camila Melissa',
    subtitle: 'Site profissional — apresentação de perfil, artigos e contato',
    image: '/images/site_camila.webp',
    link: 'https://psiccamilamelissa.com.br',
  },
  {
    title: 'General email sender',
    subtitle: 'serviço de disparo de email',
    link: 'https://github.com/RudeBoyOne/generalEmailSending',
  },
];

export function Projects() {
  return (
    <Section className="pt-[80px] md:pt-[90px] lg:pt-[120px]">
      <SectionHeading id="projetos">Projetos</SectionHeading>

      <div className="flex w-full flex-col gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            subtitle={project.subtitle}
            image={project.image}
            link={project.link}
          />
        ))}
      </div>
    </Section>
  );
}
