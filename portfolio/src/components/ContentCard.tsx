import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Icon } from '@/components/Icon';

type ContentCardProps = {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
  trailingIcon?: string;
  href?: string;
  className?: string;
  mediaClassName?: string;
  imageClassName?: string;
  mediaIconClassName?: string;
  textClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  trailingIconClassName?: string;
  hoverClassName?: string;
};

export function ContentCard({
  title,
  description,
  image,
  imageAlt,
  icon,
  trailingIcon,
  href,
  className,
  mediaClassName,
  imageClassName,
  mediaIconClassName,
  textClassName,
  titleClassName,
  descriptionClassName,
  trailingIconClassName,
  hoverClassName = 'card-link-hover',
}: ContentCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(image && !imageFailed);
  const showMedia = showImage || Boolean(icon);

  const card = (
    <Card
      className={cn(
        'group w-full flex card-shell ring-0',
        'transition-all duration-200 ease-in-out',
        hoverClassName,
        className
      )}
    >
      {showMedia && (
        <div className={cn('shrink-0 flex items-center justify-center', mediaClassName)}>
          {showImage ? (
            <img
              src={image}
              alt={imageAlt || title}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
              className={cn('w-full h-full object-cover', imageClassName)}
            />
          ) : (
            <Icon name={icon!} className={cn('text-[40px] text-muted', mediaIconClassName)} />
          )}
        </div>
      )}

      <div className={cn('flex flex-col', textClassName)}>
        <h3 className={cn('font-heading text-card-title text-card-foreground', titleClassName)}>
          {title}
        </h3>
        <p className={cn('font-heading whitespace-pre-line', descriptionClassName)}>{description}</p>
      </div>

      {trailingIcon && (
        <Icon
          name={trailingIcon}
          className={cn('trailing-icon', trailingIconClassName)}
        />
      )}
    </Card>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full rounded-default focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
      >
        {card}
      </a>
    );
  }

  return card;
}