import { ArticleCard } from './ArticleCard';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';

const articles = [
  {
    id: 'artigo-1',
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '3 min',
  },
  {
    id: 'artigo-2',
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '6 min',
  },
  {
    id: 'artigo-3',
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '5 min',
  },
];

export function Articles() {
  return (
    <Section id="artigos">
      <SectionHeading>Artigos</SectionHeading>

      <div className="flex flex-col gap-[30px] md:gap-5">
        {articles.map((article) => (
          <ArticleCard key={article.id} {...article} />
        ))}
      </div>
    </Section>
  );
}