import React, { useState, useEffect } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { TimelineSection } from './components/TimelineSection';
import { WriteupsSection } from './components/WriteupsSection';
import { ContactSection } from './components/ContactSection';
import { CyberTerminalModal } from './components/CyberTerminalModal';
import { PERSONAL_INFO } from './data/portfolioData';
import { Shield, Github, Linkedin, ArrowUp, Download, Terminal, Mail } from 'lucide-react';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Keyboard shortcut listener (` or ~ to toggle CLI)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        const activeTag = (document.activeElement?.tagName || '').toLowerCase();
        if (activeTag !== 'input' && activeTag !== 'textarea') {
          e.preventDefault();
          setIsTerminalOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('hero');
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#050816] text-gray-100 relative selection:bg-cyan-400 selection:text-black font-sans">
      
      {/* Background Cybernetic Canvas & Ambient Grid */}
      <CyberBackground />

      {/* Futuristic Command Header */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content Flow: Ordered logically for technical recruiters */}
      <main className="relative z-10">
        
        {/* 1. Hero Section */}
        <Hero 
          onExploreProjects={() => scrollTo('projects')} 
          onContactMe={() => scrollTo('contact')} 
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        {/* 2. About Me Dossier */}
        <AboutSection />

        {/* 3. Selected Projects (CNI Case Study & Top Public GitHub Repos) */}
        <ProjectsSection />

        {/* 4. Technical Skills & Arsenal */}
        <SkillsSection />

        {/* 5. Professional Certifications & Training */}
        <CertificationsSection />

        {/* 6. Experience & Education Timeline */}
        <TimelineSection />

        {/* 7. Security Research & CTF Writeups */}
        <WriteupsSection />

        {/* 8. Contact & Communications */}
        <ContactSection />

      </main>

      {/* Interactive CLI Terminal Modal */}
      <CyberTerminalModal 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
      />

      {/* Tasteful Floating CLI Trigger in bottom-right */}
      {!isTerminalOpen && (
        <button
          onClick={() => setIsTerminalOpen(true)}
          title="Open interactive terminal [` key]"
          aria-label="Open Interactive Terminal Shell"
          className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-[#070d24]/90 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-950 hover:border-cyan-400 hover:text-white shadow-lg shadow-black/60 backdrop-blur-md transition-all duration-150 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
          <span className="font-semibold">&gt;_ CLI</span>
        </button>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#040612]/95 backdrop-blur-md py-8 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2 text-white font-semibold">
              <Shield className="w-4 h-4 text-cyan-400" />
              <span>Achref Saidani</span>
            </div>
            <span>&bull; &copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-5">
            <button
              onClick={downloadCV}
              className="text-cyan-400 hover:underline flex items-center space-x-1 font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>

            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-cyan-400 transition-colors flex items-center space-x-1"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-cyan-400 transition-colors flex items-center space-x-1"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label="Scroll back to top of page"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
};
