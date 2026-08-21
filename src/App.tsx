import { useState } from 'react';
import { SettingsProvider } from '@/lib/settings';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Projects from '@/components/Projects';
import BeforeAfter from '@/components/BeforeAfter';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ConsultationForm from '@/components/ConsultationForm';
import CallbackForm from '@/components/CallbackForm';
import About from '@/components/About';
import Reviews from '@/components/Reviews';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import MobileBar from '@/components/MobileBar';
import ProjectModal from '@/components/ProjectModal';
import type { Project } from '@/lib/supabase';

function App() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const openConsult = () => setConsultOpen(true);

  return (
    <SettingsProvider>
      <div className="min-h-screen bg-ivory-50">
        <Navbar onConsult={openConsult} />
        <main>
          <Hero onConsult={openConsult} />
          <TrustBar />
          <Projects onOpen={setActiveProject} />
          <BeforeAfter />
          <Services />
          <Process />
          <CallbackForm />
          <About />
          <Reviews />
          <Contact onConsult={openConsult} />
        </main>
        <Footer onConsult={openConsult} />

        <FloatingWhatsApp />
        <MobileBar onConsult={openConsult} />

        <ConsultationForm open={consultOpen} onClose={() => setConsultOpen(false)} />
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      </div>
    </SettingsProvider>
  );
}

export default App;
