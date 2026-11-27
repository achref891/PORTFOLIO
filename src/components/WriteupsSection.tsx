import React from 'react';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { SECURITY_WRITEUPS } from '../data/portfolioData';

export const WriteupsSection: React.FC = () => {
  return (
    <section id="writeups" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">06 // Technical Notes</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Security Research &amp; Writeups</h2>
            </div>
          </div>

          <a
            href="https://github.com/achref891/security-writeups"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-xs font-mono text-cyan-400 hover:underline"
            title="Open security-writeups repository on GitHub"
          >
            <span>View All Writeups on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Writeups Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_WRITEUPS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#080d24] border border-cyan-500/20 p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-200 shadow-lg shadow-black/40 group"
            >
              <div>
                {/* Meta */}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 text-[11px]">
                    {item.platform}
                  </span>
                  <span className="text-[11px] text-cyan-400 font-semibold">
                    {item.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors mb-2 line-clamp-2">
                  {item.title}
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-300 font-sans leading-relaxed mb-4 line-clamp-3">
                  {item.summary}
                </p>

                {/* Key Technique */}
                <div className="p-3 rounded-lg bg-[#040816] border border-white/10 text-[11px] font-mono mb-4">
                  <span className="text-gray-400 block text-[10px] uppercase font-semibold">Primary Technique / Vector:</span>
                  <span className="text-cyan-300 font-semibold block truncate mt-0.5">{item.keyTechnique}</span>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <span className="text-gray-500 text-[11px]">Public GitHub Notes</span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-cyan-400 hover:text-white transition-colors font-semibold"
                  title={`Read writeup for ${item.title}`}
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
