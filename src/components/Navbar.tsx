import React, { useState, useEffect } from 'react';
import { Shield, Github, Linkedin, Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenTerminal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'timeline', label: 'Experience' },
    { id: 'writeups', label: 'Writeups' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
        isScrolled 
          ? 'bg-[#050816]/95 backdrop-blur-md border-b border-cyan-500/20 shadow-lg shadow-black/40' 
          : 'bg-transparent border-b border-white/5 py-1'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Identity */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => scrollTo('hero')} 
              className="flex items-center space-x-2.5 text-left group focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-md p-1"
              aria-label="Achref Saidani Portfolio Home"
            >
              <div className="p-1.5 rounded-lg border border-cyan-500/30 bg-[#091024] group-hover:border-cyan-400 transition-colors">
                <Shield className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <span className="font-bold text-sm tracking-wide text-white group-hover:text-cyan-400 transition-colors">
                  Achref Saidani
                </span>
                <span className="hidden sm:block text-[10px] font-mono text-cyan-400/80 -mt-0.5">
                  achref.sec // TEK-UP
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-1.5" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 relative focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                  activeSection === link.id
                    ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 font-semibold'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Header Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Download CV Button */}
            <button
              onClick={downloadCV}
              className="px-3.5 py-1.5 rounded-md bg-cyan-500/10 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 transition-all text-xs font-semibold flex items-center space-x-1.5 focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm"
              title="Download Achref Saidani CV (PDF)"
              aria-label="Download Curriculum Vitae in PDF format"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </button>

            {/* Social Icons */}
            <div className="hidden sm:flex items-center space-x-1 text-gray-400 pl-1 border-l border-white/10">
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub Profile (opens in new window)"
                className="p-1.5 rounded-md hover:text-cyan-400 hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <Github className="w-4 h-4" />
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile (opens in new window)"
                className="p-1.5 rounded-md hover:text-cyan-400 hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors"
              aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070c1d]/98 backdrop-blur-xl border-b border-cyan-500/20 px-4 py-4 space-y-1 shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`block w-full text-left px-3 py-2 rounded-md text-sm transition-all ${
                activeSection === link.id
                  ? 'text-cyan-400 bg-cyan-950/50 border-l-2 border-cyan-400 font-semibold'
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </button>
          ))}
          
          <div className="pt-3 mt-2 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
            <button
              onClick={downloadCV}
              className="text-cyan-400 font-medium flex items-center space-x-1.5 py-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download CV (PDF)</span>
            </button>

            <div className="flex space-x-3">
              <a 
                href={PERSONAL_INFO.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-cyan-400 p-1"
                aria-label="GitHub Profile"
              >
                GitHub
              </a>
              <a 
                href={PERSONAL_INFO.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-cyan-400 p-1"
                aria-label="LinkedIn Profile"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
