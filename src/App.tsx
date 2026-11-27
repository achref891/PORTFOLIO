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
import { Shield, Github, Linkedin, ArrowUp, Terminal, Flag, Download } from 'lucide-react';
import { cyberSound } from './utils/cyberSound';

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

      {/* Interactive Floating Quick HUD Launcher Bar */}
      <aside aria-label="Interactive Terminal Launcher" className="fixed bottom-5 right-5 z-40 flex items-center space-x-2 font-mono-cyber text-xs">
        <button
          onClick={() => {
            cyberSound.playChirp();
            setIsTerminalOpen(true);
          }}
          className="px-3.5 py-2 rounded-full bg-[#080d27]/90 backdrop-blur-md border border-cyber-cyan/50 text-cyber-cyan shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:bg-cyber-cyan/20 hover:border-cyber-cyan flex items-center space-x-2 transition-all transform active:scale-95 group"
          title="Open Cyber Command Terminal (Hotkey: `)"
        >
          <div className="relative">
            <Terminal className="w-4 h-4 text-cyber-magenta animate-pulse" />
            <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-cyber-green rounded-full" />
          </div>
          <span className="font-bold group-hover:text-white">&gt;_ CLI TERMINAL</span>
          <span className="text-[10px] px-1 py-0.2 rounded bg-black/60 text-gray-400 border border-white/10 hidden sm:inline">`</span>
        </button>
      </aside>

      {/* Interactive CLI Terminal Modal */}
      <CyberTerminalModal 
        isOpen={isTerminalOpen} 
        onClose={() => setIsTerminalOpen(false)} 
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyber-cyan/15 bg-[#02040c]/90 backdrop-blur-md py-8 font-mono-cyber text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
          
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-cyber-cyan" />
            <span className="text-white font-bold">&lt;ACHREF.SEC /&gt;</span>
            <span>• © 2026 Achref Saidani. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-4 sm:space-x-6">
            <button
              onClick={() => setIsTerminalOpen(true)}
              className="text-cyber-magenta hover:underline flex items-center space-x-1"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CTF Flag Terminal</span>
            </button>

            <button
              onClick={downloadCV}
              className="text-cyber-cyan hover:underline flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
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
