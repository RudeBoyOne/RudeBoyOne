import { AcademicCard } from './AcademicCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

const academics = [
  {
    course: 'Engenharia da Computação',
    institution: 'Universidade Virtual do Estado de São Paulo – UNIVESP',
    period: '2025-2030',
    logo: '/logos/univesp.png',
  },
  {
    course: 'Desenvolvimento de Software multiplataforma',
    institution: 'Faculdade de Tecnologia – FATEC',
    period: '2024-2026',
    logo: '/logos/fatec.png',
  },
  {
    course: 'Developer Full Stack - Certified Tech Developer',
    institution: 'Digital House',
    period: '2021-2023',
    logo: '/logos/digitalhouse.png',
  },
];

export function AcademicBackground() {
  return (
    <Section className="pt-[80px] md:pt-[90px] lg:pt-[120px]">
      <div className="flex min-h-[calc(100dvh-var(--footer-height))] w-full flex-col gap-5 lg:min-h-[calc(100dvh-40px-var(--footer-height))]">
        <SectionHeading id="formacao">Formação</SectionHeading>

        <div className="flex w-full flex-col gap-5">
          {academics.map((academic) => (
            <AcademicCard key={academic.course} {...academic} />
          ))}
        </div>
      </div>
    </Section>
  );
}
