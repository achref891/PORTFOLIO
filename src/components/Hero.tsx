import React from 'react';
import { 
  ArrowRight, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  Shield, 
  Terminal, 
  MapPin, 
  GraduationCap,
  Layers,
  ChevronRight
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
  onContactMe: () => void;
  onOpenTerminal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onContactMe, onOpenTerminal }) => {
  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_INFO.cvFile;
    link.download = 'Achref_Saidani_CV.pdf';
    link.click();
  };

  return (
    <section id="hero" className="pt-28 pb-16 lg:pt-32 lg:pb-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Core Value Proposition & Primary Actions (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Pill & Location */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-mono text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Seeking Cybersecurity Internships &amp; Junior Roles</span>
              </span>

              <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                <MapPin className="w-3.5 h-3.5 text-cyan-400/80" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Achref <span className="text-cyan-400">Saidani</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-gray-200">
                Cybersecurity Engineering Student
              </p>
              <p className="text-sm sm:text-base font-mono text-cyan-400/90 flex items-center space-x-2">
                <span>Offensive Security</span>
                <span className="text-gray-600">•</span>
                <span>Web Pentesting</span>
                <span className="text-gray-600">•</span>
                <span>SOC Detection</span>
              </p>
            </div>

            {/* Concise Mission / Bio Pitch */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Engineering student at <strong className="text-white font-semibold">TEK-UP</strong> focused on assessing web application attack surfaces, Linux server hardening, and detection engineering. Experienced in designing layered WAF defenses in controlled environments and building Wazuh SIEM homelabs mapped to MITRE ATT&amp;CK.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreProjects}
                className="px-5 py-3 rounded-lg bg-cyan-400 text-black font-semibold text-sm flex items-center space-x-2 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all shadow-md shadow-cyan-950"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={downloadCV}
                className="px-5 py-3 rounded-lg bg-[#0c142c] border border-cyan-500/40 text-cyan-300 font-semibold text-sm flex items-center space-x-2 hover:bg-cyan-950/60 hover:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </button>

              <button
                onClick={onContactMe}
                className="px-4 py-3 rounded-lg border border-slate-700 text-gray-300 font-medium text-sm flex items-center space-x-2 hover:text-white hover:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </button>
            </div>

            {/* Verified External Links & Shortcut note */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>github.com/achref891</span>
              </a>

              <span className="text-slate-700 hidden sm:inline">•</span>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-400" />
                <span>linkedin.com/in/saidani-achref</span>
              </a>

              {onOpenTerminal && (
                <>
                  <span className="text-slate-700 hidden sm:inline">•</span>
                  <button
                    onClick={onOpenTerminal}
                    className="inline-flex items-center space-x-1 text-gray-400 hover:text-cyan-400 transition-colors"
                    title="Interactive shell shortcut available"
                  >
                    <Terminal className="w-3.5 h-3.5 text-cyan-400/80" />
                    <span>CLI Terminal: press <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[10px] text-cyan-300">`</kbd></span>
                  </button>
                </>
              )}
            </div>

          </div>

          {/* Right Column: Clean Professional Dossier Card (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md rounded-2xl bg-[#090e23]/90 border border-cyan-500/30 p-6 shadow-xl shadow-black/60 relative">
              
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
                  <Shield className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold tracking-wider uppercase">Candidate Dossier</span>
                </div>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                  TEK-UP &bull; 2028
                </span>
              </div>

              {/* Portrait & Quick Stats */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-5">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border-2 border-cyan-500/40 bg-slate-900 shadow-md">
                    <img 
                      src="./achref-portrait.jpg" 
                      alt="Achref Saidani" 
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        if (target.src.indexOf('achref-avatar.jpg') === -1) {
                          target.src = './achref-avatar.jpg';
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-white">Achref Saidani</h3>
                  <p className="text-xs text-cyan-400 font-mono">Cybersecurity Student &amp; Researcher</p>
                  <p className="text-xs text-gray-300 leading-snug">
                    B.S. in Telecommunications (FSB) &rarr; Computer Science Engineering in Cybersecurity (TEK-UP).
                  </p>
                </div>
              </div>

              {/* Structured Key Highlights */}
              <div className="space-y-2.5 text-xs text-gray-300 font-sans border-t border-white/10 pt-4">
                <div className="flex items-start space-x-2">
                  <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Internship (CNI):</strong> Evaluated layered web defense with BunkerWeb, ModSecurity, and OWASP CRS in a controlled environment.
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Detection Homelab:</strong> Deployed Wazuh SIEM telemetry across Linux &amp; Windows endpoints with Atomic Red Team.
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">Certifications:</strong> Preparing for INE Security eJPT (Junior Penetration Tester) and eWPT practical examinations.
                  </div>
                </div>
              </div>

              {/* Quick Contact & CV Footer */}
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-400 hover:underline">{PERSONAL_INFO.email}</a></span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
