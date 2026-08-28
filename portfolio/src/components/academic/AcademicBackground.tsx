import { AcademicCard } from './AcademicCard';

const academics = [
  {
    course: 'Developer Full Stack - Certified Tech Developer',
    institution: 'Digital House',
    period: '2021-2023',
    logo: '/logos/digitalhouse.png',
  },
  {
    course: 'Desenvolvimento de Software multiplataforma',
    institution: 'Faculdade de Tecnologia – FATEC',
    period: '2024-2026',
    logo: '/logos/fatec.png',
  },
  {
    course: 'Engenharia da Computação',
    institution: 'Universidade Virtual do Estado de São Paulo – UNIVESP',
    period: '2025-2030',
    logo: '/logos/univesp.png',
  },
];

export function AcademicBackground() {
  return (
    <section
      id="formacao"
      className="flex flex-col gap-5 w-full md:w-content-column"
    >
      <h2 className="font-heading text-section-title md:text-section-title-lg text-white text-center md:text-left">
        Formação
      </h2>

      <div className="flex flex-col gap-[29px] md:gap-5">
        {academics.map((academic) => (
          <AcademicCard key={academic.course} {...academic} />
        ))}
      </div>
    </section>
  );
}
