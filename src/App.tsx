import React, { useState, useEffect } from 'react';
import { CyberBackground } from './components/CyberBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WriteupsSection } from './components/WriteupsSection';
import { TimelineSection } from './components/TimelineSection';
import { ContactSection } from './components/ContactSection';
import { CyberTerminalModal } from './components/CyberTerminalModal';
import { PERSONAL_INFO } from './data/portfolioData';
import { Shield, Github, Linkedin, ArrowUp, Download } from 'lucide-react';
import { cyberSound } from './utils/cyberSound';

export const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  // Keyboard shortcut listener (` or ~ to toggle CLI)
  useEffect(() => {
    // Cyber console greeting for curious developers & security auditors
    console.log(
      "%c[!] ACHREF.SEC // OPERATIVE TERMINAL DETECTED\n%cPress the ` (backtick) key or click the hero prompt to engage the secret CTF challenge.",
      'color: #00f3ff; font-weight: bold; font-size: 14px;',
      'color: #ff007f; font-size: 12px;'
    );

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
    cyberSound.playChirp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('hero');
  };

  const downloadCV = () => {
    cyberSound.playAccessGranted();
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#040612] text-gray-100 relative selection:bg-cyber-cyan selection:text-black font-sans">
      
      {/* Background Cybernetic Canvas & Grid */}
      <CyberBackground />

      {/* Futuristic Command Header */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Command Center Dashboard */}
      <main className="relative z-10">
        
        {/* Hero Section */}
        <Hero 
          onExploreProjects={() => scrollTo('projects')} 
          onContactMe={() => scrollTo('contact')} 
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        {/* About Dossier */}
        <AboutSection />

        {/* Certifications (eJPT & eWPT) */}
        <CertificationsSection />

        {/* Technical Arsenal & Matrix */}
        <SkillsSection />

        {/* Featured Projects Grid */}
        <ProjectsSection />

        {/* Security Research & Writeups */}
        <WriteupsSection />

        {/* Experience & Education Timeline */}
        <TimelineSection />

        {/* Contact Console */}
        <ContactSection />

      </main>

      {/* Interactive CLI Terminal Modal */}
      <CyberTerminalModal 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
      />

      {/* Floating CLI Widget — bottom-right */}
      {!isTerminalOpen && (
        <button
          onClick={() => { cyberSound.playChirp(); setIsTerminalOpen(true); }}
          title="Open Operative Shell [` key]"
          className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-[#0d001a]/90 border border-cyber-magenta/60 text-cyber-magenta hover:bg-cyber-magenta/20 hover:border-cyber-magenta hover:shadow-neon-magenta backdrop-blur-md transition-all duration-200 group font-mono text-sm font-bold"
          style={{ boxShadow: '0 0 18px rgba(255,0,127,0.25)' }}
        >
          <span className="text-lg leading-none group-hover:animate-pulse">&gt;_</span>
          <span className="tracking-widest">CLI</span>
          {/* Pulsing ring */}
          <span className="absolute -top-1 -right-1 w-3 h-3">
            <span className="absolute inline-flex h-full w-full rounded-full bg-cyber-magenta opacity-50 animate-ping" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-cyber-magenta/80" />
          </span>
        </button>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyber-cyan/15 bg-[#02040c]/90 backdrop-blur-md py-8 font-mono-cyber text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="flex items-center space-x-2 text-white font-bold hover:text-cyber-cyan transition-colors cursor-pointer"
              title="Click to engage Operative Console"
            >
              <Shield className="w-4 h-4 text-cyber-cyan" />
              <span>&lt;ACHREF.SEC /&gt;</span>
            </button>
            <span>• © 2026 Achref Saidani. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-4 sm:space-x-6">
            <button
              onClick={downloadCV}
              className="text-cyber-cyan hover:underline flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV (PDF)</span>
            </button>

            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-cyber-cyan transition-colors flex items-center space-x-1"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-cyber-cyan transition-colors flex items-center space-x-1"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/15 transition-all"
              aria-label="Scroll to top"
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
