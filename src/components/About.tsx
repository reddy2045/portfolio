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
    desc: 'Translating quantitative findings into actionable insights for non-technical stakeholders.',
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
    description: 'End-to-end data solutions across finance, retail, and healthcare.',
  },
  {
    id: 'tools',
    title: 'Core Stack',
    value: '5+',
    description: 'Python, SQL, Power BI, Excel, Pandas, NumPy',
  },
];

function AnimatedBackground() {
  return (
    <>
      <div className="about-animated-bg" aria-hidden="true">
        <div className="about-glass-circle about-circle-one" />
        <div className="about-glass-circle about-circle-two" />
        <div className="about-glass-circle about-circle-three" />
        <div className="about-glass-circle about-circle-four" />
      </div>
      <style>{`
        .about-animated-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          background: #f7f7f4;
        }

        .about-glass-circle {
          position: absolute;
          border-radius: 50%;
          background:
            radial-gradient(
              circle at 30% 25%,
              #ffffff 0%,
              #fff4f1 25%,
              #ffd2c8 55%,
              #ff4a35 75%,
              #ffffff 100%
            );
          border: 1px solid rgba(255, 74, 53, 0.16);
          box-shadow:
            inset -15px -15px 35px rgba(255, 74, 53, 0.10),
            inset 10px 10px 25px rgba(255,255,255,0.9),
            0 15px 45px rgba(255, 74, 53, 0.08);
          opacity: 0.42;
        }

        .about-circle-one {
          width: 350px;
          height: 350px;
          top: 5%;
          left: -100px;
          animation: aboutFloatOne 12s ease-in-out infinite;
        }

        .about-circle-two {
          width: 420px;
          height: 420px;
          top: 25%;
          right: -120px;
          animation: aboutFloatTwo 15s ease-in-out infinite;
        }

        .about-circle-three {
          width: 280px;
          height: 280px;
          bottom: 5%;
          left: 20%;
          animation: aboutFloatThree 18s ease-in-out infinite;
        }

        .about-circle-four {
          width: 200px;
          height: 200px;
          top: 60%;
          left: 55%;
          animation: aboutFloatOne 20s ease-in-out infinite reverse;
        }

        @keyframes aboutFloatOne {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -35px); }
        }

        @keyframes aboutFloatTwo {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-35px, 25px); }
        }

        @keyframes aboutFloatThree {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-45px); }
        }

        .about-slide-in {
          opacity: 0;
          animation: aboutSlideFromLeft 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes aboutSlideFromLeft {
          from {
            opacity: 0;
            transform: translateX(-44px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .about-glass-circle,
          .about-slide-in {
            animation: none;
          }

          .about-slide-in {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </>
  );
}

// ---------- Component ----------
export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-12 md:py-20 bg-[#f7f7f4] border-b border-[#deded8] relative overflow-hidden"
    >
      <AnimatedBackground />
      {/* Subtle background accent */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-red-500/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-8 md:mb-10">
          <div className="about-slide-in inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-50 border border-red-200 text-[#b82d20] text-[11px] font-mono font-semibold uppercase tracking-wider mb-3">
            <User className="w-4 h-4 text-[#ff4a35]" />
            <span>Profile Overview</span>
          </div>
          <h2 className="about-slide-in text-2xl sm:text-3xl md:text-4xl font-bold text-[#1b1b1b] tracking-tight" style={{ animationDelay: '100ms' }}>
            About Me
          </h2>
          <div className="about-slide-in w-14 h-1 bg-gradient-to-r from-red-500 to-red-500 rounded-full mt-2.5" style={{ animationDelay: '180ms' }} />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
          {/* Left: Bio Narrative */}
          <div className="lg:col-span-7 space-y-4 md:space-y-5 text-[#464640] leading-relaxed">
            <div className="about-slide-in p-4 sm:p-5 md:p-6 rounded-2xl bg-[#f7f7f4]/80 border border-[#deded8] shadow-xs hover:shadow-sm transition-shadow duration-200" style={{ animationDelay: '220ms' }}>
              <p className="text-sm sm:text-base md:text-lg text-[#1b1b1b] font-medium leading-relaxed mb-2.5">
                I am a passionate <strong className="text-[#1b1b1b] font-bold">Computer Science and Engineering</strong> student graduating in 2027, driven by <span className="text-[#cc3525] font-semibold">technology, innovation, and continuous learning</span>.
              </p>

              <p className="mb-2.5 text-sm sm:text-base text-[#464640]">
                I have a strong interest in <strong className="text-[#1b1b1b] font-semibold">Software Engineering, Python Development, Full-Stack Development, Data Analytics, and Artificial Intelligence</strong>. I enjoy transforming creative ideas into practical, efficient, and user-friendly software solutions using <strong className="text-[#1b1b1b] font-semibold">Python, SQL, JavaScript, HTML, CSS, Django, Pandas, and NumPy</strong>.
              </p>

              <p className="text-sm sm:text-base text-[#464640]">
                Through internships at <em className="text-[#1b1b1b] font-medium">Bluestock Fintech, ElevanceSkills, CSC India, and Metacourses</em>, I gained practical experience in data processing, exploratory analysis, dashboard development, and software application development. I am focused on emerging technologies, efficient code, creative problem-solving, and adapting to new tools and industry trends to create meaningful real-world solutions.
              </p>
            </div>

            {/* Core Analytical Strengths */}
            <div>
              <h3 className="about-slide-in text-sm md:text-base font-bold text-[#1b1b1b] mb-3 flex items-center gap-2" style={{ animationDelay: '320ms' }}>
                <Brain className="w-5 h-5 text-[#ff4a35]" />
                <span>Analytical Approach & Strengths</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {coreCompetencies.map((comp, idx) => {
                  const Icon = comp.icon;
                  return (
                    <div
                      key={idx}
                      className="about-slide-in group p-3 rounded-xl bg-white border border-[#deded8] hover:border-red-300 hover:shadow-sm transition-all duration-200"
                      style={{ animationDelay: `${380 + idx * 90}ms` }}
                    >
                      <div className="flex items-start gap-2.5">
                        <div className="p-1.5 rounded-lg bg-red-50 text-[#cc3525] border border-red-100 group-hover:bg-red-100 transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#1b1b1b]">{comp.title}</h4>
                          <p className="text-xs text-[#686860] leading-relaxed mt-0.5">{comp.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Key Stats & Focus Indicators */}
          <div className="hidden md:block lg:col-span-5 space-y-4">
            <h3 className="about-slide-in text-sm md:text-base font-bold text-[#1b1b1b] mb-3 flex items-center gap-2" style={{ animationDelay: '320ms' }}>
              <Award className="w-5 h-5 text-[#ff4a35]" />
              <span>Core Profile Highlights</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {aboutStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="about-slide-in group p-3 sm:p-4 rounded-xl bg-white border border-[#deded8] hover:border-red-300 hover:shadow-sm transition-all duration-200"
                  style={{ animationDelay: `${380 + idx * 90}ms` }}
                >
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#85857e] font-semibold">
                      {stat.title}
                    </span>
                    <span className="text-base sm:text-lg font-bold font-mono text-[#cc3525] group-hover:text-[#ff4a35] transition-colors">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[#686860] leading-relaxed">{stat.description}</p>
                </div>
              ))}
            </div>

            {/* Quick Readiness Checklist */}
            <div className="about-slide-in p-3 sm:p-4 rounded-xl bg-[#f7f7f4] border border-[#deded8] hover:border-red-200 transition-colors" style={{ animationDelay: '760ms' }}>
              <h4 className="text-[10px] font-mono font-semibold text-[#464640] uppercase tracking-wider mb-2">
                Candidate Profile Highlights:
              </h4>
              <ul className="space-y-1.5 text-[11px] sm:text-xs text-[#464640] font-mono">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4a35] shrink-0 mt-0.5" />
                  <span>Strong foundation in CS principles & Algorithms</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4a35] shrink-0 mt-0.5" />
                  <span>Practical experience with Python, SQL, & Power BI</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4a35] shrink-0 mt-0.5" />
                  <span>Comfortable working with large tabular datasets</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#ff4a35] shrink-0 mt-0.5" />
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