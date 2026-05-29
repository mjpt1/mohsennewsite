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
    <main className="relative min-h-screen bg-bg overflow-x-hidden">
      {/* Global ambient particle layer */}
      <ParticleBackground />

      {/* Navigation */}
      <Navbar />

      {/* Hero — scroll-scrubbed video */}
      <HeroSection />

      {/* Services */}
      <ServicesSection />

      {/* Projects */}
      <ProjectsSection />

      {/* Tech Stack */}
      <TechStackSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
