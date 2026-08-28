import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { Experience } from '@/components/experience/Experience';
import { AcademicBackground } from '@/components/academic/AcademicBackground';
import { Articles } from '@/components/articles/Articles';
import { StickyProfile } from '@/components/StickyProfile';
import { Footer } from '@/components/Footer';

const profileData = {
  name: "Lucas Ferreira Nogueira",
  description: "Sempre buscando um problema para resolver, e geralmente este problema é resolvido formatando meu computador .",
  imageUrl: "/images/profile.jpeg",
  socialLinks: {
    linkedin: "https://linkedin.com/in/lucasfncode",
    github: "https://github.com/lucasfncode",
    email: "mailto:lucas@example.com",
    whatsapp: "https://wa.me/5511999999999"
  }
};

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-[1232px] pt-[204px] max-md:px-[10px] max-md:pt-[119px]">
        <div className="flex md:items-start md:gap-[100px] max-md:flex-col max-md:items-center max-md:gap-[70px]">
          <StickyProfile {...profileData} />
          <div className="flex flex-col gap-[100px] max-md:gap-[70px] w-full min-w-0 md:w-[788px]">
            <Hero />
            <Projects />
            <Experience />
            <AcademicBackground />
            <Articles />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
