import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { DataLabInteractive } from './components/DataLabInteractive';
import { ExperienceEducation } from './components/ExperienceEducation';
import { SportsAndLeadership } from './components/SportsAndLeadership';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PublishGuideModal } from './components/PublishGuideModal';

export default function App() {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3EFE5] text-[#20201E] flex flex-col font-sans selection:bg-[#702D3A] selection:text-[#F3EFE5]">
      <Navbar />

      <main className="flex-1">
        <Hero onOpenShareModal={() => setIsShareModalOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <DataLabInteractive />
        <ExperienceEducation />
        <SportsAndLeadership />
        <Contact />
      </main>

      <Footer onOpenShareModal={() => setIsShareModalOpen(true)} />

      <PublishGuideModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
