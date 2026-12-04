import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { Experience } from '@/components/experience/Experience';
import { AcademicBackground } from '@/components/academic/AcademicBackground';
import { StickyProfile } from '@/components/StickyProfile';
import { Footer } from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { cn } from '@/lib/utils';

const profileData = {
  name: "Lucas Ferreira Nogueira",
  description: "Sempre buscando um problema para resolver, e geralmente este problema é resolvido formatando meu computador .",
  imageUrl: "/images/profile.jpeg",
  socialLinks: {
    linkedin: "https://www.linkedin.com/in/lucas-ferreira-nogueira",
    github: "https://github.com/RudeBoyOne",
    email: "mailto:dev@lucasfncode.com.br",
    whatsapp: "https://wa.me/5511959538062"
  }
};

function App() {
  const profileReveal = useReveal<HTMLDivElement>({ trigger: 'mount' });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="w-full px-5 pt-[100px] md:px-[30px] md:pt-[120px] lg:mx-auto lg:max-w-[1080px] lg:px-10 lg:pt-[160px] xl:max-w-page-frame! xl:px-0!">
        <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-start lg:gap-[50px] xl:gap-[100px]!">
          <div
            ref={profileReveal.ref}
            style={profileReveal.style}
            className={cn(
              'w-full lg:sticky lg:top-[40px] lg:w-[344px] lg:shrink-0',
              profileReveal.className
            )}
          >
            <StickyProfile {...profileData} />
          </div>
          <div className="flex w-full min-w-0 flex-col lg:flex-1">
            <Hero />
            <Experience />
            <Projects />
            <AcademicBackground />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
