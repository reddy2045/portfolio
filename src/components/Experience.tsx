import React from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

// ---------- Data (unchanged) ----------
interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  current?: boolean;
  kpis: { label: string; value: string }[];
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

const experienceData: Experience[] = [
  {
    id: 'elevanceskills',
    role: 'Data Analytics Intern',
    company: 'ElevanceSkills',
    period: 'June 2026 – Present',
    location: 'Remote',
    type: 'Internship',
    current: true,
    kpis: [
      { label: 'Status', value: 'Active' },
      { label: 'Duration', value: '1+ mo' },
      { label: 'Focus', value: 'Analytics' },
    ],
    summary:
      'Currently engaged in hands‑on data analytics projects, focusing on data cleaning, preprocessing, and exploratory analysis using Python, Pandas, and SQL. Building interactive dashboards and reports with Power BI and Tableau while leveraging Excel for efficient reporting.',
    responsibilities: [
      'Performing data cleaning, preprocessing, and exploratory data analysis using Python, Pandas, and SQL.',
      'Building interactive dashboards and reports using Power BI and Tableau.',
      'Utilizing Microsoft Excel for reporting and data management.',
      'Working on hands‑on projects and real‑world case studies to extract meaningful insights.',
      'Continuously enhancing analytical, visualization, and problem‑solving skills.',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'Power BI', 'Tableau', 'Excel'],
  },
  {
    id: 'bluestock',
    role: 'Data Analytics Intern',
    company: 'Bluestock Fintech',
    period: 'June 2026 – June 2026',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Projects', value: '3' },
      { label: 'Duration', value: '1 mo' },
      { label: 'Domain', value: 'Fintech' },
    ],
    summary:
      'Collected, validated, and cleaned mutual fund datasets using Python and Pandas. Performed exploratory data analysis (EDA) to uncover actionable insights and built interactive dashboards with Power BI and Tableau to support data‑driven decision‑making.',
    responsibilities: [
      'Collected, validated, and cleaned mutual fund datasets using Python and Pandas.',
      'Performed exploratory data analysis (EDA) and generated actionable insights.',
      'Created interactive dashboards and visualizations using Power BI and Tableau.',
      'Worked with CSV datasets and analytical workflows to ensure data quality and consistency.',
      'Utilized Excel for data preprocessing, analysis, and reporting.',
      'Applied statistical techniques and data visualization methods to communicate findings effectively.',
    ],
    technologies: ['Python', 'Pandas', 'Power BI', 'Tableau', 'Excel', 'SQL'],
  },
];

// ---------- Component ----------
export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative bg-white border-b border-slate-200 overflow-hidden"
      style={{ scrollMarginTop: '72px' }}
    >
      {/* Background accents (kept subtle) */}
      <div className="absolute -top-20 -right-20 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-4 sm:py-6 md:py-8">
        {/* --- SECTION HEADER (Tighter) --- */}
        <div className="flex flex-col items-start mb-5 sm:mb-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-3 h-3 text-emerald-600" />
            <span>Professional Journey</span>
          </div>

          {/* Heading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight mt-2">
            Work Experience
          </h2>

          {/* Description */}
          <p className="text-slate-600 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Practical industry immersion in financial analytics, quantitative data cleaning, and business intelligence reporting.
          </p>

          {/* Underline */}
          <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-2.5" />
        </div>

        {/* --- TIMELINE (Compact) --- */}
        <div className="relative pl-5 sm:pl-6">
          {/* Vertical Line */}
          <div className="absolute left-[5px] sm:left-[7px] top-2 bottom-0 w-0.5 bg-gradient-to-b from-emerald-400 via-emerald-200 to-transparent" />

          {experienceData.map((exp, index) => (
            <div
              key={exp.id}
              className={`relative ${index < experienceData.length - 1 ? 'mb-6 sm:mb-7' : ''} group`}
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[19px] sm:-left-[23px] top-1.5">
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    exp.current
                      ? 'border-emerald-500 bg-emerald-50 shadow-sm shadow-emerald-500/20'
                      : 'border-slate-300 bg-white'
                  } flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-md`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      exp.current ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                    }`}
                  />
                </div>
              </div>

              {/* Card */}
              <div className="ml-4 sm:ml-5 p-3 sm:p-4 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/80 hover:border-emerald-300/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white">
                {/* Current Ribbon */}
                {exp.current && (
                  <div className="absolute -top-0.5 right-3 flex items-center gap-1 px-2 py-0.5 rounded-b-lg bg-emerald-500 text-white text-[8px] font-mono font-bold uppercase tracking-wider shadow-sm shadow-emerald-500/20">
                    <Sparkles className="w-2 h-2" />
                    <span>Current</span>
                  </div>
                )}

                {/* Role & Company */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1.5 mb-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 mt-0.5 text-[11px] sm:text-xs">
                      <span className="font-semibold text-emerald-600 flex items-center gap-0.5">
                        <Building2 className="w-3 h-3" />
                        {exp.company}
                      </span>
                      <span className="text-slate-500 flex items-center gap-0.5">
                        <Calendar className="w-2.5 h-2.5" />
                        {exp.period}
                      </span>
                      <span className="text-slate-500 flex items-center gap-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        {exp.location}
                      </span>
                      <span className="text-emerald-700 text-[9px] font-mono font-semibold bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* KPI Strip */}
                <div className="flex flex-wrap items-center gap-1 mb-2 pb-2 border-b border-slate-100">
                  {exp.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-slate-50 border border-slate-200 text-[10px]"
                    >
                      <span className="font-mono text-slate-500">{kpi.label}</span>
                      <span className="font-bold text-slate-800">·</span>
                      <span className="font-semibold text-slate-800">{kpi.value}</span>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <p className="text-slate-700 text-[13px] sm:text-sm leading-relaxed mb-2.5">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="mb-2.5">
                  <h4 className="text-[9px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Key Responsibilities</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                    {exp.responsibilities.map((resp, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-1.5 p-1.5 rounded-lg bg-slate-50/80 border border-slate-200/80 text-[11px] text-slate-700 group-hover:bg-slate-50 transition-colors"
                      >
                        <span className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-[9px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1">
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-0.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[9px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};