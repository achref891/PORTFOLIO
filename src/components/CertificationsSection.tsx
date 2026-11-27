import React from 'react';
import { Award, ShieldCheck, CheckCircle2, KeyRound } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">04 // Practical Assessments</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Professional Certifications &amp; Training</h2>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div 
              key={cert.id}
              className="rounded-2xl bg-[#080d24] border border-cyan-500/25 p-6 sm:p-8 flex flex-col justify-between hover:border-cyan-500/50 transition-all shadow-xl shadow-black/40"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded-xl border border-cyan-500/30 bg-[#040816] text-cyan-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-gray-400 block">{cert.issuer} &bull; {cert.year}</span>
                      <h3 className="text-lg font-bold text-white">
                        {cert.name}
                      </h3>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-[11px] font-mono text-cyan-300 font-semibold">
                    {cert.code}
                  </span>
                </div>

                {/* Practical Methodology Description */}
                <p className="text-gray-300 text-sm leading-relaxed mb-5">
                  {cert.why}
                </p>

                {/* Practical Competencies Tested */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block">
                    Core Practical Skills Tested:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill, i) => (
                      <span 
                        key={i} 
                        className="px-2.5 py-1 rounded bg-[#040816] border border-cyan-500/20 text-xs font-mono text-cyan-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Status Note */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
                <span className="text-cyan-400/90 flex items-center space-x-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{cert.status}</span>
                </span>
                <span className="text-gray-500">INE Security Curriculum</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
