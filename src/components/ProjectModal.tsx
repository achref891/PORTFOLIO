import React from 'react';
import { X, Github, ChevronRight, CheckCircle2, Shield, Info } from 'lucide-react';
import { Project, InternshipCaseStudy } from '../types';

interface ProjectModalProps {
  project: Project | null;
  caseStudy?: InternshipCaseStudy | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, caseStudy, onClose }) => {
  if (!project && !caseStudy) return null;

  // Handle CNI Case Study Modal
  if (caseStudy) {
    return (
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <div 
          className="relative w-full max-w-3xl rounded-2xl bg-[#090e24] border border-cyan-500/40 p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/80 font-sans"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Close Case Study Details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="pr-10 mb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-400 mb-2">
              <span className="px-2.5 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 uppercase font-semibold">
                Internship Case Study
              </span>
              <span>&bull;</span>
              <span className="text-gray-300">{caseStudy.organization}</span>
              <span>&bull;</span>
              <span className="text-gray-400">{caseStudy.period}</span>
            </div>
            <h2 id="case-study-title" className="text-2xl sm:text-3xl font-extrabold text-white">
              {caseStudy.title}
            </h2>
            <p className="text-xs font-mono text-amber-300/90 mt-1 flex items-center space-x-1.5">
              <Info className="w-3.5 h-3.5" />
              <span>Evaluated in a controlled laboratory test environment (not a production deployment).</span>
            </p>
          </div>

          {/* High Level Summary */}
          <div className="p-4 rounded-xl bg-[#060a1e] border border-cyan-500/20 mb-6">
            <h3 className="text-xs font-mono uppercase text-cyan-400 font-semibold mb-1.5">Executive Summary</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              {caseStudy.summary}
            </p>
          </div>

          {/* Defense Architecture Stack */}
          <div className="mb-6">
            <h3 className="text-xs font-mono text-gray-400 uppercase font-semibold mb-2.5">
              Layered Flow Architecture:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs font-mono">
              {caseStudy.architecture.map((step, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-[#040817] border border-white/10 flex items-center space-x-2">
                  <span className="text-cyan-400 font-bold">{idx + 1}.</span>
                  <span className="text-gray-300 text-[11px] leading-tight">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Work / Methodology Breakdown */}
          <div className="space-y-4 mb-6">
            <h3 className="text-xs font-mono text-gray-400 uppercase font-semibold">
              Work Completed &amp; Methodology:
            </h3>
            <div className="space-y-3">
              {caseStudy.keyActions.map((action, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-[#060a1e] border border-white/5 space-y-1">
                  <div className="text-xs font-mono text-cyan-400 font-bold flex items-center space-x-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{action.category}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 pl-5 leading-relaxed">
                    {action.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Outcome & Tools */}
          <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-3 mb-6">
            <div>
              <h4 className="text-xs font-mono text-gray-400 uppercase font-semibold mb-1">Defense Review &amp; Assessment Outcome</h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{caseStudy.outcome}</p>
            </div>
            
            <div className="pt-2 border-t border-white/5">
              <span className="text-[11px] font-mono text-gray-400 uppercase block mb-1.5">Technologies Used:</span>
              <div className="flex flex-wrap gap-1.5">
                {caseStudy.tools.map((tool, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-[#09112a] border border-cyan-500/20 text-xs font-mono text-cyan-300">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Note */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
            <span>On-site experience card &bull; Confidential report withheld</span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-slate-800 text-gray-300 hover:text-white hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    );
  }

  // Handle Standard Public Project Modal
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto font-sans"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div 
        className="relative w-full max-w-3xl rounded-2xl bg-[#090e24] border border-cyan-500/40 p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-400 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
          aria-label="Close Project Details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pr-10 mb-6">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-2">
            <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30">{project.tag}</span>
            <span>&bull;</span>
            <span className="text-gray-400">{project.category}</span>
          </div>
          <h2 id="project-modal-title" className="text-2xl sm:text-3xl font-extrabold text-white">
            {project.title}
          </h2>
        </div>

        {/* Tools Chips */}
        <div className="mb-6">
          <span className="text-xs font-mono text-gray-400 block mb-2 uppercase">Stack &amp; Technologies:</span>
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded bg-[#060a1e] border border-cyan-500/25 text-xs font-mono text-cyan-300">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Breakdown Blocks */}
        <div className="space-y-4 text-sm text-gray-300">
          
          <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-1.5">
            <h3 className="text-xs font-mono text-cyan-400 uppercase font-semibold flex items-center space-x-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
              <span>Problem &amp; Scope</span>
            </h3>
            <p className="leading-relaxed text-gray-200">{project.what}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-1.5">
            <h3 className="text-xs font-mono text-cyan-400 uppercase font-semibold flex items-center space-x-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
              <span>Motivation &amp; Objectives</span>
            </h3>
            <p className="leading-relaxed text-gray-200">{project.why}</p>
            <p className="text-xs text-gray-400 mt-2 font-mono">
              <strong className="text-white">Objective:</strong> {project.objective}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-2">
            <h3 className="text-xs font-mono text-cyan-400 uppercase font-semibold flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>What I Built &amp; Tested</span>
            </h3>
            <ul className="space-y-2 pl-2">
              {project.did.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm leading-relaxed text-gray-300">
                  <span className="text-cyan-400 mt-0.5">&bull;</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-1">
              <h4 className="text-xs font-mono text-gray-400 uppercase font-semibold">Tested Outcome &amp; Evidence</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-gray-200">{project.outcome}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#060a1e] border border-white/5 space-y-1">
              <h4 className="text-xs font-mono text-gray-400 uppercase font-semibold">Practical Relevance</h4>
              <p className="text-xs sm:text-sm leading-relaxed text-gray-200">{project.relevance}</p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold text-xs uppercase tracking-wider flex items-center space-x-2 hover:bg-cyan-300 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-md"
            >
              <Github className="w-4 h-4" />
              <span>View Repository on GitHub</span>
            </a>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-700 text-gray-400 text-xs hover:text-white hover:border-slate-500 transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
