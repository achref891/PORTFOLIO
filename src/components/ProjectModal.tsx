import React from 'react';
import { X, Github, ExternalLink, ShieldCheck, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      
      <div 
        className="relative w-full max-w-3xl cyber-panel rounded-xl border border-cyber-cyan/40 shadow-[0_0_50px_rgba(0,243,255,0.2)] p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-cyber-card border border-cyber-cyan/30 text-gray-400 hover:text-white hover:border-cyber-cyan transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="flex items-center space-x-2 text-xs font-mono-cyber text-cyber-cyan mb-1.5">
            <span className="px-2 py-0.5 rounded bg-cyber-cyan/15 border border-cyber-cyan/30">{project.tag}</span>
            <span>•</span>
            <span className="text-gray-400">{project.category}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h2>
        </div>

        {/* Tools Chips */}
        <div className="mb-6">
          <span className="text-xs font-mono-cyber text-gray-400 block mb-2 uppercase">Stack &amp; Tools Deployed:</span>
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded bg-[#070c24] border border-cyber-cyan/25 text-xs font-mono-cyber text-cyber-cyan">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Breakdown Blocks */}
        <div className="space-y-6 text-sm text-gray-300">
          
          <div className="p-4 rounded-lg bg-[#060a1e] border border-white/5 space-y-1.5">
            <h3 className="text-xs font-mono-cyber text-cyber-cyan uppercase font-bold flex items-center space-x-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-cyber-cyan" />
              <span>What Was The Project?</span>
            </h3>
            <p className="leading-relaxed font-sans">{project.what}</p>
          </div>

          <div className="p-4 rounded-lg bg-[#060a1e] border border-white/5 space-y-1.5">
            <h3 className="text-xs font-mono-cyber text-cyber-magenta uppercase font-bold flex items-center space-x-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-cyber-magenta" />
              <span>Why I Built It &amp; Core Objective</span>
            </h3>
            <p className="leading-relaxed font-sans">{project.why}</p>
            <p className="text-xs text-gray-400 mt-2 font-mono-cyber">
              <span className="text-white font-bold">Objective:</span> {project.objective}
            </p>
          </div>

          <div className="p-4 rounded-lg bg-[#060a1e] border border-white/5 space-y-2">
            <h3 className="text-xs font-mono-cyber text-cyber-green uppercase font-bold flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyber-green" />
              <span>Actions &amp; Methodology Implemented</span>
            </h3>
            <ul className="space-y-2 pl-2">
              {project.did.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs leading-relaxed">
                  <span className="text-cyber-green mt-0.5">▹</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-[#060a1e] border border-white/5 space-y-1">
              <h4 className="text-xs font-mono-cyber text-cyber-purple uppercase font-bold">Tested Outcome</h4>
              <p className="text-xs leading-relaxed text-gray-300 font-sans">{project.outcome}</p>
            </div>
            <div className="p-4 rounded-lg bg-[#060a1e] border border-white/5 space-y-1">
              <h4 className="text-xs font-mono-cyber text-cyber-blue uppercase font-bold">Real-World Relevance</h4>
              <p className="text-xs leading-relaxed text-gray-300 font-sans">{project.relevance}</p>
            </div>
          </div>

        </div>

        {/* Modal Footer / Direct Action */}
        <div className="mt-8 pt-4 border-t border-cyber-cyan/20 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded bg-cyber-cyan text-black font-mono-cyber font-bold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-cyan-300 hover:shadow-neon-cyan transition-all"
          >
            <Github className="w-4 h-4" />
            <span>Open GitHub Repository</span>
          </a>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded border border-gray-600 text-gray-400 font-mono-cyber text-xs hover:text-white hover:border-gray-400 transition-colors"
          >
            Close Window
          </button>
        </div>

      </div>

    </div>
  );
};
