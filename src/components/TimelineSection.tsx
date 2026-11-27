import React from 'react';
import { 
  GitCommit, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Calendar, 
  MapPin,
  ChevronRight
} from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export const TimelineSection: React.FC = () => {
  return (
    <section id="timeline" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-1.5 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan">
            <GitCommit className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono-cyber text-cyber-cyan tracking-widest uppercase">06 // Trajectory</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Experience &amp; Education Timeline</h2>
          </div>
        </div>

        {/* Vertical Cybernetic Timeline */}
        <div className="relative border-l border-cyber-cyan/30 ml-4 md:ml-32 space-y-10 pl-6 md:pl-10">
          
          {TIMELINE.map((item, index) => (
            <div key={index} className="relative group">
              
              {/* Glowing Node Marker */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-[#050713] border-2 border-cyber-cyan group-hover:border-cyber-magenta group-hover:shadow-[0_0_12px_#ff007f] transition-all flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan group-hover:bg-cyber-magenta transition-colors" />
              </div>

              {/* Timestamp label on left for md+ screens */}
              <div className="md:absolute md:-left-36 md:top-1 font-mono-cyber text-xs text-cyber-cyan font-bold mb-1 md:mb-0 md:text-right md:w-24">
                {item.year}
              </div>

              {/* Event Card */}
              <div className="cyber-panel rounded-xl p-5 border border-cyber-cyan/20 shadow-cyber-card space-y-3 hover:border-cyber-cyan/50 transition-all">
                
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono-cyber px-2 py-0.5 rounded bg-cyber-cyan/15 border border-cyber-cyan/30 text-cyber-cyan uppercase font-semibold">
                      {item.type}
                    </span>
                    <h3 className="text-base font-bold text-white mt-1 group-hover:text-cyber-cyan transition-colors">
                      {item.role}
                    </h3>
                  </div>

                  <div className="text-right text-xs font-mono-cyber text-gray-400 flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-cyber-cyan" />
                    <span>{item.institution} • {item.location}</span>
                  </div>
                </div>

                {/* Bullet details */}
                <ul className="space-y-1.5 text-xs text-gray-300 font-sans leading-relaxed">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start space-x-2">
                      <span className="text-cyber-cyan mt-0.5">▹</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 rounded bg-[#070b20] border border-white/10 text-[10px] font-mono-cyber text-gray-400">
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
