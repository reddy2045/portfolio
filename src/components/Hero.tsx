import React, { useCallback } from 'react';
import {
  ArrowRight,
  FileText,
  Mail,
  Linkedin,
  Github,
  Mail as MailIcon,
} from 'lucide-react';

import { profileLinks, heroStats } from '../data/portfolioData';

// Fallback data (remove if you're sure imports always succeed)
const defaultProfileLinks = {
  resumeUrl: '/resume.pdf',
  linkedin: 'https://linkedin.com/in/yourprofile',
  github: 'https://github.com/yourprofile',
  email: 'your.email@example.com',
};
const defaultHeroStats = [
  { label: 'Projects', value: '10+' },
  { label: 'Data Models', value: '15' },
  { label: 'Years Experience', value: '2+' },
];

export const Hero: React.FC = () => {
  const links = profileLinks || defaultProfileLinks;
  const stats = heroStats || defaultHeroStats;

  const scrollToSection = useCallback((id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white data-grid-pattern border-b border-slate-200"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[250px] bg-cyan-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[200px] bg-teal-500/5 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Chip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wide uppercase shadow-xs mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
              </span>
              <span>Available for Data Analyst & Analytics Roles</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
              Turning Data Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700">
                Actionable Insights
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-slate-700 font-normal leading-relaxed mb-4">
              Hi, I'm <strong className="text-slate-900 font-bold">Reddy Ganesh</strong> — an aspiring{' '}
              <span className="text-emerald-700 font-semibold">Data Analyst</span> passionate about transforming raw
              data into meaningful insights, interactive dashboards, and data-driven solutions.
            </p>

            {/* Tech Stack Highlights */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-2xl">
              Specialized in end-to-end quantitative workflows using{' '}
              <span className="text-slate-900 font-semibold">Python</span>,{' '}
              <span className="text-slate-900 font-semibold">SQL</span>,{' '}
              <span className="text-slate-900 font-semibold">Excel</span>,{' '}
              <span className="text-slate-900 font-semibold">Power BI</span>,{' '}
              <span className="text-slate-900 font-semibold">Pandas</span>, and statistical{' '}
              <span className="text-slate-900 font-semibold">Data Visualization</span> to solve real-world analytical
              challenges.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('#projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-200 shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={links.resumeUrl}
                download="Reddy_Ganesh_Data_Analyst_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all duration-200 hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => scrollToSection('#contact')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-cyan-600" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200 w-full">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
                Connect Directly:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Reddy Ganesh LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-slate-300 transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Reddy Ganesh GitHub Profile"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-slate-300 transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${links.email}`}
                  aria-label="Email Reddy Ganesh"
                  className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-slate-300 transition-all duration-200"
                >
                  <MailIcon className="w-4 h-4" />
                </a>
              </div>

              {/* Tech Badges */}
              <div className="hidden sm:flex items-center gap-2 ml-auto">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono border border-slate-200 font-medium">
                  SQL
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono border border-slate-200 font-medium">
                  Python
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-mono border border-slate-200 font-medium">
                  Power BI
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Card with Profile Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6 overflow-hidden">
              <img
                src="/portfolio/75fed817-1773-44d9-9d52-b9c0f2361063.jpg"
                alt="Reddy Ganesh – Data Analytics Dashboard"
                className="w-full h-auto rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Quick Highlights Row – only stats, no duplicate image */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-16 pt-8 border-t border-slate-200">
          {stats.slice(0, 3).map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors"
            >
              <div className="text-xs font-mono uppercase text-slate-500 font-semibold tracking-wider mb-1">
                {item.label}
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 font-sans">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};