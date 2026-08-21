import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Download,
  Mail,
  Eye,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  FolderOpen,
  ExternalLink,
} from 'lucide-react';
import { profileLinks } from '../data/portfolioData';
import { ResumeModal } from './ResumeModal';

// Animation variants for container
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
  hover: {
    scale: 1.02,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

const buttonVariants = {
  idle: { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.2 } },
  tap: { scale: 0.95, transition: { duration: 0.1 } },
};

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [-4, 4, -4],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const Resume: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Google Drive folder containing the resume
  const driveFolderUrl =
    'https://drive.google.com/drive/u/0/folders/1rqFiqwctKuB1Nmg6et3bNirBkguURFAn';

  // Direct download link (you can replace with the actual file link if needed)
  const resumeDownloadUrl =
    'https://drive.google.com/uc?export=download&id=YOUR_FILE_ID';

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.section
      id="resume"
      className="relative py-16 md:py-24 bg-gradient-to-b from-slate-50/50 to-white border-b border-slate-200 overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/3 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Card */}
        <motion.div
          className="relative rounded-3xl bg-white/80 backdrop-blur-sm border border-slate-200/80 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-500"
          variants={cardVariants}
          whileHover="hover"
        >
          {/* Decorative Glow Rings */}
          <motion.div
            className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-400/10 to-teal-400/10 rounded-full blur-2xl"
            animate={floatVariants.animate}
            variants={floatVariants}
          />
          <motion.div
            className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-cyan-400/10 to-emerald-400/10 rounded-full blur-2xl"
            animate={{
              y: [0, -8, 0],
              transition: {
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1,
              },
            }}
          />

          <div className="relative z-10 max-w-4xl">
            {/* Animated Tag */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/70 text-emerald-800 text-xs font-mono font-semibold uppercase tracking-wider mb-6"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
            >
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              </motion.span>
              <span>Career & Recruitment</span>
            </motion.div>

            {/* Heading with Animated Gradient */}
            <motion.h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4"
              variants={itemVariants}
            >
              Ready to work with data and{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                turn insights into decisions
              </span>
              ?
            </motion.h2>

            {/* Subtext */}
            <motion.p
              className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed mb-8"
              variants={itemVariants}
            >
              I'm actively interested in{' '}
              <strong className="text-slate-900 font-semibold">Data Analyst</strong> and{' '}
              <strong className="text-slate-900 font-semibold">Analytics Engineer</strong>{' '}
              opportunities. Feel free to inspect my verified skill profile, project pipelines,
              or download my comprehensive resume for review.
            </motion.p>

            {/* Key Checklist Badges */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 text-xs font-mono text-slate-700"
              variants={itemVariants}
            >
              {[
                { text: 'Python & SQL Proficient', color: 'emerald' },
                { text: 'Power BI Dashboard Builder', color: 'cyan' },
                { text: 'Fintech Internship Experience', color: 'teal' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50/80 border border-slate-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-sm"
                  whileHover={{ scale: 1.02, x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <CheckCircle2 className={`w-4 h-4 text-${item.color}-600 shrink-0`} />
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4"
              variants={itemVariants}
            >
              {/* Download from Google Drive */}
              <motion.a
                href={driveFolderUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 relative overflow-hidden group"
                variants={buttonVariants}
                initial="idle"
                whileHover="hover"
                whileTap="tap"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                {/* Animated Shine Effect */}
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  animate={{
                    x: isHovered ? ['0%', '100%'] : '-100%',
                  }}
                  transition={{
                    duration: 0.6,
                    ease: 'easeInOut',
                  }}
                />
                <motion.span
                  animate={isHovered ? { rotate: 15 } : { rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FolderOpen className="w-4 h-4" />
                </motion.span>
                <span>Browse Resume Folder</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-70" />
              </motion.a>

              {/* Preview ATS Summary */}
              <motion.button
                onClick={() => setIsResumeModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                variants={buttonVariants}
                initial="idle"
                whileHover="hover"
                whileTap="tap"
              >
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Eye className="w-4 h-4 text-cyan-600" />
                </motion.span>
                <span>Preview ATS Summary</span>
              </motion.button>

              {/* Contact Me */}
              <motion.button
                onClick={scrollToContact}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all duration-300 group"
                variants={buttonVariants}
                initial="idle"
                whileHover="hover"
                whileTap="tap"
              >
                <Mail className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
                <span>Contact Me</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
              </motion.button>
            </motion.div>

            {/* Trust Badge */}
            <motion.div
              className="mt-8 flex items-center gap-2 text-xs text-slate-500 font-mono"
              variants={itemVariants}
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>All credentials verified • Resume hosted on Google Drive</span>
              <motion.span
                className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Interactive ATS Resume Snapshot Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </motion.section>
  );
};