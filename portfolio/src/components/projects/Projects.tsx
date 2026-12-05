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
    subtitle: 'Serviço de disparo de email',
    link: 'https://github.com/RudeBoyOne/generalEmailSending',
    techs: ['PHP'],
  },
  {
    title: 'Buguela',
    subtitle: 'Site institucional para marca de roupas autoral, com foco em responsabilidade social.',
    image: '/images/projects/buguela.webp',
    link: 'https://rudeboyone.github.io/projeto-integrador/',
    semester: '1º semestre',
    techs: ['HTML', 'CSS', 'JavaScript', 'Bulma'],
  },
  {
    title: 'Visgo de Jaca',
    subtitle: 'Site vitrine para as estampas de uma marca autoral.',
    image: '/images/projects/visgo-de-jaca.webp',
    link: 'https://github.com/DSM2SEM2024/100esperanca',
    semester: '2º semestre',
    techs: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'Sistema de Gerenciamento de Estúdio de Pilates',
    subtitle: 'Gestão de aulas, planos e usuários de um estúdio de pilates.',
    image: '/images/projects/estudio-pilates.webp',
    link: 'https://github.com/lucasfnCode/App-for-Studio-the-pilates-PI---FATEC',
    semester: '3º semestre',
    techs: ['Java', 'Spring Boot', 'MongoDB', 'Docker', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Frontend Leads',
    subtitle: 'Plataforma web para corretores centralizarem seus leads imobiliários.',
    image: '/images/projects/frontend-leads.webp',
    link: 'https://github.com/100esperanca/frontend-leads',
    semester: '4º semestre',
    techs: [
      'React',
      'TypeScript',
      'Ant Design',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'AWS',
    ],
  },
  {
    title: 'Mobile Leads',
    subtitle: 'Versão mobile do gerenciador de leads, para vários usuários.',
    image: '/images/projects/mobile-leads.webp',
    link: 'https://github.com/100esperanca/mobile-leads',
    semester: '5º semestre',
    techs: [
      'React Native',
      'Gluestack UI',
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Python',
      'AWS',
    ],
  },
  {
    title: 'Leads Multiplataforma',
    subtitle:
      'Continuidade do gerenciador de leads imobiliários, agora com front-end e back-end em Kotlin.',
    image: '/images/projects/leads-multiplataforma.webp',
    link: 'https://github.com/RudeBoyOne/frontend-leads',
    semester: '6º semestre',
    techs: [
      'Kotlin',
      'Kotlin Multiplatform',
      'Compose Multiplatform',
      'Spring Boot',
      'PostgreSQL',
      'Koin',
    ],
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
            semester={project.semester}
            techs={project.techs}
          />
        ))}
      </div>
    </Section>
  );
}
