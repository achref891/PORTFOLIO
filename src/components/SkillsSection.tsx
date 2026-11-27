import React, { useState } from 'react';
import { 
  Crosshair, 
  ShieldAlert, 
  Server, 
  Code2, 
  Terminal, 
  CheckCircle,
  Cpu,
  Layers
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
    <section id="skills" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-3 mb-8">
          <div className="p-1.5 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-mono-cyber text-cyber-cyan tracking-widest uppercase">03 // Capabilities</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Technical Arsenal &amp; Stack</h2>
          </div>
        </div>

        {/* Categories Tab Selector for Mobile / Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 font-mono-cyber">
          {SKILL_CATEGORIES.map((cat, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`p-3 rounded-lg border text-left transition-all duration-200 flex items-center space-x-2.5 ${
                activeTab === i
                  ? 'bg-[#0a102d] border-cyber-cyan shadow-[0_0_15px_rgba(0,243,255,0.25)] text-white'
                  : 'bg-cyber-card/60 border-cyber-cyan/15 text-gray-400 hover:text-white hover:border-cyber-cyan/40'
              }`}
            >
              <div className={`${activeTab === i ? 'text-cyber-cyan' : 'text-gray-500'}`}>
                {getIcon(cat.iconName)}
              </div>
              <div className="truncate">
                <span className="block text-xs font-bold truncate">{cat.title}</span>
                <span className="text-[9px] text-gray-500 block truncate">{cat.tag}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Skill Category Matrix Display */}
        <div className="cyber-panel rounded-xl p-6 border border-cyber-cyan/30 shadow-cyber-card">
          
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-cyber-cyan/20">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded bg-[#060a1f] border border-cyber-cyan/40 text-cyber-cyan">
                {getIcon(SKILL_CATEGORIES[activeTab].iconName)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{SKILL_CATEGORIES[activeTab].title}</h3>
                <span className="text-xs font-mono-cyber text-cyber-cyan">{SKILL_CATEGORIES[activeTab].tag}</span>
              </div>
            </div>
            <span className="text-xs font-mono-cyber text-gray-400 hidden sm:inline">
              DOMAIN 0{activeTab + 1} OF 04
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES[activeTab].skills.map((skill, index) => (
              <div 
                key={index} 
                className="p-4 rounded-lg bg-[#060a1e]/90 border border-cyber-cyan/15 hover:border-cyber-cyan/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-bold text-white group-hover:text-cyber-cyan transition-colors">
                    {skill.name}
                  </h4>
                  <span className={`text-[10px] font-mono-cyber px-2 py-0.5 rounded font-semibold ${
                    skill.level === 'Expert' 
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-700' 
                      : skill.level === 'Advanced' 
                      ? 'bg-purple-950 text-purple-300 border border-purple-700'
                      : 'bg-blue-950 text-blue-300 border border-blue-700'
                  }`}>
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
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
