import React from 'react';
import {
  X,
  FileText,
  Download,
  Printer,
  Mail,
  Linkedin,
  Github,
  CheckCircle2,
  Building2,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { profileLinks, skillsData, experienceData, projectsData, educationData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-white border border-slate-300 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto">
        {/* Header Action Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#deded8] bg-[#f7f7f4]">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#ff4a35]" />
            <span className="font-bold text-[#1b1b1b] text-sm sm:text-base">
              ATS-Optimized Resume Snapshot - Reddy Ganesh
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profileLinks.resumeUrl}
              download="Reddy_Ganesh_Data_Analyst_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#ff4a35] hover:bg-[#cc3525] transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#85857e] hover:text-[#1b1b1b] hover:bg-slate-200/60 transition-colors"
              aria-label="Close resume preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable ATS Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white font-sans text-[#292927]">
          {/* Header Block */}
          <div className="text-center pb-6 border-b border-[#deded8]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1b1b1b] tracking-tight">
              REDDY GANESH
            </h2>
            <div className="text-sm font-semibold text-[#cc3525] font-mono mt-1">
              Data Analyst | Analytics Engineer
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#686860] mt-3">
              <span>{profileLinks.location}</span>
              <span aria-hidden="true">|</span>
              <a href={`mailto:${profileLinks.email}`} className="hover:text-[#cc3525] font-medium">
                {profileLinks.email}
              </a>
              <span aria-hidden="true">|</span>
              <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#cc3525] font-medium">
                LinkedIn Profile
              </a>
              <span aria-hidden="true">|</span>
              <a href={profileLinks.github} target="_blank" rel="noreferrer" className="hover:text-[#cc3525] font-medium">
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#b82d20] border-b border-[#deded8] pb-1 mb-2.5">
              PROFESSIONAL SUMMARY
            </h3>
            <p className="text-xs sm:text-sm text-[#464640] leading-relaxed">
              Analytical and results-oriented Computer Science Engineering student (Class of 2027) with hands-on internship experience in financial data analytics. Proficient in Python (Pandas, NumPy), SQL querying, Power BI dashboard engineering, and Advanced Excel modeling. Adept at transforming complex, distributed records into normalized pipelines, statistical exploratory insights, and executive decision frameworks.
            </p>
          </div>

          {/* Core Technical Skills */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#b82d20] border-b border-[#deded8] pb-1 mb-2.5">
              TECHNICAL SKILLS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-[#464640]">
              <div>
                <strong className="text-[#1b1b1b]">Languages & Scripting:</strong> Python, JavaScript, SQL
              </div>
              <div>
                <strong className="text-[#1b1b1b]">Analytics & Data Prep:</strong> Pandas, NumPy, Excel, Power Query, ETL
              </div>
              <div>
                <strong className="text-[#1b1b1b]">BI & Visualization:</strong> Power BI, DAX, Matplotlib, Seaborn
              </div>
              <div>
                <strong className="text-[#1b1b1b]">Database & Web:</strong> MySQL, Flask, React, Git, GitHub, VS Code
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#b82d20] border-b border-[#deded8] pb-1 mb-3">
              WORK EXPERIENCE
            </h3>
            {experienceData.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-[#1b1b1b]">{exp.role}</span>
                    <span className="text-[#cc3525] font-semibold"> - {exp.company}</span>
                  </div>
                  <span className="text-xs font-mono text-[#85857e]">{exp.period}</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-[#464640]">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#b82d20] border-b border-[#deded8] pb-1 mb-3">
              KEY ANALYTICAL PROJECTS
            </h3>
            <div className="space-y-4">
              {projectsData.map((proj) => (
                <div key={proj.id} className="space-y-1">
                  <div className="flex justify-between items-baseline text-xs sm:text-sm">
                    <span className="font-bold text-[#1b1b1b]">{proj.title}</span>
                    <span className="text-[11px] font-mono text-[#cc3525] font-semibold">
                      {proj.technologies.slice(0, 4).join(', ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#464640]">{proj.shortDescription}</p>
                  <ul className="list-disc list-outside pl-4 space-y-0.5 text-[11px] text-[#686860]">
                    {proj.keyFeatures.slice(0, 2).map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#b82d20] border-b border-[#deded8] pb-1 mb-2.5">
              EDUCATION
            </h3>
            {educationData.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline text-xs sm:text-sm">
                <div>
                  <span className="font-bold text-[#1b1b1b]">{edu.degree} - {edu.field}</span>
                  <div className="text-xs text-[#686860]">{edu.institution}</div>
                </div>
                <span className="text-xs font-mono text-[#85857e]">Graduation: {edu.graduationYear}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#f7f7f4] border-t border-[#deded8] flex justify-between items-center">
          <span className="text-xs font-mono text-[#85857e]">
            Source file configured for <code className="text-[#cc3525] font-semibold">/resume.pdf</code>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium text-[#464640] hover:text-[#1b1b1b] bg-slate-200/70 hover:bg-slate-300 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
