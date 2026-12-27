import React from 'react';
import {
  Linkedin,
  Github,
  Mail,
  ArrowUp,
  BarChart3,
  Heart,
  FileText,
} from 'lucide-react';
import { profileLinks } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#1b1b1b] text-[#d6d6d0] border-t border-[#343431] py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-[#343431]">
          {/* Brand and Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#ff4a35]/10 border border-[#ff4a35]/40 flex items-center justify-center font-mono font-bold text-xs text-[#ff6b5d]">
                RG
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {profileLinks.name}
              </span>
            </div>
            <p className="text-xs font-mono text-[#ff6b5d] mb-1">
              Data Analyst | Analytics & Technology
            </p>
            <p className="text-xs text-[#b8b8b1] max-w-sm">
              Transforming complex datasets into clear, actionable business intelligence with Python, SQL, and Power BI.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-medium text-[#d6d6d0]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#ff6b5d] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Icons & Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={profileLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="p-2 rounded-xl bg-[#292927] text-[#d6d6d0] hover:text-[#ff6b5d] border border-[#454540] hover:border-[#ff4a35]/50 shadow-sm transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={profileLinks.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="p-2 rounded-xl bg-[#292927] text-[#d6d6d0] hover:text-[#ff6b5d] border border-[#454540] hover:border-[#ff4a35]/50 shadow-sm transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${profileLinks.email}`}
              aria-label="Email Reddy Ganesh"
              className="p-2 rounded-xl bg-[#292927] text-[#d6d6d0] hover:text-[#ff6b5d] border border-[#454540] hover:border-[#ff4a35]/50 shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              id="footer-back-to-top-btn"
              className="p-2 rounded-xl bg-[#ff4a35] hover:bg-[#cc3525] text-white border border-[#ff4a35] shadow-sm transition-colors ml-2"
              title="Back to top"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9e9e96] font-mono gap-4">
          <div>
            © 2026 {profileLinks.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5 text-[#9e9e96]">
            <span>Built with React, TypeScript & Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
