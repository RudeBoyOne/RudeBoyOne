import { ArticleCard } from './ArticleCard';

const articles = [
  {
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '3 min',
  },
  {
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '6 min',
  },
  {
    title: 'Desenvolvimento de Software multiplataforma',
    description: 'Faculdade de Tecnologia – FATEC  2024-2026',
    date: '13 ago 2026',
    readTime: '5 min',
  },
];

export function Articles() {
  return (
    <section id="artigos" className="flex flex-col gap-5 w-full md:w-content-column">
      <h2 className="font-heading text-section-title md:text-section-title-lg text-white text-center md:text-left">
        Artigos
      </h2>

      <div className="flex flex-col gap-[30px] md:gap-5">
        {articles.map((article) => (
          <ArticleCard key={article.readTime} {...article} />
        ))}
      </div>
    </section>
  );
}