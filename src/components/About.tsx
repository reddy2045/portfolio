import React from 'react';
import {
  User,
  Brain,
  Award,
  CheckCircle2,
  Database,
  BarChart3,
  FileSearch,
  TrendingUp,
  PieChart,
  Code,
  GitBranch,
} from 'lucide-react';

// ---------- Data ----------
const coreCompetencies = [
  {
    icon: Database,
    title: 'Data Wrangling',
    desc: 'Cleaning, transforming, and joining messy datasets using Pandas, SQL, and Power Query.',
  },
  {
    icon: BarChart3,
    title: 'Visual Storytelling',
    desc: 'Designing interactive dashboards in Power BI and Tableau that drive business decisions.',
  },
  {
    icon: FileSearch,
    title: 'Exploratory Analysis',
    desc: 'Uncovering patterns, outliers, and trends through statistical summaries and visualisation.',
  },
  {
    icon: TrendingUp,
    title: 'Business Acumen',
    desc: 'Translating quantitative findings into actionable insights for non‑technical stakeholders.',
  },
];

const aboutStats = [
  {
    id: 'grad-year',
    title: 'Graduation Year',
    value: '2027',
    description: 'B.Tech in Computer Science & Engineering',
  },
  {
    id: 'experience',
    title: 'Industry Experience',
    value: '2 months',
    description: 'Data Analytics Intern at Bluestock Fintech',
  },
  {
    id: 'projects',
    title: 'Projects Delivered',
    value: '6+',
    description: 'End‑to‑end data solutions across finance, retail, and healthcare.',
  },
  {
    id: 'tools',
    title: 'Core Stack',
    value: '5+',
    description: 'Python, SQL, Power BI, Excel, Pandas, NumPy',
  },
];

// ---------- Component ----------
export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-12 md:py-20 bg-white border-b border-slate-200 relative overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-semibold uppercase tracking-wider mb-3">
            <User className="w-4 h-4 text-emerald-600" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            About Me
          </h2>
          <div className="w-14 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-2.5" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Left: Bio Narrative */}
          <div className="lg:col-span-7 space-y-4 md:space-y-5 text-slate-700 leading-relaxed">
            <div className="p-4 sm:p-5 md:p-6 rounded-2xl bg-slate-50/80 border border-slate-200 shadow-xs hover:shadow-sm transition-shadow duration-200">
              <p className="text-sm sm:text-base md:text-lg text-slate-900 font-medium leading-relaxed mb-2.5">
                I am a <strong className="text-slate-900 font-bold">Computer Science and Engineering</strong> student (graduating in 2027) with a dedicated focus on{' '}
                <span className="text-emerald-700 font-semibold">Data Analytics</span> and{' '}
                <span className="text-teal-700 font-semibold">Analytics Engineering</span>.
              </p>

              <p className="mb-2.5 text-sm sm:text-base text-slate-700">
                My passion lies at the intersection of data engineering, quantitative analysis, and visual storytelling. I specialize in taking raw, unstructured, or distributed records and engineering reliable pipelines using <strong className="text-slate-900 font-semibold">Python (Pandas, NumPy)</strong> and <strong className="text-slate-900 font-semibold">SQL</strong>, followed by deploying decision‑grade reporting systems with <strong className="text-slate-900 font-semibold">Power BI</strong> and <strong className="text-slate-900 font-semibold">Advanced Excel</strong>.
              </p>

              <p className="text-sm sm:text-base text-slate-700">
                Having gained hands‑on experience as a Data Analytics Intern at <em className="text-slate-900 font-medium">Bluestock Fintech</em>, I have worked with real‑world financial datasets, executing exploratory data analysis, refining data hygiene, and creating multi‑dimensional dashboards that simplify complex metrics for key stakeholders.
              </p>
            </div>

            {/* Core Analytical Strengths */}
            <div>
              <h3 className="text-sm md:text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Brain className="w-5 h-5 text-emerald-600" />
                <span>Analytical Approach & Strengths</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreCompetencies.map((comp, idx) => {
                  const Icon = comp.icon;
                  return (
                    <div
                      key={idx}
                      className="group p-3 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-sm transition-all duration-200"
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100 group-hover:bg-emerald-100 transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-slate-900">{comp.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{comp.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Key Stats & Focus Indicators */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm md:text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-600" />
              <span>Core Profile Highlights</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {aboutStats.map((stat) => (
                <div
                  key={stat.id}
                  className="group p-3 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-sm transition-all duration-200"
                >
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      {stat.title}
                    </span>
                    <span className="text-base sm:text-lg font-bold font-mono text-emerald-700 group-hover:text-emerald-600 transition-colors">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{stat.description}</p>
                </div>
              ))}
            </div>

            {/* Quick Readiness Checklist */}
            <div className="p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-200 transition-colors">
              <h4 className="text-[10px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Candidate Profile Highlights:
              </h4>
              <ul className="space-y-1.5 text-[11px] sm:text-xs text-slate-700 font-mono">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Strong foundation in CS principles & Algorithms</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Practical experience with Python, SQL, & Power BI</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Comfortable working with large tabular datasets</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Driven by data hygiene, validation & reproducibility</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};