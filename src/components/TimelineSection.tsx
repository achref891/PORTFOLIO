import React from 'react';
import { 
  GitCommit, 
  GraduationCap, 
  Briefcase, 
  MapPin,
  ChevronRight,
  Info
} from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export const TimelineSection: React.FC = () => {
  return (
    <section id="timeline" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-12">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">05 // Track Record</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Experience &amp; Education</h2>
          </div>
        </div>

        {/* Clean Timeline Stream */}
        <div className="relative border-l border-cyan-500/30 ml-4 md:ml-32 space-y-10 pl-6 md:pl-10">
          
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative group">
              
              {/* Bullet Node */}
              <div className="absolute -left-[31px] md:-left-[47px] top-2 w-4 h-4 rounded-full bg-[#050713] border-2 border-cyan-400 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </div>

              {/* Timestamp label on left for medium+ screens */}
              <div className="md:absolute md:-left-36 md:top-1.5 font-mono text-xs text-cyan-400 font-bold mb-1 md:mb-0 md:text-right md:w-24">
                {item.year}
              </div>

              {/* Event Card */}
              <div className="rounded-2xl bg-[#080d24] border border-cyan-500/20 p-6 space-y-3.5 hover:border-cyan-500/40 transition-all shadow-lg shadow-black/40">
                
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 uppercase font-semibold">
                      {item.type}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1.5">
                      {item.role}
                    </h3>
                  </div>

                  <div className="text-right text-xs font-mono text-gray-400 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{item.institution} &bull; {item.location}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-gray-300 leading-relaxed font-sans">
                  {item.summary}
                </p>

                {/* Bullet details */}
                <ul className="space-y-1.5 text-xs text-gray-300 font-sans leading-relaxed pt-1">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-2">
                      <span className="text-cyan-400 mt-0.5">&bull;</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 rounded bg-[#040816] border border-white/10 text-[10px] font-mono text-gray-400">
                      #{tag}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
