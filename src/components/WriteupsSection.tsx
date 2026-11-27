import React from 'react';
import { 
  FileCode2, 
  ExternalLink, 
  Lock, 
  Terminal, 
  Key, 
  ArrowUpRight,
  ShieldAlert,
  BookOpen
} from 'lucide-react';
import { SECURITY_WRITEUPS } from '../data/portfolioData';

export const WriteupsSection: React.FC = () => {
  return (
    <section id="writeups" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-1.5 rounded bg-cyber-card border border-cyber-magenta/30 text-cyber-magenta">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono-cyber text-cyber-magenta tracking-widest uppercase">05 // Technical Analysis</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Security Research &amp; Writeups</h2>
            </div>
          </div>

          <a
            href="https://github.com/achref891/security-writeups"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-xs font-mono-cyber text-cyber-cyan hover:underline"
          >
            <span>View All Writeups on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Writeups Cards matching Reference "Blog / Articles" Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_WRITEUPS.map((item) => (
            <div
              key={item.id}
              className="cyber-panel rounded-xl p-5 border border-cyber-cyan/20 shadow-cyber-card flex flex-col justify-between group hover:border-cyber-magenta/50 transition-all duration-300"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs font-mono-cyber mb-3">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 text-[10px]">
                    {item.platform}
                  </span>
                  <span className="text-[10px] text-cyber-magenta font-semibold">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white group-hover:text-cyber-magenta transition-colors mb-2 line-clamp-2">
                  {item.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-gray-300 font-sans leading-relaxed mb-4 line-clamp-3">
                  {item.summary}
                </p>

                {/* Key Exploitation Technique */}
                <div className="p-2.5 rounded bg-[#060a1e] border border-cyber-cyan/15 text-[11px] font-mono-cyber mb-4">
                  <span className="text-gray-500 block text-[9px] uppercase">Core Exploit Technique:</span>
                  <span className="text-cyber-cyan font-semibold block truncate">{item.keyTechnique}</span>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs font-mono-cyber">
                <span className="text-gray-500 text-[10px]">DOCUMENTED REPO</span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-cyber-cyan group-hover:text-cyber-magenta transition-colors font-bold"
                >
                  <span>Read Breakdown</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
