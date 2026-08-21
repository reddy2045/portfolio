import React, { useState, useCallback, useEffect } from 'react';
import {
  Cpu,
  Database,
  BarChart2,
  Code,
  PieChart,
  Terminal,
  Sparkles,
  CheckCircle2,
  Award,
  Gauge,
  Zap,
  X,
  BookOpen,
  Tag,
  ChevronRight,
} from 'lucide-react';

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
  // Lock body scroll when modal opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    // Cleanup: always restore on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !skill) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="sticky top-3 float-right z-10 mr-3 p-1.5 rounded-full bg-white/90 hover:bg-slate-100 border border-slate-200 transition-all hover:scale-105"
          aria-label="Close modal"
        >
          <X className="w-4 h-4 text-slate-600" />
        </button>

        <div className="px-5 pb-5 pt-2">
          {/* Header */}
          <div className="p-4 mb-4 -mx-5 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-slate-200/50">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white shadow-sm border border-emerald-100 text-emerald-600">
                {skill.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 id="modal-title" className="text-lg font-bold text-slate-900 truncate">
                  {skill.name}
                </h3>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {skill.category}
                  </span>
                  {skill.highlight && (
                    <span className="flex items-center gap-0.5 text-[9px] font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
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
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span className="font-mono font-semibold">Proficiency</span>
                <span className="font-bold text-slate-800">{skill.proficiency}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                Description
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">{skill.description}</p>
            </div>

            {/* Tags */}
            <div>
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-cyan-500" />
                Technologies & Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-3 border-t border-slate-200 flex justify-end">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <span>Close</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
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

  const totalSkills = skillsData.length;
  const avgProficiency = Math.round(
    skillsData.reduce((acc, s) => acc + s.proficiency, 0) / totalSkills
  );

  const theme = {
    border: 'border-emerald-300 hover:border-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    bar: 'bg-emerald-600',
    iconBg: 'bg-emerald-100 text-emerald-700',
  };

  return (
    <>
      <section
        id="skills"
        className="py-20 md:py-28 bg-gradient-to-b from-slate-50/90 to-white border-b border-slate-200 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5Y2EzYWYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col items-start mb-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-xs font-mono font-semibold uppercase tracking-wider mb-4">
              <Cpu className="w-4 h-4 text-cyan-600" />
              <span>Technical Capabilities</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
              Skills & Analytics Arsenal
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3 max-w-3xl leading-relaxed">
              A focused toolkit for end‑to‑end data analysis — <strong>click any card</strong> to explore detailed information.
            </p>
            <div className="w-20 h-1.5 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full mt-5" />
          </div>

          {/* Quick Stats Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <div>
                <div className="text-[10px] font-mono text-slate-500">Total</div>
                <div className="text-lg font-bold text-slate-900">{totalSkills}</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center gap-2">
              <Award className="w-5 h-5 text-cyan-500" />
              <div>
                <div className="text-[10px] font-mono text-slate-500">Core</div>
                <div className="text-lg font-bold text-slate-900">
                  {skillsData.filter((s) => s.highlight).length}
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center gap-2">
              <Gauge className="w-5 h-5 text-purple-500" />
              <div>
                <div className="text-[10px] font-mono text-slate-500">Avg. Prof.</div>
                <div className="text-lg font-bold text-slate-900">{avgProficiency}%</div>
              </div>
            </div>
          </div>

          {/* Skills Grid – responsive columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {skillsData.map((skill) => (
              <div
                key={skill.id}
                onClick={() => openModal(skill)}
                className="p-3 rounded-xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all duration-200 flex flex-col h-full cursor-pointer group hover:-translate-y-0.5"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-1 gap-1">
                  <div className="flex items-center gap-1.5 min-w-0 flex-1">
                    <div className={`p-1 rounded shrink-0 ${theme.iconBg}`}>
                      {skill.icon}
                    </div>
                    <span className="font-medium text-xs sm:text-sm text-slate-800 truncate group-hover:text-emerald-700 transition-colors">
                      {skill.name}
                    </span>
                  </div>
                  {skill.highlight && (
                    <span className="hidden sm:inline-flex items-center gap-0.5 text-[9px] font-mono text-emerald-700 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200 shrink-0">
                      <Sparkles className="w-2.5 h-2.5" />
                      Core
                    </span>
                  )}
                </div>

                {/* Proficiency */}
                <div className="mt-1.5">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mb-0.5">
                    <span className="font-mono">Proficiency</span>
                    <span className="font-bold text-slate-800">{skill.proficiency}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${theme.bar} rounded-full transition-all duration-1000`}
                      style={{ width: `${skill.proficiency}%` }}
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="mt-2 text-[10px] sm:text-xs text-slate-600 leading-relaxed line-clamp-2 flex-1">
                  {skill.description}
                </p>

                {/* Tags */}
                <div className="mt-2 flex flex-wrap gap-0.5">
                  {skill.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] sm:text-[9px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-full border border-slate-200"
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
                <div className="mt-1.5 text-center text-[7px] font-mono text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity sm:hidden">
                  Tap to learn more →
                </div>
              </div>
            ))}
          </div>

          {/* Workflow Pipeline (restored) */}
          <div className="mt-16 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-600" />
              <span>End-to-End Data Workflow Cycle</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { step: '01', title: 'Ingest & Extract', desc: 'SQL, APIs, CSVs' },
                { step: '02', title: 'Clean & Transform', desc: 'Pandas, Power Query' },
                { step: '03', title: 'Analyze & Model', desc: 'Statistics, DAX' },
                { step: '04', title: 'Visualize & Deliver', desc: 'Power BI, Tableau, Matplotlib' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-colors text-center"
                >
                  <div className="text-xs font-mono text-emerald-700 font-bold">{item.step}</div>
                  <div className="text-sm font-medium text-slate-800">{item.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skill Modal */}
      <SkillModal skill={selectedSkill} isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};