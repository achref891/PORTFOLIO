import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Copy, 
  Check, 
  Terminal, 
  Activity,
  Layers,
  Award,
  Globe2,
  ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const jsonProfile = {
    name: PERSONAL_INFO.name,
    headline: PERSONAL_INFO.title,
    location: PERSONAL_INFO.location,
    status: PERSONAL_INFO.status,
    education: {
      institution: PERSONAL_INFO.education,
      degree: "Cybersecurity Engineering",
      focus: ["Offensive Security", "Web Pentesting", "SOC Detection"]
    },
    internship: {
      organization: PERSONAL_INFO.internship,
      project: "Layered Web Security Architecture",
      stack: ["BunkerWeb WAF", "ModSecurity", "OWASP CRS", "Ubuntu 24.04 Hardening"]
    },
    certifications: ["eJPTv2 (Junior Penetration Tester)", "eWPT (Web Application Penetration Tester)"],
    coreTools: ["Wazuh", "Burp Suite", "Nmap", "BunkerWeb", "Hydra", "Docker", "Python", "n8n"]
  };

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonProfile, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-1.5 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan">
            <User className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono-cyber text-cyber-cyan tracking-widest uppercase">01 // Dossier</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">About The Operative</h2>
          </div>
        </div>

        {/* Dashboard Cards Grid matching the Reference Design */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Profile Overview Card (lg:col-span-6) */}
          <div className="lg:col-span-6 cyber-panel rounded-xl p-6 border border-cyber-cyan/30 shadow-cyber-card space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-cyber-cyan/15 text-xs font-mono-cyber">
              <span className="text-cyber-cyan font-bold">OPERATIVE PROFILE</span>
              <span className="text-gray-400">ID: SEC-891</span>
            </div>

            {/* Profile Avatar & Header matching Reference UI */}
            <div className="flex items-center space-x-4">
              <div className="relative shrink-0">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr from-cyber-cyan via-cyber-purple to-cyber-magenta shadow-[0_0_15px_rgba(0,243,255,0.4)]">
                  <img
                    src="./achref-portrait.jpg"
                    alt="Achref Saidani"
                    className="w-full h-full object-cover object-top rounded-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src.indexOf('achref-avatar.jpg') === -1) {
                        target.src = './achref-avatar.jpg';
                      }
                    }}
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-cyber-green rounded-full border-2 border-[#040612] animate-pulse" />
              </div>

              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center space-x-1.5">
                  <span>Achref Saidani</span>
                  <ShieldCheck className="w-4 h-4 text-cyber-cyan" />
                </h3>
                <p className="text-xs font-mono-cyber text-cyber-cyan">
                  Cybersecurity Enthusiast &amp; Penetration Tester
                </p>
                <div className="flex flex-wrap gap-2 pt-0.5 text-[10px] font-mono-cyber text-gray-400">
                  <span className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-cyber-purple" />
                    <span>Tunis, Tunisia</span>
                  </span>
                  <span>•</span>
                  <span>TEK-UP Engineering</span>
                </div>
              </div>
            </div>

            <p className="text-gray-200 text-sm leading-relaxed">
              {PERSONAL_INFO.fullBio}
            </p>

            {/* Structured Facts Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono-cyber">
              
              <div className="p-3 rounded bg-[#070b1e] border border-cyber-cyan/15 flex items-start space-x-2.5">
                <GraduationCap className="w-4 h-4 text-cyber-cyan shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase">Education</span>
                  <span className="text-white font-bold">{PERSONAL_INFO.education}</span>
                  <span className="text-gray-400 block text-[10px]">Cybersecurity Engineering</span>
                </div>
              </div>

              <div className="p-3 rounded bg-[#070b1e] border border-cyber-magenta/15 flex items-start space-x-2.5">
                <Briefcase className="w-4 h-4 text-cyber-magenta shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase">Experience</span>
                  <span className="text-white font-bold">{PERSONAL_INFO.internship}</span>
                  <span className="text-cyber-magenta block text-[10px]">Layered Web Security &amp; WAF</span>
                </div>
              </div>

              <div className="p-3 rounded bg-[#070b1e] border border-cyber-purple/15 flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-cyber-purple shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase">Location</span>
                  <span className="text-white font-bold">{PERSONAL_INFO.location}</span>
                  <span className="text-gray-400 block text-[10px]">Open to Engineering Roles</span>
                </div>
              </div>

              <div className="p-3 rounded bg-[#070b1e] border border-cyber-green/15 flex items-start space-x-2.5">
                <Globe2 className="w-4 h-4 text-cyber-green shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-400 block text-[10px] uppercase">Languages</span>
                  <span className="text-white font-bold">Arabic, English, French</span>
                  <span className="text-gray-400 block text-[10px]">Trilingual Technical Comms</span>
                </div>
              </div>

            </div>

            {/* Quick Metrics Counter Row */}
            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-cyber-cyan/15 text-center font-mono-cyber">
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-lg font-bold text-cyber-cyan block">6</span>
                <span className="text-[9px] text-gray-400 uppercase">Repos</span>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-lg font-bold text-cyber-magenta block">2</span>
                <span className="text-[9px] text-gray-400 uppercase">Certs</span>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-lg font-bold text-cyber-purple block">500+</span>
                <span className="text-[9px] text-gray-400 uppercase">Simulations</span>
              </div>
              <div className="p-2 rounded bg-black/40 border border-white/5">
                <span className="text-lg font-bold text-cyber-green block">100%</span>
                <span className="text-[9px] text-gray-400 uppercase">Validated</span>
              </div>
            </div>

          </div>

          {/* Right Interactive JSON Terminal Inspector (lg:col-span-6) */}
          <div className="lg:col-span-6 cyber-panel rounded-xl p-5 border border-cyber-cyan/30 shadow-cyber-card flex flex-col justify-between">
            
            {/* Terminal Header */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-cyber-cyan/15 text-xs font-mono-cyber">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-cyber-cyan" />
                  <span className="text-cyber-cyan font-bold">$ cat operative-info.json</span>
                </div>
                <button
                  onClick={copyJson}
                  className="flex items-center space-x-1 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-colors text-[11px]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-cyber-green" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              {/* Syntax Highlighted JSON Code Display */}
              <div className="bg-[#03050f] rounded-lg p-4 font-mono-cyber text-[12px] text-gray-300 overflow-x-auto border border-white/5 max-h-[380px] leading-relaxed">
                <pre>
                  <code>
                    <span className="text-gray-500">&#123;</span>{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;name&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.name}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;headline&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.headline}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;location&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.location}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;education&quot;</span>: &#123;{'\n'}
                    {'    '}<span className="text-cyber-magenta">&quot;institution&quot;</span>: <span className="text-emerald-400">&quot;TEK-UP University&quot;</span>,{'\n'}
                    {'    '}<span className="text-cyber-magenta">&quot;degree&quot;</span>: <span className="text-emerald-400">&quot;Cybersecurity Engineering&quot;</span>{'\n'}
                    {'  '}&#125;,{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;internship&quot;</span>: &#123;{'\n'}
                    {'    '}<span className="text-cyber-magenta">&quot;org&quot;</span>: <span className="text-emerald-400">&quot;Centre National de l&apos;Informatique (CNI)&quot;</span>,{'\n'}
                    {'    '}<span className="text-cyber-magenta">&quot;work&quot;</span>: <span className="text-emerald-400">&quot;BunkerWeb WAF + ModSecurity CRS Hardening&quot;</span>{'\n'}
                    {'  '}&#125;,{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;certifications&quot;</span>: [{'\n'}
                    {'    '}<span className="text-yellow-400">&quot;eJPTv2 – Junior Penetration Tester&quot;</span>,{'\n'}
                    {'    '}<span className="text-yellow-400">&quot;eWPT – Web Application Penetration Tester&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}<span className="text-cyber-cyan">&quot;status&quot;</span>: <span className="text-cyber-green">&quot;ONLINE_READY&quot;</span>{'\n'}
                    <span className="text-gray-500">&#125;</span>
                  </code>
                </pre>
              </div>
            </div>

            <div className="pt-3 border-t border-cyber-cyan/10 flex items-center justify-between text-[11px] font-mono-cyber text-gray-500">
              <span>SHA-256 Verified Integrity</span>
              <span className="text-cyber-cyan">Encoding: UTF-8</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
