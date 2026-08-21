import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, FileText, ArrowRight, Eye, Download, ChevronDown, Sparkles } from 'lucide-react';
import { profileLinks } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onOpenResumeModal?: () => void;
}

// ===== Animation Variants =====
const containerVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const logoVariants = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.03, 1],
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: -5 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3, ease: 'easeOut' },
  }),
  hover: { scale: 1.05, color: '#10b981' },
};

const mobileDrawerVariants = {
  hidden: { opacity: 0, x: '100%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', damping: 25, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    x: '100%',
    transition: { type: 'spring', damping: 25, stiffness: 300 },
  },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -10, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', damping: 20, stiffness: 300 },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.95,
    transition: { duration: 0.15 },
  },
};

const menuIconVariants = {
  closed: { rotate: 0 },
  open: { rotate: 90 },
};

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOpenResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeDropdownOpen, setResumeDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#resume-dropdown')) {
        setResumeDropdownOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Analytics', href: '#analytics' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Resume', href: '#resume' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setResumeDropdownOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDownload = () => {
    // Open the Google Drive folder in a new tab
    window.open(profileLinks.resumeUrl, '_blank');
    setResumeDropdownOpen(false);
  };

  const handlePreview = () => {
    if (onOpenResumeModal) {
      onOpenResumeModal();
      setResumeDropdownOpen(false);
    }
  };

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm py-3'
          : 'bg-transparent py-4'
      }`}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Subtle moving background accent */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="absolute -top-20 -right-20 w-60 h-60 bg-emerald-500/5 rounded-full blur-2xl"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-60 h-60 bg-cyan-500/5 rounded-full blur-2xl"
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 20, -10, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex items-center justify-between">
          {/* Logo with gentle float */}
          <motion.a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg"
            id="navbar-brand-logo"
            variants={logoVariants}
            initial="initial"
            animate="animate"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 p-[1.5px] shadow-sm shadow-emerald-500/20 group-hover:shadow-emerald-500/30 transition-all duration-300">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center font-mono font-bold text-sm tracking-wider text-emerald-700 group-hover:text-emerald-800 transition-colors">
                RG
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg text-slate-900 tracking-tight flex items-center gap-1.5">
                Reddy Ganesh
                <motion.span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </span>
              <span className="text-xs text-slate-500 font-mono tracking-normal -mt-0.5 hidden sm:block">
                Data Analyst / Analytics Engineer
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation Links with staggered entrance */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.slice(0, 8).map((item, index) => {
              const sectionId = item.href.substring(1);
              const isActive = activeSection === sectionId;
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  id={`nav-link-${sectionId}`}
                  custom={index}
                  variants={linkVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-emerald-700 bg-emerald-50 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.name}
                </motion.a>
              );
            })}
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              id="nav-link-contact"
              custom={8}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                activeSection === 'contact'
                  ? 'text-emerald-700 bg-emerald-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Contact
            </motion.a>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Resume Dropdown */}
            <div className="relative" id="resume-dropdown">
              <motion.button
                onClick={() => setResumeDropdownOpen(!resumeDropdownOpen)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-all duration-200 shadow-xs group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <FileText className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                <span>Resume</span>
                <motion.span
                  animate={{ rotate: resumeDropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-3.5 h-3.5" />
                </motion.span>
                <span className="ml-1 text-[9px] font-mono bg-emerald-200 text-emerald-800 px-1.5 py-0.5 rounded-full">
                  PDF
                </span>
              </motion.button>

              <AnimatePresence>
                {resumeDropdownOpen && (
                  <motion.div
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl border border-slate-200 shadow-lg py-1.5 z-20 origin-top-right"
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <button
                      onClick={handleDownload}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors rounded-t-xl"
                    >
                      <Download className="w-4 h-4 text-emerald-600" />
                      <span>Download PDF</span>
                      <span className="ml-auto text-[9px] text-slate-400 font-mono">.pdf</span>
                    </button>
                    {onOpenResumeModal && (
                      <button
                        onClick={handlePreview}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors rounded-b-xl border-t border-slate-100"
                      >
                        <Eye className="w-4 h-4 text-cyan-600" />
                        <span>Preview ATS Summary</span>
                        <Sparkles className="w-3 h-3 text-amber-400 ml-auto" />
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Get In Touch */}
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              id="navbar-connect-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-200 shadow-sm shadow-emerald-600/20 hover:shadow-emerald-600/30 hover:-translate-y-0.5"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Mobile: Hamburger with morph animation */}
          <div className="flex sm:hidden items-center gap-2">
            <motion.a
              href={profileLinks.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-emerald-700 hover:bg-slate-100 rounded-lg border border-emerald-200"
              title="View Resume Folder"
              id="mobile-nav-resume-icon"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FileText className="w-4 h-4" />
            </motion.a>
            <motion.button
              onClick={toggleMobileMenu}
              type="button"
              id="navbar-mobile-toggle-btn"
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Toggle navigation menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                variants={menuIconVariants}
                animate={mobileMenuOpen ? 'open' : 'closed'}
                transition={{ duration: 0.3 }}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer with smooth slide-in */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="navbar-mobile-drawer"
            className="lg:hidden fixed inset-x-0 top-[61px] bg-white/98 backdrop-blur-xl border-b border-slate-200 px-4 py-6 shadow-xl"
            variants={mobileDrawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="grid grid-cols-2 gap-2 mb-6">
              {navItems.map((item) => {
                const sectionId = item.href.substring(1);
                const isActive = activeSection === sectionId;
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    id={`mobile-link-${sectionId}`}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-emerald-700 bg-emerald-50 font-semibold border border-emerald-200'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * navItems.indexOf(item) }}
                  >
                    {item.name}
                  </motion.a>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-200">
              <motion.a
                href={profileLinks.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 flex items-center justify-center gap-2"
                id="mobile-drawer-download-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FileText className="w-4 h-4" />
                <span>View Resume Folder</span>
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2"
                id="mobile-drawer-contact-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Contact Me</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};