import React, { useState, useCallback, useEffect } from 'react';
import {
  Cpu,
  Database,
  BarChart2,
  Code,
  PieChart,
  Sparkles,
  Zap,
  BookOpen,
  Tag,
  ChevronRight,
} from 'lucide-react';
import {
  CenterMorphModal,
  CenterMorphModalContent,
  CenterMorphModalClose,
} from './ui/center-morph-modal';

// ---------- Data ----------
interface Skill {
  id: string;
  name: string;
  category: string;
  icon: React.ReactNode;
  proficiency: number;
  description: string;
  tags: string[];
  highlight?: boolean;
}

const skillsData: Skill[] = [
  {
    id: 'sql',
    name: 'SQL',
    category: 'Data Engineering',
    icon: <Database className="w-4 h-4" />,
    proficiency: 90,
    description: 'Complex query optimization, window functions, CTEs, and stored procedures for large-scale data warehousing.',
    tags: ['PostgreSQL', 'MySQL', 'Query Tuning', 'Stored Procedures'],
    highlight: true,
  },
  {
    id: 'python-pandas',
    name: 'Python (Pandas, NumPy)',
    category: 'Data Engineering',
    icon: <Code className="w-4 h-4" />,
    proficiency: 95,
    description: 'Data manipulation, aggregation, merging, and vectorized operations on multi-million row datasets.',
    tags: ['Pandas', 'NumPy', 'Vectorization', 'Data Cleaning'],
    highlight: true,
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'Analytics & BI',
    icon: <BarChart2 className="w-4 h-4" />,
    proficiency: 92,
    description: 'Interactive dashboards, DAX measures, row-level security, and deployment to Power BI Service.',
    tags: ['Power BI', 'DAX', 'RLS', 'Dashboard Design'],
    highlight: true,
  },
  {
    id: 'excel',
    name: 'MS Excel',
    category: 'Analytics & BI',
    icon: <BarChart2 className="w-4 h-4" />,
    proficiency: 88,
    description: 'Advanced formulas, Power Query, VBA macros, and pivot tables for complex data analysis.',
    tags: ['Excel', 'VBA', 'Power Query', 'Pivot Tables'],
    highlight: true,
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib / Seaborn',
    category: 'Visualization',
    icon: <PieChart className="w-4 h-4" />,
    proficiency: 85,
    description: 'Publication-ready charts, custom styling, and statistical visualizations for data storytelling.',
    tags: ['Matplotlib', 'Seaborn', 'Custom Viz', 'Statistical Plots'],
    highlight: true,
  },
  {
    id: 'tableau',
    name: 'Tableau (Basics)',
    category: 'Visualization',
    icon: <PieChart className="w-4 h-4" />,
    proficiency: 60,
    description: 'Basic interactive dashboards, calculations, and storytelling with Tableau Desktop and Public.',
    tags: ['Tableau', 'Dashboards', 'Storytelling', 'Data Viz'],
  },
];

// ---------- Skill Modal ----------
interface SkillModalProps {
  skill: Skill | null;
  isOpen: boolean;
  onClose: () => void;
}

