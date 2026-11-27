import React from 'react';
import { Award, ShieldCheck, CheckCircle2, ExternalLink, KeyRound, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-1.5 rounded bg-cyber-card border border-cyber-magenta/30 text-cyber-magenta">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono-cyber text-cyber-magenta tracking-widest uppercase">02 // Verified Credentials</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Professional Certifications</h2>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div 
              key={cert.id}
              className="cyber-panel rounded-xl p-6 border border-cyber-cyan/30 shadow-cyber-card relative overflow-hidden group hover:border-cyber-cyan/60 transition-all duration-300"
            >
              {/* Subtle Holographic Glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl pointer-events-none opacity-20 ${
                cert.badgeColor === 'cyan' ? 'bg-cyber-cyan' : 'bg-cyber-magenta'
              }`} />

              {/* Card Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg border bg-[#060a1d] ${
                    cert.badgeColor === 'cyan' 
                      ? 'border-cyber-cyan/40 text-cyber-cyan shadow-[0_0_10px_rgba(0,243,255,0.3)]' 
                      : 'border-cyber-magenta/40 text-cyber-magenta shadow-[0_0_10px_rgba(255,0,127,0.3)]'
                  }`}>
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono-cyber text-gray-400 block">{cert.issuer} • {cert.year}</span>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyber-cyan transition-colors">
                      {cert.name}
                    </h3>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-[10px] font-mono-cyber text-emerald-400 font-bold flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>VERIFIED</span>
                </span>
              </div>

              {/* Why & Practical Rigor */}
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                {cert.why}
              </p>

              {/* Skills Tested Chips */}
              <div className="space-y-2 pt-2 border-t border-cyber-cyan/15">
                <span className="text-[10px] font-mono-cyber text-gray-400 uppercase tracking-wider block">
                  Tested Practical Competencies:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-2 py-0.5 rounded bg-[#070c22] border border-cyber-cyan/20 text-[11px] font-mono-cyber text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verification Metadata Footnote */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono-cyber text-gray-400">
                <span className="text-[11px] text-cyber-cyan flex items-center space-x-1">
                  <KeyRound className="w-3.5 h-3.5 text-cyber-cyan" />
                  <span>{cert.verificationNote}</span>
                </span>
                <span className="text-[10px] text-gray-500">INE SECURITY</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
