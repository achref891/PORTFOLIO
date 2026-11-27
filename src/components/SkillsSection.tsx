import React, { useState } from 'react';
import { 
  Crosshair, 
  ShieldAlert, 
  Server, 
  Code2, 
  Cpu,
  Layers,
  CheckCircle2
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crosshair': return <Crosshair className="w-5 h-5" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Code2': return <Code2 className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-10">
          <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">03 // Technical Skills</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Technical Competencies &amp; Tooling</h2>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8 font-mono">
          {SKILL_CATEGORIES.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`p-3.5 rounded-xl border text-left transition-all duration-150 flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                activeTab === i
                  ? 'bg-[#0a122f] border-cyan-400 text-white shadow-md'
                  : 'bg-[#060a1c] border-white/10 text-gray-400 hover:text-white hover:border-white/20'
              }`}
            >
              <div className={`${activeTab === i ? 'text-cyan-400' : 'text-gray-500'} shrink-0`}>
                {getIcon(cat.iconName)}
              </div>
              <div className="truncate">
                <span className="block text-xs font-bold truncate">{cat.title}</span>
                <span className="text-[10px] text-gray-500 block truncate">{cat.tag}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Active Tab Skills Grid */}
        <div className="rounded-2xl bg-[#080d24] border border-cyan-500/25 p-6 sm:p-8 shadow-xl shadow-black/40">
          
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-[#040816] border border-cyan-500/30 text-cyan-400">
                {getIcon(SKILL_CATEGORIES[activeTab].iconName)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{SKILL_CATEGORIES[activeTab].title}</h3>
                <span className="text-xs font-mono text-cyan-400">{SKILL_CATEGORIES[activeTab].tag}</span>
              </div>
            </div>
            <span className="text-xs font-mono text-gray-400 hidden sm:inline">
              Category 0{activeTab + 1} of 04
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES[activeTab].skills.map((skill, index) => (
              <div 
                key={index} 
                className="p-4 rounded-xl bg-[#05091a] border border-white/10 hover:border-cyan-500/30 transition-all space-y-1.5"
              >
                <div className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <h4 className="text-sm font-semibold text-white">
                    {skill.name}
                  </h4>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed pl-6">
                  {skill.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
