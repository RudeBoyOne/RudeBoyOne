import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { Experience } from '@/components/experience/Experience';
import { AcademicBackground } from '@/components/academic/AcademicBackground';
import { StickyProfile } from '@/components/StickyProfile';
import { Footer } from '@/components/Footer';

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
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-page-frame pt-[204px] max-md:px-[10px] max-md:pt-[119px]">
        <div className="flex md:items-start md:gap-section-gap max-md:flex-col max-md:items-center max-md:gap-section-gap-mobile">
          <StickyProfile {...profileData} />
          <div className="flex flex-col gap-section-gap max-md:gap-section-gap-mobile w-full min-w-0 md:w-content-column">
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
