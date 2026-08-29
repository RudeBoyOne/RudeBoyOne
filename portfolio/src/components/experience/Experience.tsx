import { ExperienceCard } from './ExperienceCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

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
    <Section id="experiencia" className="gap-2.5 md:gap-5">
      <SectionHeading>3 anos de</SectionHeading>
      <SectionHeading variant="subtitle">experiência</SectionHeading>

      <div className="flex flex-col gap-[29px] md:gap-5">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.company} {...experience} />
        ))}
      </div>
    </Section>
  );
}
