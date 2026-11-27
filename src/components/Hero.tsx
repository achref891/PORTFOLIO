import React, { useState, useEffect } from 'react';
import { 
  Terminal as TerminalIcon, 
  ShieldCheck, 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  ChevronRight,
  Crosshair,
  Download,
  FileText
} from 'lucide-react';
import { PERSONAL_INFO, LIVE_TERMINAL_LOGS } from '../data/portfolioData';
import { cyberSound } from '../utils/cyberSound';

interface HeroProps {
  onExploreProjects: () => void;
  onContactMe: () => void;
  onOpenTerminal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onContactMe, onOpenTerminal }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [logIndex, setLogIndex] = useState(3);

  // Typewriter effect for roles
  useEffect(() => {
    const fullRole = PERSONAL_INFO.roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 30 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullRole.substring(0, displayedText.length + 1));
        if (displayedText.length === fullRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(fullRole.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  // Terminal logs streaming animation
  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % LIVE_TERMINAL_LOGS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const downloadCV = () => {
    cyberSound.playAccessGranted();
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <section id="hero" className="pt-24 pb-12 lg:pt-28 lg:pb-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Grid matching the Reference Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Console Panel (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6">
            
              {/* Terminal Command Prompt - Secret Shell Trigger */}
              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-[#090e24] border border-cyber-cyan/30 text-xs font-mono-cyber text-cyber-cyan shadow-[0_0_15px_rgba(0,243,255,0.15)] hover:border-cyber-cyan hover:shadow-neon-cyan transition-all cursor-pointer group"
                title="Click or press '`' (backtick) to access operative shell"
              >
                <TerminalIcon className="w-3.5 h-3.5 text-cyber-magenta group-hover:animate-spin" />
                <span className="group-hover:text-white transition-colors">~/operative/achref.sec</span>
                <span className="text-gray-500">|</span>
                <span className="text-cyber-green text-[10px] flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                  <span>ONLINE</span>
                </span>
              </button>

            {/* Greeting & Name */}
            <div>
              <p className="text-sm md:text-base font-mono-cyber text-gray-400 mb-1">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                <span className="text-white">Achref </span>
                <span className="text-cyber-cyan text-glow-cyan">Saidani</span>
              </h1>
            </div>

            {/* Main Headline & Animated Subtitle */}
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold text-gray-200">
                Cybersecurity Engineering Student &amp; Penetration Tester
              </h2>
              
              <div className="flex items-center space-x-2 font-mono-cyber text-sm md:text-base text-cyber-magenta min-h-[28px]">
                <ChevronRight className="w-4 h-4 text-cyber-cyan" />
                <span>{displayedText}</span>
                <span className="w-2 h-4 bg-cyber-magenta animate-pulse" />
              </div>
            </div>

            {/* Supporting Bio Pitch */}
            <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl font-sans">
              Breaking down vulnerabilities, understanding attack surfaces, and building more secure systems. 
              Engineering detection homelabs, hardened web stacks with WAF defenses, and SOC automation tested against real attack campaigns.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono-cyber">
              <button
                onClick={onExploreProjects}
                onMouseEnter={() => cyberSound.playChirp()}
                className="px-5 py-2.5 rounded bg-cyber-cyan text-black font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-cyan-300 hover:shadow-neon-cyan transition-all transform active:scale-95"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={downloadCV}
                onMouseEnter={() => cyberSound.playChirp()}
                className="px-5 py-2.5 rounded bg-cyber-card border border-cyber-magenta/50 text-cyber-magenta font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-cyber-magenta/15 hover:border-cyber-magenta hover:shadow-neon-magenta transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download CV (PDF)</span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => cyberSound.playChirp()}
                className="px-4 py-2.5 rounded bg-cyber-card border border-cyber-cyan/40 text-cyber-cyan font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:border-cyber-cyan hover:bg-cyber-cyan/10 hover:shadow-[0_0_15px_rgba(0,243,255,0.2)] transition-all"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <button
                onClick={onContactMe}
                onMouseEnter={() => cyberSound.playChirp()}
                className="px-4 py-2.5 rounded border border-gray-600 text-gray-300 font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:text-white hover:border-white transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Proof & External Coordinates */}
            <div className="flex items-center space-x-6 pt-3 text-xs font-mono-cyber text-gray-400">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 hover:text-cyber-cyan transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyber-cyan" />
                <span>linkedin.com/in/saidani-achref</span>
              </a>
              <span className="text-gray-600">•</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 hover:text-cyber-cyan transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-cyber-magenta" />
                <span>github.com/achref891</span>
              </a>
            </div>

            {/* Live Terminal Stream: Simulated Wazuh Detection Output */}
            <div className="cyber-panel rounded-lg p-3 font-mono-cyber text-xs border border-cyber-cyan/25 shadow-cyber-card">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyber-cyan/15 text-gray-400 text-[11px]">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="text-cyber-cyan font-bold tracking-wider">wazuh-alerts.log // live-telemetry</span>
                </div>
                <span className="text-cyber-green flex items-center space-x-1 text-[10px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-ping" />
                  <span>STREAMING</span>
                </span>
              </div>
              <div className="space-y-1.5 overflow-hidden min-h-[75px]">
                {LIVE_TERMINAL_LOGS.slice(Math.max(0, logIndex - 2), logIndex + 1).map((log, i) => (
                  <div key={i} className="flex items-start space-x-2 leading-relaxed text-[11px]">
                    <span className="text-gray-500 select-none">{log.time}</span>
                    <span className={`px-1 rounded text-[9px] font-bold ${
                      log.type === 'CRIT' ? 'bg-red-950 text-red-400 border border-red-700' :
                      log.type === 'ACT' ? 'bg-cyan-950 text-cyan-300 border border-cyan-700' :
                      log.type === 'WARN' ? 'bg-amber-950 text-amber-300 border border-amber-700' :
                      log.type === 'AI' ? 'bg-purple-950 text-purple-300 border border-purple-700' :
                      'bg-slate-900 text-gray-300 border border-slate-700'
                    }`}>
                      {log.type}
                    </span>
                    <span className="text-gray-300 truncate">{log.text}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Operative HUD Profile Panel (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            <div className="w-full max-w-md cyber-panel rounded-xl p-5 border border-cyber-cyan/30 shadow-[0_0_35px_rgba(0,243,255,0.15)] relative group">
              
              {/* Corner Sci-Fi Tech Accents */}
              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-cyber-cyan" />
              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-cyber-cyan" />
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-cyber-magenta" />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-cyber-magenta" />

              {/* HUD Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyber-cyan/20 text-xs font-mono-cyber">
                <div className="flex items-center space-x-1.5 text-cyber-cyan">
                  <ShieldCheck className="w-4 h-4 text-cyber-cyan" />
                  <span className="font-bold tracking-wider">OPERATIVE HUD // VERIFIED</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyber-magenta/15 border border-cyber-magenta/40 text-[10px] text-cyber-magenta font-bold">
                  eJPT &amp; eWPT
                </span>
              </div>

              {/* Portrait & Radar Overlay with User's Uploaded Portrait */}
              <div className="relative aspect-[4/5] sm:aspect-square w-full rounded-lg overflow-hidden bg-gradient-to-b from-[#090e24] to-[#040612] border border-cyber-cyan/30 flex items-center justify-center">
                
                {/* Cyber Crosshair Grid */}
                <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#040612] via-transparent to-transparent opacity-70" />

                {/* Achref Saidani's Verified Workspace Portrait */}
                <img 
                  src="./achref-portrait.jpg" 
                  alt="Achref Saidani - Cybersecurity Operative" 
                  className="w-full h-full object-cover object-top filter contrast-[1.03] brightness-100 transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.indexOf('achref-avatar.jpg') === -1) {
                      target.src = './achref-avatar.jpg';
                    }
                  }}
                />

                {/* Scanning Laser Line */}
                <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent shadow-[0_0_12px_#00f3ff] animate-scanline pointer-events-none" />

                {/* Target Lock Reticle */}
                <div className="absolute top-3 left-3 p-1 rounded bg-black/70 backdrop-blur-sm border border-cyber-cyan/40 text-[10px] font-mono-cyber text-cyber-cyan flex items-center space-x-1.5 shadow-sm">
                  <Crosshair className="w-3 h-3 text-cyber-cyan animate-spin" />
                  <span>TARGET: LOCKED // ACHREF</span>
                </div>

                {/* Status HUD pill on top-right */}
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/70 backdrop-blur-sm border border-cyber-green/40 text-[10px] font-mono-cyber text-cyber-green flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                  <span>LIVE</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded bg-[#05081b]/90 backdrop-blur-md border border-cyber-cyan/30 text-xs font-mono-cyber">
                  <div className="flex items-center justify-between text-white font-bold">
                    <span>Achref Saidani</span>
                    <span className="text-cyber-green text-[10px] flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-pulse" />
                      <span>TEK-UP // CNI</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-cyber-cyan/80 truncate">Offensive Security &amp; SOC Engineering</p>
                </div>
              </div>

              {/* System Specs / Telemetry Badges */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-cyber-cyan/15 text-[11px] font-mono-cyber">
                <div className="p-2 rounded bg-[#070b1e] border border-white/5">
                  <span className="text-gray-500 block text-[9px] uppercase">Node Location</span>
                  <span className="text-cyber-cyan font-bold">{PERSONAL_INFO.location}</span>
                </div>
                <div className="p-2 rounded bg-[#070b1e] border border-white/5">
                  <span className="text-gray-500 block text-[9px] uppercase">Contact Phone</span>
                  <span className="text-cyber-green font-bold">{PERSONAL_INFO.phone}</span>
                </div>
                <div className="p-2 rounded bg-[#070b1e] border border-white/5">
                  <span className="text-gray-500 block text-[9px] uppercase">Cipher Engine</span>
                  <span className="text-cyber-purple font-bold">AES-256 / Ed25519</span>
                </div>
                <div className="p-2 rounded bg-[#070b1e] border border-white/5">
                  <span className="text-gray-500 block text-[9px] uppercase">Curriculum Vitae</span>
                  <button
                    onClick={downloadCV}
                    className="text-cyber-magenta font-bold hover:underline flex items-center space-x-1"
                  >
                    <span>Download PDF</span>
                    <Download className="w-3 h-3" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
