import { ExperienceCard } from './ExperienceCard';

const experiences = [
  {
    company: 'Itaú',
    role: 'Estágio Desenvolvedor Backend',
    period: 'Março/2026 – atualmente',
    logo: '/logos/itau.png',
  },
  {
    company: 'BrickUp',
    role: 'Estágio Desenvolvedor Fullstack',
    period: 'Julho/2025 – Fevereiro/2026',
    logo: '/logos/brickup.png',
  },
  {
    company: 'Centro Paula Souza - Fatec Itaquera',
    role: 'Estágio Desenvolvedor Web',
    period: 'Julho/2024 - Dezembro/2024',
    logo: '/logos/fatec.png',
  },
];

export function Experience() {
  return (
    <section
      id="experiencia"
      className="w-full md:w-content-column flex flex-col gap-2.5 md:gap-5"
    >
      <h2 className="font-heading text-section-title md:text-section-title-lg text-white text-center md:text-left">
        3 anos de
      </h2>
      <h2 className="font-heading text-subsection-title md:text-subsection-title-lg text-soft-gray text-center md:text-left">
        experiência
      </h2>

      <div className="flex flex-col gap-0 md:gap-5">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.company} {...experience} />
        ))}
      </div>
    </section>
  );
}