const SkillModal: React.FC<SkillModalProps> = ({ skill, isOpen, onClose }) => {
  return (
    <CenterMorphModal open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <CenterMorphModalContent
        ariaLabel={skill?.name ?? "Skill details"}
        className="max-h-[90vh] overflow-y-auto"
      >
        {skill ? (
          <div className="px-5 pb-5 pt-2">
          {/* Header */}
          <div className="p-4 mb-4 -mx-5 bg-gradient-to-r from-red-50 to-red-50 border-b border-[#deded8]/50">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white shadow-sm border border-red-100 text-[#ff4a35]">
                {skill.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 id="modal-title" className="text-lg font-bold text-[#1b1b1b] truncate">
                  {skill.name}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-mono font-semibold text-[#cc3525] bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                    {skill.category}
                  </span>
                  {skill.highlight && (
                    <span className="flex items-center gap-0.5 text-[9px] font-mono text-[#cc3525] font-semibold bg-red-50 px-2 py-0.5 rounded-full border border-red-200">
                      <Sparkles className="w-3 h-3" />
                      Core
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-4">
            {/* Proficiency */}
            <div>
              <div className="flex items-center justify-between text-xs text-[#85857e] mb-1">
                <span className="font-mono font-semibold">Proficiency</span>
                <span className="font-bold text-[#292927]">{skill.proficiency}%</span>
              </div>
              <div className="w-full h-2 bg-[#eeeeea] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-500 to-red-500 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#85857e] font-semibold mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-red-500" />
                Description
              </h4>
              <p className="text-sm text-[#464640] leading-relaxed">{skill.description}</p>
            </div>

            {/* Tags */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#85857e] font-semibold mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-red-500" />
                Technologies & Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-[#eeeeea] text-[#464640] border border-[#deded8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-[#deded8] flex justify-end">
            <CenterMorphModalClose>
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-[#464640] hover:bg-[#eeeeea] transition-colors"
              >
                <span>Close</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </CenterMorphModalClose>
          </div>
          </div>
        ) : null}
      </CenterMorphModalContent>
    </CenterMorphModal>
  );
};

// ---------- Main Component ----------
export const Skills: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = useCallback((skill: Skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    // Ensure body scroll is restored even if modal cleanup fails
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedSkill(null), 300);
  }, []);

  const theme = {
    border: 'border-[#f5d4b8] hover:border-[#f97316]',
    badge: 'bg-[#fff1ed] text-[#cc3525] border-[#ffd3c8]',
    bar: 'bg-[#ff5b49]',
    iconBg: 'bg-[#ffedd5] text-[#c2410c]',
  };

  const RingBackground = () => (
    <>
      <div className="skills-ring-bg" aria-hidden="true" />
      <style>{`
        .skills-ring-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          overflow: hidden;
          transform-origin: center;
          will-change: transform;
          animation: skillsBackgroundBreathe 14s ease-in-out infinite alternate;
          background:
            radial-gradient(circle at 8% 45%, rgba(242,242,238,0.88) 0 40px, rgba(255,74,53,0.055) 41px 44px, transparent 45px 72px, rgba(242,242,238,0.82) 73px 118px, rgba(255,74,53,0.045) 119px 122px, transparent 123px 150px, rgba(242,242,238,0.74) 151px 205px, rgba(255,74,53,0.035) 206px 210px, transparent 211px 245px, rgba(242,242,238,0.62) 246px 310px, rgba(255,74,53,0.025) 311px 315px, transparent 316px 390px),
            radial-gradient(circle at 104% 52%, transparent 0 175px, rgba(242,242,238,0.68) 176px 230px, rgba(255,74,53,0.032) 231px 234px, transparent 235px 285px, rgba(242,242,238,0.58) 286px 340px, transparent 341px 410px),
            linear-gradient(135deg, #eeeeea 0%, #f3f3ef 55%, #eeeeea 100%);
        }

        .skills-ring-bg::before,
        .skills-ring-bg::after {
          content: "";
          position: absolute;
          border-radius: 999px;
          pointer-events: none;
        }

        .skills-ring-bg::before {
          width: 320px;
          height: 320px;
          left: -170px;
          top: 22%;
          border: 1px solid rgba(255, 74, 53, 0.12);
          box-shadow:
            0 0 0 34px rgba(255, 255, 255, 0.18),
            0 0 0 68px rgba(255, 74, 53, 0.025),
            0 0 46px rgba(255, 74, 53, 0.08);
          animation: skillsRingDrift 12s ease-in-out infinite alternate;
        }

        .skills-ring-bg::after {
          width: 260px;
          height: 260px;
          right: -150px;
          bottom: -80px;
          border: 1px solid rgba(255, 74, 53, 0.10);
          box-shadow:
            0 0 0 42px rgba(255, 255, 255, 0.16),
            0 0 0 84px rgba(255, 74, 53, 0.025);
          animation: skillsRingOrbit 16s ease-in-out infinite alternate;
        }

        @keyframes skillsBackgroundBreathe {
          from {
            transform: scale(1) translate3d(0, 0, 0);
          }
          to {
            transform: scale(1.025) translate3d(10px, -7px, 0);
          }
        }

        @keyframes skillsRingDrift {
          from {
            transform: translate3d(0, 0, 0) scale(0.96);
          }
          to {
            transform: translate3d(55px, 28px, 0) scale(1.06);
          }
        }

        @keyframes skillsRingOrbit {
          from {
            transform: translate3d(0, 0, 0) rotate(-4deg);
          }
          to {
            transform: translate3d(-45px, -28px, 0) rotate(8deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-ring-bg,
          .skills-ring-bg::before,
          .skills-ring-bg::after {
            animation: none;
          }
        }
      `}</style>
    </>
  );

  return (
    <>
      <section
        id="skills"
        className="py-20 md:py-28 border-b border-[#deded8] relative overflow-hidden"
      >
        <RingBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-start mb-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-red-50 border border-red-200 text-[#b82d20] text-xs font-mono font-semibold uppercase tracking-wider mb-4">
              <Cpu className="w-4 h-4 text-[#ff4a35]" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1b1b1b] tracking-tight leading-[1.1]">
              Skills & Analytics Arsenal
            </h2>
            <p className="text-[#686860] text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
              A focused toolkit for end-to-end data analysis - <strong>click any card</strong> to explore detailed information.
            </p>
            <div className="w-20 h-1.5 bg-gradient-to-r from-red-500 to-red-500 rounded-full mt-5" />
          </div>

          {/* Skills Grid - responsive columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {skillsData.map((skill) => (
              <div
                key={skill.id}
                onClick={() => openModal(skill)}
                className={`p-3 rounded-xl border ${theme.border} bg-white/90 hover:shadow-md transition-all duration-200 flex flex-col h-full cursor-pointer group hover:-translate-y-0.5 ${skill.highlight ? 'bg-[#fff7ed]/95' : ''}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-1 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <div className={`p-1 rounded shrink-0 ${theme.iconBg}`}>
                      {skill.icon}
                    </div>
                    <span className="font-medium text-xs sm:text-sm text-[#292927] truncate group-hover:text-[#cc3525] transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  {skill.highlight && (
                    <span className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-mono text-[#cc3525] font-semibold bg-red-50 px-1.5 py-0.5 rounded-full border border-red-200 shrink-0">
                      <Sparkles className="w-2.5 h-2.5" />
                      Core
                    </span>
                  )}
                </div>

                {/* Proficiency */}
                <div className="mt-1.5">
                  <div className="flex items-center justify-between text-[10px] text-[#85857e] mb-0.5">
                    <span className="font-mono">Proficiency</span>
                    <span className="font-bold text-[#292927]">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#eeeeea] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${theme.bar} rounded-full transition-all duration-1000`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="mt-2 text-[10px] sm:text-xs text-[#686860] leading-relaxed line-clamp-2 flex-1">
                  {skill.description}
                </p>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap gap-0.5">
                  {skill.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] sm:text-[9px] font-mono bg-[#eeeeea] text-[#686860] px-1.5 py-0.5 rounded-full border border-[#deded8]"
                    >
                      {tag}
                    </span>
                  ))}
                  {skill.tags.length > 2 && (
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-400 px-1">
                      +{skill.tags.length - 2}
                    </span>
                  )}
                </div>

                {/* Tap hint (mobile) */}
                <div className="mt-1.5 text-center text-[7px] font-mono text-red-400 opacity-0 group-hover:opacity-100 transition-opacity sm:hidden">
                  Tap to learn more
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Skill Modal */}
      <SkillModal skill={selectedSkill} isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};