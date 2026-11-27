import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Terminal, 
  Github, 
  Linkedin, 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  Download,
  Terminal as TerminalIcon
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { cyberSound } from '../utils/cyberSound';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection, onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioOn, setIsAudioOn] = useState(false);

  useEffect(() => {
    setIsAudioOn(cyberSound.isEnabled());
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const next = !isAudioOn;
    setIsAudioOn(next);
    cyberSound.setEnabled(next);
  };

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'writeups', label: 'Writeups' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    cyberSound.playChirp();
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    cyberSound.playAccessGranted();
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-mono-cyber ${
        isScrolled 
          ? 'bg-[#040612]/90 backdrop-blur-md border-b border-cyber-cyan/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' 
          : 'bg-transparent border-b border-white/5 py-2'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo / Handle */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => scrollTo('hero')} 
              className="flex items-center space-x-2 text-cyber-cyan font-bold text-sm tracking-wider hover:text-glow-cyan transition-all group"
            >
              <div className="relative p-1 rounded border border-cyber-cyan/40 bg-cyber-card group-hover:border-cyber-cyan transition-colors">
                <Shield className="w-4 h-4 text-cyber-cyan" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyber-green rounded-full animate-ping" />
              </div>
              <span className="text-white group-hover:text-cyber-cyan transition-colors">&lt;ACHREF.SEC /&gt;</span>
            </button>
            
            {/* System Status Pill */}
            <div className="hidden lg:flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-cyber-card/80 border border-cyber-cyan/30 text-[11px] text-cyber-cyan">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
              <span>DEFENSE: ACTIVE</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-2.5 py-1 text-xs rounded transition-all duration-200 relative ${
                  activeSection === link.id
                    ? 'text-cyber-cyan bg-cyber-cyan/10 border border-cyber-cyan/30 shadow-[0_0_10px_rgba(0,243,255,0.2)]'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyber-cyan shadow-[0_0_6px_#00f3ff]" />
                )}
              </button>
            ))}
          </nav>

          {/* Header Controls & Socials */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Interactive CLI Trigger */}
            <button
              onClick={onOpenTerminal}
              className="px-2.5 py-1 rounded bg-[#090e25] border border-cyber-magenta/50 text-cyber-magenta hover:bg-cyber-magenta/20 transition-all text-xs font-bold flex items-center space-x-1"
              title="Launch Interactive Terminal (Press ` key)"
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">&gt;_ CLI</span>
            </button>

            {/* Download CV */}
            <button
              onClick={downloadCV}
              className="px-2.5 py-1 rounded bg-[#07132a] border border-cyber-cyan/40 text-cyber-cyan hover:bg-cyber-cyan/20 transition-all text-xs font-bold flex items-center space-x-1"
              title="Download Achref Saidani CV (PDF)"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">CV.PDF</span>
            </button>

            {/* Cyber SFX Audio Toggle */}
            <button
              onClick={toggleSound}
              className={`p-1.5 rounded border transition-colors ${
                isAudioOn 
                  ? 'border-cyber-green/50 bg-emerald-950/60 text-cyber-green shadow-[0_0_10px_rgba(0,255,102,0.3)]' 
                  : 'border-white/10 bg-cyber-card text-gray-500 hover:text-gray-300'
              }`}
              title={isAudioOn ? 'Cyber SFX: ON' : 'Cyber SFX: OFF (Click to Enable)'}
              aria-label="Sound Toggle"
            >
              {isAudioOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Social Icons */}
            <div className="hidden sm:flex items-center space-x-1 text-gray-400">
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-1.5 rounded hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-1.5 rounded hover:text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded border border-cyber-cyan/30 text-cyber-cyan hover:bg-cyber-cyan/10 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070b1e]/95 backdrop-blur-xl border-b border-cyber-cyan/30 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`block w-full text-left px-3 py-2 rounded text-sm transition-all ${
                activeSection === link.id
                  ? 'text-cyber-cyan bg-cyber-cyan/15 border-l-2 border-cyber-cyan font-bold'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              &gt; {link.label}
            </button>
          ))}
          <div className="pt-3 border-t border-cyber-cyan/20 flex items-center justify-between text-xs text-gray-400">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="text-cyber-magenta font-bold flex items-center space-x-1"
            >
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>Launch Terminal CLI</span>
            </button>

            <button
              onClick={downloadCV}
              className="text-cyber-cyan font-bold flex items-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
