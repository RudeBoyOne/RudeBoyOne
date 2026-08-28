import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/Icon';

type ArticleCardProps = {
  title: string;
  description: string;
  date: string;
  readTime: string;
  href?: string;
};

export function ArticleCard({
  title,
  description,
  date,
  readTime,
  href,
}: ArticleCardProps) {
  const card = (
    <Card
      className={cn(
        'group w-full flex flex-col gap-0 py-0 bg-black border border-card-border rounded-card ring-0 overflow-hidden',
        'transition-all duration-200 ease-in-out hover:border-card-border-hover hover:scale-[1.02]',
        'justify-between h-[250px] md:px-5'
      )}
    >
      <div className="flex h-[188px]">
        <div className="flex flex-col justify-center items-center md:items-start w-full md:w-[552px] md:shrink-0 p-2.5 overflow-hidden">
          <h3 className="font-heading text-card-title text-white">{title}</h3>
          <p className="font-heading text-paragraph-1 font-normal text-soft-gray">
            {description}
          </p>
        </div>

        <div className="hidden md:flex flex-1 items-center justify-end px-2.5">
          <Icon
            name="box-arrow-up-right"
            className="text-[24px] text-white transition-colors group-hover:text-orange"
          />
        </div>
      </div>

      <div className="flex items-center justify-between px-2.5 h-[62px]">
        <span className="font-body text-paragraph-2 font-bold text-white">{date}</span>
        <span className="font-body text-paragraph-2 font-bold text-white">{readTime}</span>
      </div>
    </Card>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block w-full">
        {card}
      </a>
    );
  }

  return card;
}