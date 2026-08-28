import { ProjectCard } from './ProjectCard';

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
    <section id="projetos" className="flex flex-col gap-0 md:gap-5 w-full md:w-content-column">
      <h2 className="font-heading text-section-title md:text-section-title-lg text-white text-center md:text-left max-md:leading-[1.25]">
        Projetos
      </h2>

      <div className="flex flex-col gap-0 md:gap-5">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            subtitle={project.subtitle}
          />
        ))}
      </div>
    </section>
  );
}
