import React, { useState } from 'react';
import { 
  FolderGit2, 
  Github, 
  Shield, 
  ArrowUpRight,
  Eye,
  CheckCircle2,
  Lock,
  Layers,
  ChevronRight,
  Info
} from 'lucide-react';
import { PROJECTS, CNI_CASE_STUDY } from '../data/portfolioData';
import { Project, InternshipCaseStudy } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'Featured' | 'All' | 'Offensive' | 'Blue Team' | 'Research'>('Featured');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<InternshipCaseStudy | null>(null);

  const filterProjects = () => {
    switch (selectedFilter) {
      case 'Featured':
        return PROJECTS.filter(p => p.featured);
      case 'Offensive':
        return PROJECTS.filter(p => p.category === 'Offensive Security' || p.category === 'Security Research');
      case 'Blue Team':
        return PROJECTS.filter(p => p.category === 'Blue Team / SOC');
      case 'Research':
        return PROJECTS.filter(p => p.category === 'Security Research' || p.category === 'AI & Automation');
      case 'All':
      default:
        return PROJECTS;
    }
  };

  const displayedProjects = filterProjects();

  return (
    <section id="projects" className="py-16 lg:py-20 relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
              <FolderGit2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">02 // Projects &amp; Practical Work</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Selected Cybersecurity Projects</h2>
            </div>
          </div>

          <p className="text-xs font-mono text-gray-400 max-w-md">
            Verified public GitHub repositories, laboratory attack simulations, and an on-site internship case study.
          </p>
        </div>

        {/* CNI Internship Feature Banner (On-Site Case Study - No GitHub Link) */}
        <div className="mb-12 rounded-2xl bg-[#090e25] border-2 border-cyan-500/30 p-6 sm:p-8 shadow-xl shadow-black/50 relative overflow-hidden">
          
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-950/90 border border-cyan-400/40 text-xs font-mono text-cyan-300 font-semibold flex items-center space-x-1.5">
                  <Shield className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Internship Experience // On-Site Case Study</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">
                  Centre National de l&apos;Informatique (CNI)
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {CNI_CASE_STUDY.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {CNI_CASE_STUDY.summary}
                </p>
              </div>

              {/* Technologies Tagged */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {CNI_CASE_STUDY.tools.slice(0, 6).map((tool, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[#05091a] border border-cyan-500/20 text-xs font-mono text-cyan-300"
                  >
                    {tool}
                  </span>
                ))}
                {CNI_CASE_STUDY.tools.length > 6 && (
                  <span className="px-2 py-1 rounded-md bg-[#05091a] border border-white/10 text-xs font-mono text-gray-400">
                    +{CNI_CASE_STUDY.tools.length - 6} more
                  </span>
                )}
              </div>

              {/* Scope & Notice Note */}
              <div className="flex items-center space-x-2 text-xs font-mono text-amber-300/90 pt-1">
                <Info className="w-4 h-4 shrink-0" />
                <span>Completed in a controlled lab environment (DVWA on hardened Linux). No external GitHub repository.</span>
              </div>
            </div>

            {/* Case Study Action */}
            <div className="lg:shrink-0 flex flex-col justify-center sm:items-start lg:items-end gap-3 pt-2">
              <button
                onClick={() => setActiveCaseStudy(CNI_CASE_STUDY)}
                className="px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all shadow-md"
              >
                <Eye className="w-4 h-4" />
                <span>Inspect Full Case Study</span>
              </button>
              <span className="text-[11px] font-mono text-gray-400">
                Architecture &amp; Methodology Breakdown
              </span>
            </div>
          </div>

        </div>

        {/* Public Projects Heading & Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 mb-6 border-b border-white/10 gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">Public Repositories &amp; Hands-On Labs</h3>
            <p className="text-xs text-gray-400 font-mono">Linked directly to public GitHub repositories.</p>
          </div>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {(['Featured', 'All', 'Offensive', 'Blue Team', 'Research'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  selectedFilter === filter
                    ? 'bg-cyan-950/80 border border-cyan-400 text-cyan-300 font-semibold shadow-sm'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {filter === 'Featured' ? 'Top Featured (4)' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Public Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#080d24] border border-cyan-500/20 p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-200 shadow-lg shadow-black/40 group"
            >
              <div>
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs font-mono mb-3">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300 text-[11px]">
                    {project.tag}
                  </span>
                  <span className="text-[11px] font-semibold text-cyan-400 flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{project.category}</span>
                  </span>
                </div>

                {/* Project Title */}
                <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mb-2">
                  {project.title}
                </h4>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-4">
                  {project.summary}
                </p>

                {/* Tools Chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tools.slice(0, 5).map((tool, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-[#040816] border border-cyan-500/20 text-[11px] font-mono text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}
                  {project.tools.length > 5 && (
                    <span className="px-1.5 py-0.5 text-[11px] font-mono text-gray-500">
                      +{project.tools.length - 5}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="flex items-center space-x-1.5 text-cyan-400 hover:text-white transition-colors py-1"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Inspect Details</span>
                </button>

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-1 text-gray-300 hover:text-cyan-400 transition-colors py-1 font-semibold"
                    title={`View ${project.title} on GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal Dialog for both Public Projects and CNI Case Study */}
      <ProjectModal
        project={activeModalProject}
        caseStudy={activeCaseStudy}
        onClose={() => {
          setActiveModalProject(null);
          setActiveCaseStudy(null);
        }}
      />
    </section>
  );
};
