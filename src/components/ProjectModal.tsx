import React from 'react';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Layers,
  Sparkles,
  Database,
  BarChart3,
  Cpu,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-3xl rounded-2xl bg-white border border-[#deded8] shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-[#f7f7f4]/70">
          <div>
            <span
              className="text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md border"
              style={{
                borderColor: `${project.accentColor}40`,
                color: project.accentColor,
                backgroundColor: `${project.accentColor}15`,
              }}
            >
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#1b1b1b] mt-2">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-[#292927] hover:bg-[#eeeeea] transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Problem Statement Box */}
          <div className="p-4 sm:p-5 rounded-xl bg-amber-50/70 border border-amber-200/80">
            <h4 className="text-xs font-mono uppercase tracking-wider text-amber-800 mb-2 flex items-center gap-1.5 font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>The Problem Statement</span>
            </h4>
            <p className="text-sm text-[#464640] leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          {/* Full Analytical Description */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#85857e] mb-2 font-semibold">
              Project Architecture & Analytical Approach
            </h4>
            <p className="text-sm text-[#464640] leading-relaxed">
              {project.fullDescription}
            </p>
          </div>

          {/* Metrics / KPIs */}
          {project.metrics && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#85857e] mb-3 font-semibold">
                Key Analytical Dimensions
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#f7f7f4] border border-[#deded8] text-center"
                  >
                    <div className="text-[11px] font-mono text-[#85857e] mb-1">{metric.label}</div>
                    <div className="text-sm sm:text-base font-bold text-[#1b1b1b] font-mono">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Features List */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#85857e] mb-3 font-semibold">
              Core Technical Features & Deliverables
            </h4>
            <ul className="space-y-2.5">
              {project.keyFeatures.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#464640] p-2.5 rounded-lg bg-[#f7f7f4] border border-[#deded8]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff4a35] mt-0.5 shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Pipeline */}
          {project.architecture && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#85857e] mb-2.5 font-semibold">
                Data Pipeline Flow
              </h4>
              <div className="flex flex-wrap items-center gap-2">
                {project.architecture.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <span className="px-3 py-1 rounded-lg bg-[#eeeeea] text-xs font-mono text-[#464640] border border-[#deded8]">
                      {step}
                    </span>
                    {idx < project.architecture.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#85857e] mb-2.5 font-semibold">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-md text-xs font-mono bg-red-50 text-[#b82d20] border border-red-200 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 border-t border-slate-100 bg-[#f7f7f4]/70 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#464640] bg-white hover:bg-[#eeeeea] border border-[#deded8] transition-colors shadow-xs"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#ff4a35] hover:bg-[#cc3525] transition-colors shadow-xs"
            >
              <span>Live Interactive Demo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#686860] hover:text-[#1b1b1b] transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
