import { ProjectCard } from './ProjectCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
const portfolioCamila = '/images/site_camila.webp';

const projects = [
  {
    title: 'Psicóloga Camila Melissa',
    subtitle: 'Site profissional — apresentação de perfil, artigos e contato',
    image: portfolioCamila,
    link: 'https://psiccamilamelissa.com.br'
  },
  {
    title: 'General email sender',
    subtitle: 'serviço de disparo de email',
    link: 'https://github.com/RudeBoyOne/generalEmailSending'
  }
];

export function Projects() {
  return (
    <Section id="projetos" className="gap-0 md:gap-5">
      <SectionHeading className="max-md:leading-[1.25]">Projetos</SectionHeading>

      <div className="flex flex-col gap-[29px] md:gap-5">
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
