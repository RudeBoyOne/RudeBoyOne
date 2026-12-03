import { ExperienceCard } from './ExperienceCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

const experiences = [
  {
    company: 'Itaú',
    role: 'Estágio Desenvolvedor Backend',
    period: 'Março/2025 – atualmente',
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
    <Section
      id="experiencia"
      className="pt-[80px] md:pt-[90px] lg:pt-[120px]"
    >
      <div className="flex w-full flex-col">
        <SectionHeading>3 ANOS DE</SectionHeading>
        <SectionHeading muted>EXPERIÊNCIA</SectionHeading>
      </div>

      <div className="flex w-full flex-col">
        {experiences.map((experience) => (
          <ExperienceCard key={experience.company} {...experience} />
        ))}
      </div>
    </Section>
  );
}
