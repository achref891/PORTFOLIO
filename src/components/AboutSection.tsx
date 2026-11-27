import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Copy, 
  Check, 
  Terminal, 
  Globe2,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { PERSONAL_INFO, CNI_CASE_STUDY } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const jsonProfile = {
    candidate: PERSONAL_INFO.name,
    role: "Cybersecurity Engineering Student",
    location: PERSONAL_INFO.location,
    targetPositions: [
      "Penetration Testing Intern / Junior",
      "Security Engineering Intern / Junior",
      "SOC / Detection Engineering Intern"
    ],
    education: {
      engineering: {
        institution: PERSONAL_INFO.education,
        degree: PERSONAL_INFO.degree,
        activities: ["Securinets TEK-UP Club", "CTF Competitions"]
      },
      undergraduate: {
        institution: "Faculty of Sciences of Bizerte",
        degree: PERSONAL_INFO.undergrad
      }
    },
    internshipExperience: {
      organization: CNI_CASE_STUDY.organization,
      scope: "Layered Web Application Security in a Controlled Environment",
      stack: ["BunkerWeb WAF", "ModSecurity", "OWASP CRS", "Ubuntu Linux Hardening", "Nginx", "DVWA"]
    },
    certificationGoals: ["eJPT (Junior Penetration Tester)", "eWPT (Web Application Penetration Tester)"],
    primaryTechnicalStack: [
      "Wazuh SIEM",
      "Burp Suite",
      "Nmap",
      "BunkerWeb",
      "Python",
      "Linux Server Hardening",
      "Docker",
      "n8n Automation"
    ]
  };

  const copyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonProfile, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <User className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">01 // Background &amp; Profile</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">About Me</h2>
          </div>
        </div>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Bio & Core Facts (6 cols) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#090e23]/80 border border-cyan-500/20 p-6 sm:p-8 space-y-6 shadow-xl shadow-black/40">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
              <span className="text-cyan-400 font-semibold uppercase">Candidate Background</span>
              <span className="text-gray-400">TEK-UP Engineering</span>
            </div>

            {/* Profile Intro */}
            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
              <p>
                {PERSONAL_INFO.fullBio}
              </p>
              <p>
                My educational background bridges low-level telecommunications fundamentals with practical cyber defense and offensive methodology. I focus on understanding attack vectors deeply—from application logic to packet flows—and applying that knowledge to construct reliable detections and hardened systems.
              </p>
            </div>

            {/* Structured Academic & Experience Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-mono">
              
              <div className="p-3.5 rounded-xl bg-[#060a1d] border border-cyan-500/20 space-y-1">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-[11px] uppercase font-semibold text-gray-400">Engineering Degree</span>
                </div>
                <div className="text-white font-bold">{PERSONAL_INFO.education}</div>
                <div className="text-gray-400 text-[11px]">Computer Science &bull; Cybersecurity</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#060a1d] border border-cyan-500/20 space-y-1">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-[11px] uppercase font-semibold text-gray-400">Internship Experience</span>
                </div>
                <div className="text-white font-bold">{CNI_CASE_STUDY.organization}</div>
                <div className="text-gray-400 text-[11px]">Controlled Web Defense Setup</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#060a1d] border border-cyan-500/20 space-y-1">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <MapPin className="w-4 h-4" />
                  <span className="text-[11px] uppercase font-semibold text-gray-400">Location &amp; Mobility</span>
                </div>
                <div className="text-white font-bold">{PERSONAL_INFO.location}</div>
                <div className="text-gray-400 text-[11px]">Open to on-site &amp; remote roles</div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#060a1d] border border-cyan-500/20 space-y-1">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <Globe2 className="w-4 h-4" />
                  <span className="text-[11px] uppercase font-semibold text-gray-400">Languages</span>
                </div>
                <div className="text-white font-bold">Arabic, English, French</div>
                <div className="text-gray-400 text-[11px]">Trilingual technical communication</div>
              </div>

            </div>

            {/* Honest Focus Competencies */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400 block">Core Technical Focus Areas:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>OWASP Top 10 Web Security</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Wazuh SIEM &amp; Telemetry</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Linux Server Hardening</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Python &amp; n8n Automation</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Structured JSON Dossier (6 cols) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#060a1d] border border-cyan-500/25 p-6 shadow-xl shadow-black/40 flex flex-col justify-between">
            
            <div>
              {/* Header with copy button */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs font-mono">
                <div className="flex items-center space-x-2 text-cyan-400 font-semibold">
                  <Terminal className="w-4 h-4" />
                  <span>candidate-profile.json</span>
                </div>
                <button
                  onClick={copyJson}
                  className="flex items-center space-x-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-gray-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors text-xs focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  aria-label="Copy JSON profile to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              {/* Syntax Highlighted JSON Preview */}
              <div className="bg-[#030612] rounded-xl p-4 font-mono text-[11px] sm:text-xs text-gray-300 overflow-x-auto border border-white/5 max-h-[460px] leading-relaxed">
                <pre>
                  <code>
                    <span className="text-gray-500">&#123;</span>{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;candidate&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.candidate}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;role&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.role}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;location&quot;</span>: <span className="text-emerald-400">&quot;{jsonProfile.location}&quot;</span>,{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;targetPositions&quot;</span>: [{'\n'}
                    {'    '}<span className="text-amber-300">&quot;Penetration Testing Intern / Junior&quot;</span>,{'\n'}
                    {'    '}<span className="text-amber-300">&quot;Security Engineering Intern / Junior&quot;</span>,{'\n'}
                    {'    '}<span className="text-amber-300">&quot;SOC / Detection Engineering Intern&quot;</span>{'\n'}
                    {'  '}],{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;education&quot;</span>: &#123;{'\n'}
                    {'    '}<span className="text-purple-400">&quot;engineering&quot;</span>: <span className="text-emerald-400">&quot;TEK-UP (Cybersecurity)&quot;</span>,{'\n'}
                    {'    '}<span className="text-purple-400">&quot;undergraduate&quot;</span>: <span className="text-emerald-400">&quot;Faculty of Sciences of Bizerte (Telecom)&quot;</span>{'\n'}
                    {'  '}&#125;,{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;internshipExperience&quot;</span>: &#123;{'\n'}
                    {'    '}<span className="text-purple-400">&quot;organization&quot;</span>: <span className="text-emerald-400">&quot;Centre National de l&apos;Informatique (CNI)&quot;</span>,{'\n'}
                    {'    '}<span className="text-purple-400">&quot;environment&quot;</span>: <span className="text-emerald-400">&quot;Controlled Lab Environment (DVWA)&quot;</span>,{'\n'}
                    {'    '}<span className="text-purple-400">&quot;stack&quot;</span>: [<span className="text-emerald-400">&quot;BunkerWeb WAF&quot;</span>, <span className="text-emerald-400">&quot;ModSecurity&quot;</span>, <span className="text-emerald-400">&quot;OWASP CRS&quot;</span>]{'\n'}
                    {'  '}&#125;,{'\n'}
                    {'  '}<span className="text-cyan-400">&quot;certificationsInPreparation&quot;</span>: [{'\n'}
                    {'    '}<span className="text-yellow-400">&quot;eJPT – Junior Penetration Tester&quot;</span>,{'\n'}
                    {'    '}<span className="text-yellow-400">&quot;eWPT – Web Application Penetration Tester&quot;</span>{'\n'}
                    {'  '}]{'\n'}
                    <span className="text-gray-500">&#125;</span>
                  </code>
                </pre>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-500">
              <span>Format: Structured JSON</span>
              <span className="text-cyan-400">Available for recruitment review</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
