import { Icon } from '@/components/Icon';
import { StatCard } from './StatCard';
import { CertificationBadge } from './CertificationBadge';

export function Hero() {
  return (
    <section id="home" className="flex flex-col gap-2.5 w-full md:w-content-column">
      <div>
        <h1 className="font-heading text-section-title md:text-section-title-lg text-center md:text-left">
          <span className="text-foreground">Software </span>
          <span className="text-dark-gray md:text-soft-gray">Engineer</span>
        </h1>
        <p className="font-heading text-paragraph-1 font-normal text-muted md:text-muted-foreground text-center md:text-left mt-[14px] md:mt-[30px]">
          com experiência em Java e Kotlin, APIs REST e integração de serviços com
          Spring Boot. garantindo a qualidade através de testes unitários e de
          integração. Vivência em CI/CD com GitHub Actions, versionamento com Git e
          GitHub e conhecimentos em banco de dados relacional.
        </p>
      </div>

      <div className="flex items-center md:items-start gap-0 md:gap-2.5">
        <StatCard value="+3" label="Anos de experiência" />
        <StatCard value="+5" label="Projetos Concluídos" />
        <StatCard value="1" label="filosofia: Free & Open Source" />
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-5 md:gap-[25px]">
        <CertificationBadge
          name="AWS"
          certification="AWS - Cloud Practitioner"
          bgClassName="bg-orange"
          textClassName="text-black"
          certificationClassName="text-[22px] max-md:text-[26px]"
          logo={<Icon name="amazon" size="logo" className="text-black max-md:text-[60px]" />}
        />
        <CertificationBadge
          name="Linux"
          certification="LPI - Linux essentials"
          bgClassName="bg-green"
          textClassName="text-black"
          certificationClassName="text-[24px] max-md:text-[28px]"
          logo={<Icon name="tux" size="logo" className="text-black max-md:text-[60px]" />}
        />
      </div>
    </section>
  );
}