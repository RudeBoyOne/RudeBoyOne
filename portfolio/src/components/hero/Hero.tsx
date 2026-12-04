import { StatCard } from './StatCard';
import { HeroCard } from './HeroCard';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/utils';

export function Hero() {
  const reveal = useReveal<HTMLElement>({ trigger: 'mount', delay: 200 });

  return (
    <section
      ref={reveal.ref}
      style={reveal.style}
      className={cn(
        'flex w-full flex-col items-center gap-[70px] md:gap-[60px]',
        reveal.className
      )}
    >
      <div className="flex w-full flex-col items-center gap-[10px] lg:items-start">
        <h1
          id="home"
          className="w-full scroll-mt-0 text-center font-heading text-[52px] font-bold leading-none md:text-[86px] lg:scroll-mt-[40px] lg:text-left lg:text-[94px] xl:text-[110px]!"
        >
          <span className="text-foreground">Software </span>
          <span className="text-soft-gray/20">Enginner</span>
        </h1>
        <p className="w-full max-w-[345px] font-heading text-[16px] font-normal leading-[1.4] text-muted-foreground text-center md:max-w-[480px] lg:text-left lg:text-[18px]">
          com experiência em Java e Kotlin, APIs REST e integração de serviços com
          Spring Boot. garantindo a qualidade através de testes unitários e de
          integração. Vivência em CI/CD com GitHub Actions, versionamento com Git e
          GitHub e conhecimentos em banco de dados relacional.
        </p>
      </div>

      <div className="grid w-full grid-cols-[repeat(3,minmax(0,98px))] items-center justify-center gap-[26px] md:flex md:justify-center md:gap-10 lg:justify-start">
        <StatCard value="+3" label="Anos de experiência" />
        <StatCard value="+5" label="Projetos Concluídos" />
        <StatCard value="1" label="filosofia: Free & Open Source" />
      </div>

      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-[300fr_420fr] md:gap-[30px] lg:grid-cols-[260fr_316fr] xl:grid-cols-[300fr_366fr]!">
        <HeroCard variant="aws" label="AWS - Cloud Pratictioner" />
        <HeroCard variant="stack" label="LPI - Linux essentials" />
      </div>
    </section>
  );
}
