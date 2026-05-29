import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import ProjectsSection from '@/components/ProjectsSection';
import TechStackSection from '@/components/TechStackSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  return (
    // overflow-x-hidden روی main باعث میشه sticky کار نکنه!
    // باید overflow فقط روی x باشه و z-index ها درست باشن
    <div className="relative bg-bg">
      <ParticleBackground />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <TechStackSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
