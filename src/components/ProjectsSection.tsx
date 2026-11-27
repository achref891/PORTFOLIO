import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  ShieldAlert, 
  Terminal, 
  Layers, 
  ArrowUpRight,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    'All',
    'Offensive Security',
    'Blue Team / SOC',
    'Security Research',
    'AI & Automation',
    'Development'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-1.5 rounded bg-cyber-card border border-cyber-cyan/30 text-cyber-cyan">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono-cyber text-cyber-cyan tracking-widest uppercase">04 // Repositories</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Featured Security Projects</h2>
            </div>
          </div>

          <p className="text-xs font-mono-cyber text-gray-400 max-w-md">
            Real repositories, attack simulations, and defense architectures. Verified on public GitHub.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8 font-mono-cyber">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs transition-all duration-200 border ${
                selectedCategory === cat
                  ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan shadow-[0_0_12px_rgba(0,243,255,0.25)] font-bold'
                  : 'bg-cyber-card/70 border-white/10 text-gray-400 hover:text-white hover:border-cyber-cyan/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="cyber-panel rounded-xl p-5 border border-cyber-cyan/25 shadow-cyber-card flex flex-col justify-between group hover:border-cyber-cyan/60 transition-all duration-300"
            >
              <div>
                {/* Top Status & Category */}
                <div className="flex items-center justify-between text-xs font-mono-cyber mb-3">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 text-[10px]">
                    {project.tag}
                  </span>
                  <span className={`text-[10px] font-bold flex items-center space-x-1 ${
                    project.status === 'Complete' ? 'text-cyber-green' : 'text-cyber-cyan'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                    <span>{project.status.toUpperCase()}</span>
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-base font-bold text-white group-hover:text-cyber-cyan transition-colors mb-2 line-clamp-2">
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="text-xs text-gray-300 leading-relaxed font-sans mb-4 line-clamp-3">
                  {project.summary}
                </p>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tools.slice(0, 4).map((tool, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#070b20] border border-cyber-cyan/20 text-[10px] font-mono-cyber text-gray-300"
                    >
                      {tool}
                    </span>
                  ))}
                  {project.tools.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono-cyber text-gray-500">
                      +{project.tools.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-cyber-cyan/15 flex items-center justify-between text-xs font-mono-cyber">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="flex items-center space-x-1.5 text-cyber-cyan hover:text-white transition-colors py-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Details</span>
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors py-1"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-cyber-cyan" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal Dialog */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};
