import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import {
  CenterMorphModal,
  CenterMorphModalContent,
  CenterMorphModalClose,
} from './ui/center-morph-modal';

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
    id: 'bluestock',
    role: 'Data Analytics Intern',
    company: 'Bluestock Fintech',
    period: 'June 2026 – August 2026',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Duration', value: '3 mo' },
      { label: 'Domain', value: 'Fintech' },
      { label: 'Focus', value: 'Mutual Funds' },
    ],
    summary:
      'Collected, cleaned, and validated mutual fund datasets using Python and Pandas. Performed exploratory analysis, built SQL databases, and created dashboards that turned financial data into actionable insights.',
    responsibilities: [
      'Collected, cleaned, and validated mutual fund datasets using Python and Pandas.',
      'Performed Exploratory Data Analysis (EDA) to identify trends and patterns.',
      'Developed SQLite databases and executed SQL queries for data analysis.',
      'Created dashboards and visualizations using Power BI and Tableau.',
      'Used Excel for data preprocessing, analysis, and reporting.',
      'Utilized Git and GitHub for version control and project documentation.',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'SQLite', 'Power BI', 'Tableau', 'Excel', 'Git', 'GitHub'],
  },
  {
    id: 'elevanceskills',
    role: 'Data Analytics Intern',
    company: 'ElevanceSkills',
    period: 'June 2026 – August 2026',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Duration', value: '3 mo' },
      { label: 'Domain', value: 'Analytics' },
      { label: 'Focus', value: 'Dashboards' },
    ],
    summary:
      'Performed data cleaning and preprocessing, conducted exploratory analysis, and built practical dashboard solutions for real-world analytics projects.',
    responsibilities: [
      'Performed data cleaning and preprocessing using Python, Pandas, and SQL.',
      'Conducted exploratory data analysis on datasets.',
      'Created interactive dashboards and reports using Power BI and Tableau.',
      'Used Microsoft Excel for data management and reporting.',
      'Worked on practical data analytics projects and real-world case studies.',
      'Improved analytical thinking, data visualization, and problem-solving skills.',
    ],
    technologies: ['Python', 'Pandas', 'SQL', 'Power BI', 'Tableau', 'Excel'],
  },
  {
    id: 'csc',
    role: 'Artificial Intelligence & Machine Learning Intern',
    company: 'CSC India',
    period: 'May 2026 – June 2026',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Duration', value: '2 mo' },
      { label: 'Domain', value: 'AI & ML' },
      { label: 'Focus', value: 'Machine Learning' },
    ],
    summary:
      'Completed an internship focused on artificial intelligence and machine learning concepts, techniques, and real-world applications.',
    responsibilities: [
      'Successfully completed an internship program in Artificial Intelligence and Machine Learning.',
      'Learned fundamental AI and Machine Learning concepts.',
      'Explored machine learning techniques and their applications.',
      'Developed an understanding of real-world AI/ML technologies.',
      'Strengthened technical and problem-solving skills.',
    ],
    technologies: ['Python', 'Machine Learning', 'Artificial Intelligence'],
  },
  {
    id: 'metacourses',
    role: 'Python Full-Stack Web Development Intern',
    company: 'Metacourses',
    period: 'May 2025 – June 2025',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Duration', value: '2 mo' },
      { label: 'Domain', value: 'Web Development' },
      { label: 'Stack', value: 'Full-Stack' },
    ],
    summary:
      'Built practical knowledge of Python full-stack web development, covering frontend and backend concepts, frameworks, and responsive applications.',
    responsibilities: [
      'Gained practical knowledge of Python Full-Stack Web Development.',
      'Learned frontend and backend development concepts.',
      'Explored web development technologies and frameworks.',
      'Understood how to develop responsive and dynamic web applications.',
      'Improved programming and application development skills.',
    ],
    technologies: ['Python', 'HTML', 'CSS', 'JavaScript', 'Frontend', 'Backend'],
  },
  {
    id: 'elite-solutions',
    role: 'C Programming Intern',
    company: 'Elite Solutions',
    period: 'May 2024 – June 2024',
    location: 'Remote',
    type: 'Internship',
    current: false,
    kpis: [
      { label: 'Duration', value: '2 mo' },
      { label: 'Domain', value: 'Programming' },
      { label: 'Language', value: 'C' },
    ],
    summary:
      'Learned C programming fundamentals and applied logical and competitive programming techniques to improve problem-solving skills.',
    responsibilities: [
      'Learned C programming fundamentals and core concepts.',
      'Practiced competitive programming techniques.',
      'Improved logical thinking and problem-solving abilities.',
      'Gained practical exposure to programming concepts and processes.',
    ],
    technologies: ['C', 'Programming Fundamentals', 'Problem Solving'],
  },
];

