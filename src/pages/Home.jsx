import HeroSection from "../components/sections/HeroSection";
import AboutSection from "../components/sections/AboutSection";
import SkillsSection from "../components/sections/SkillsSection";
import ProjectsSection from "../components/sections/ProjectsSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import CertificateSection from "../components/sections/CertificateSection";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <CertificateSection />
      <ContactSection />
      <Footer />
    </>
  );
}

export default Home;