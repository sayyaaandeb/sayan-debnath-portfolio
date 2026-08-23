import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechSkills from './components/TechSkills';
import CareerRoadmap from './components/CareerRoadmap';
import FutureVision from './components/FutureVision';
import FinTechSimulation from './components/FinTechSimulation';
import Projects from './components/Projects';
import Education from './components/Education';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleOpenContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-white selection:bg-pink-500/30 selection:text-white font-sans relative overflow-x-hidden">
      {/* Global Atmospheric Ambient Glow Elements */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-pink-500/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-100px] right-[50px] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="fixed top-[35%] right-[-100px] w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="fixed top-[65%] left-[-100px] w-[450px] h-[450px] bg-purple-500/10 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Top Navbar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Main Content Sections */}
      <main id="main-content-flow" className="relative z-10">
        <Hero
          onOpenContact={handleOpenContact}
          onOpenResume={() => setIsResumeOpen(true)}
        />
        
        <About onOpenContact={handleOpenContact} />
        
        <TechSkills />
        
        <CareerRoadmap />
        
        <Projects />

        <Education />

        <FutureVision onOpenContact={handleOpenContact} />

        <FinTechSimulation />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Printable/Viewable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