// ---------- Component ----------
export const Experience: React.FC = () => {
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  return (
    <section
      id="experience"
      className="experience-section relative border-b border-[#deded8] overflow-hidden"
      style={{ scrollMarginTop: '72px' }}
    >
      <div className="experience-particles" aria-hidden="true" />
      <style>{`
        .experience-section {
          background:
            radial-gradient(ellipse at 48% 95%, rgba(255, 74, 53, 0.10), transparent 24%),
            linear-gradient(180deg, #f7f7f4 0%, #fffaf8 58%, #f7f7f4 100%);
        }

        .experience-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          background-image:
            radial-gradient(circle, rgba(255, 74, 53, 0.34) 0 1.25px, transparent 1.5px),
            radial-gradient(circle, rgba(27, 27, 27, 0.18) 0 1px, transparent 1.25px),
            radial-gradient(circle, rgba(255, 255, 255, 0.95) 0 2px, transparent 2.5px);
          background-size: 41px 47px, 67px 73px, 113px 121px;
          background-position: 4px 9px, 23px 31px, 57px 19px;
          mask-image:
            radial-gradient(ellipse at 100% 100%, black 0%, rgba(0,0,0,0.78) 32%, transparent 72%);
          opacity: 0.8;
        }

        .experience-particles::before,
        .experience-particles::after {
          content: "";
          position: absolute;
          inset: -10%;
          background:
            radial-gradient(circle at 18% 38%, rgba(255, 210, 200, 0.22), transparent 8%),
            radial-gradient(circle at 72% 68%, rgba(255, 74, 53, 0.12), transparent 12%),
            radial-gradient(circle at 42% 100%, rgba(27, 27, 27, 0.06), transparent 18%);
          filter: blur(18px);
        }

        .experience-particles::after {
          background-image:
            radial-gradient(circle, rgba(255, 74, 53, 0.30) 0 1.1px, transparent 1.35px),
            radial-gradient(circle, rgba(27, 27, 27, 0.16) 0 0.9px, transparent 1.15px);
          background-size: 29px 35px, 53px 59px;
          background-position: 12px 18px, 35px 7px;
          filter: none;
          opacity: 0.55;
          mask-image: linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%);
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-4 sm:py-6 md:py-8">
        {/* --- SECTION HEADER (Tighter) --- */}
        <div className="flex flex-col items-start mb-5 sm:mb-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-[#b82d20] text-[10px] font-mono font-semibold uppercase tracking-wider">
            <Briefcase className="w-3 h-3 text-[#ff4a35]" />
            <span>Professional Journey</span>
          </div>

          {/* Heading */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#1b1b1b] tracking-tight leading-tight mt-2">
            Work Experience
          </h2>

          {/* Description */}
          <p className="text-[#686860] text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
            Practical industry immersion in financial analytics, quantitative data cleaning, and business intelligence reporting.
          </p>

          {/* Underline */}
          <div className="w-12 h-0.5 bg-gradient-to-r from-red-500 to-red-500 rounded-full mt-2.5" />
        </div>

        {/* --- CARD GRID (3 cards per row) --- */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 md:gap-5">
          {experienceData.map((exp) => (
            <button
              key={exp.id}
              type="button"
              onClick={() => setSelectedExperience(exp)}
              className="relative h-full min-h-[250px] text-left p-2.5 sm:p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-[#deded8]/80 hover:border-red-300/80 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white group focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
                {/* Role & Company */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1.5 mb-2">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-[#1b1b1b] tracking-tight line-clamp-2">
                      {exp.role}
                    </h3>
                    <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 mt-0.5 text-[10px]">
                      <span className="font-semibold text-[#ff4a35] flex items-center gap-0.5">
                        <Building2 className="w-3 h-3" />
                        {exp.company}
                      </span>
                      <span className="text-[#85857e] flex items-center gap-0.5">
                        <Calendar className="w-2.5 h-2.5" />
                        {exp.period}
                      </span>
                      <span className="text-[#85857e] flex items-center gap-0.5">
                        <MapPin className="w-2.5 h-2.5" />
                        {exp.location}
                      </span>
                      <span className="text-[#cc3525] text-[9px] font-mono font-semibold bg-red-50 px-1.5 py-0.5 rounded-full border border-red-200">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* KPI Strip */}
                <div className="hidden md:flex flex-wrap items-center gap-1 mb-1.5 pb-1.5 border-b border-slate-100">
                  {exp.kpis.map((kpi, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#f7f7f4] border border-[#deded8] text-[9px]"
                    >
                      <span className="font-mono text-[#85857e]">{kpi.label}</span>
                      <span className="font-bold text-[#292927]" aria-hidden="true">|</span>
                      <span className="font-semibold text-[#292927]">{kpi.value}</span>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <p className="text-[#464640] text-[11px] sm:text-xs leading-relaxed mb-1.5 line-clamp-3">
                  {exp.summary}
                </p>

                {/* Technologies */}
                <div>
                  <h4 className="text-[8px] font-mono uppercase tracking-wider text-[#85857e] font-semibold mb-1">
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-0.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-full text-[9px] font-mono font-medium bg-[#eeeeea] text-[#464640] border border-[#deded8] hover:border-red-300 hover:bg-red-50 hover:text-[#cc3525] transition-all duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
            </button>
          ))}
        </div>

        <CenterMorphModal
          open={selectedExperience !== null}
          onOpenChange={(open) => !open && setSelectedExperience(null)}
        >
          <CenterMorphModalContent
            ariaLabel={selectedExperience?.role ?? 'Experience details'}
            className="max-w-2xl max-h-[92vh] overflow-y-auto"
          >
            {selectedExperience && (
              <div className="px-4 pb-4 pt-3 sm:px-6 sm:pb-5">
                <div className="pr-9 pb-2.5 border-b border-[#deded8]">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-red-50 border border-red-200 text-[9px] font-mono font-semibold text-[#cc3525] uppercase tracking-wider">
                    {selectedExperience.type}
                  </span>
                  <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-[#1b1b1b]">{selectedExperience.role}</h3>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[#686860]">
                    <span className="flex items-center gap-1.5 font-semibold text-[#ff4a35]">
                      <Building2 className="w-3.5 h-3.5" />
                      {selectedExperience.company}
                    </span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{selectedExperience.period}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{selectedExperience.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5 py-2.5">
                  {selectedExperience.kpis.map((kpi) => (
                    <div key={kpi.label} className="rounded-lg bg-[#f7f7f4] border border-[#deded8] px-2.5 py-1.5">
                      <div className="text-[8px] font-mono uppercase text-[#85857e]">{kpi.label}</div>
                      <div className="text-xs font-bold text-[#292927]">{kpi.value}</div>
                    </div>
                  ))}
                </div>

                <p className="text-xs leading-relaxed text-[#464640]">{selectedExperience.summary}</p>

                <div className="mt-3">
                  <h4 className="text-[9px] font-mono uppercase tracking-wider text-[#85857e] font-semibold mb-1.5 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4a35]" />Key Responsibilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {selectedExperience.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex items-start gap-1.5 rounded-lg border border-[#deded8] bg-[#f7f7f4]/70 px-2.5 py-1.5 text-[11px] leading-snug text-[#464640]">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4a35]" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3">
                  <h4 className="text-[9px] font-mono uppercase tracking-wider text-[#85857e] font-semibold mb-1.5">Technologies & Tools</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedExperience.technologies.map((technology) => (
                      <span key={technology} className="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[10px] font-mono font-medium text-[#b82d20]">{technology}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex justify-end">
                  <CenterMorphModalClose>
                    <button type="button" className="rounded-xl bg-[#1b1b1b] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#ff4a35] transition-colors">Close</button>
                  </CenterMorphModalClose>
                </div>
              </div>
            )}
          </CenterMorphModalContent>
        </CenterMorphModal>
      </div>
    </section>
  );
};