import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  CheckCircle2,
  BookOpen,
  Sparkles,
  MapPin,
  Building,
  Zap,
  Star,
  Compass,
} from 'lucide-react';

// ---------- Data (unchanged) ----------
interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  grade: number;
  gradeLabel: string;
  gradeMax: number;
  status: string;
  field?: string;
  highlights: string[];
  coursework: string[];
  color: string;
  accentColor: string;
  icon: React.ReactNode;
}

const educationData: Education[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science',
    institution: 'Andhra University',
    location: 'Visakhapatnam, AP',
    startYear: '2023',
    endYear: '2027',
    grade: 80,
    gradeLabel: 'Percentage',
    gradeMax: 100,
    status: 'Pursuing',
    field: 'Computer Science & Engineering',
    highlights: [
      'Data Structures, Algorithms, DBMS, Software Engineering',
      'Active in hackathons and coding competitions',
      'Strong foundation in mathematics & statistics',
    ],
    coursework: ['DSA', 'DBMS', 'Operating Systems', 'OOP', 'Computer Networks', 'ML Fundamentals'],
    color: 'from-teal-400 to-emerald-400',
    accentColor: 'teal',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (MPC)',
    institution: 'APR Junior College',
    location: 'Gyarampalli, AP',
    startYear: '2020',
    endYear: '2022',
    grade: 78,
    gradeLabel: 'Percentage',
    gradeMax: 100,
    status: 'Completed',
    field: 'Mathematics, Physics, Chemistry',
    highlights: [
      'Specialized in Mathematics, Physics & Chemistry',
      'Developed analytical and logical reasoning skills',
      'Prepared for engineering entrance exams',
    ],
    coursework: ['Mathematics', 'Physics', 'Chemistry', 'English'],
    color: 'from-cyan-400 to-teal-400',
    accentColor: 'cyan',
    icon: <Zap className="w-5 h-5" />,
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate',
    institution: 'APRS Gyarampalli',
    location: 'Gyarampalli, AP',
    startYear: '2015',
    endYear: '2020',
    grade: 9.3,
    gradeLabel: 'CGPA',
    gradeMax: 10,
    status: 'Completed',
    field: 'General',
    highlights: [
      'Consistent academic performance with high CGPA',
      'Active in extracurricular activities',
      'Strong foundation in core subjects',
    ],
    coursework: ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi'],
    color: 'from-emerald-400 to-teal-400',
    accentColor: 'emerald',
    icon: <Star className="w-5 h-5" />,
  },
];

// ---------- Animation Variants (unchanged) ----------
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.94, rotateY: -2 },
  visible: {
    opacity: 1,
    scale: 1,
    rotateY: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
  hover: {
    scale: 1.02,
    y: -4,
    transition: { duration: 0.25, ease: 'easeOut' },
  },
};

const floatVariants = {
  initial: { y: 0 },
  animate: {
    y: [-3, 3, -3],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const pulseVariants = {
  initial: { scale: 1, opacity: 0.6 },
  animate: {
    scale: [1, 1.08, 1],
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ---------- Circular Progress (unchanged) ----------
const CircularProgress: React.FC<{ value: number; max: number; label: string; color: string }> = ({
  value,
  max,
  label,
  color,
}) => {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const percent = (value / max) * 100;
  const offset = circumference - (percent / 100) * circumference;
  const gradientId = `grad-${label.replace(/\s/g, '')}`;

  return (
    <motion.div
      className="flex flex-col items-center"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
    >
      <div className="relative">
        <svg className="w-16 h-16 transform -rotate-90">
          <circle cx="32" cy="32" r={radius} stroke="#f1f5f9" strokeWidth="4" fill="none" />
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            stroke={`url(#${gradientId})`}
            strokeWidth="4"
            strokeDasharray={circumference}
            strokeDashoffset={circumference}
            strokeLinecap="round"
            fill="none"
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
          />
        </svg>
        <svg className="absolute w-0 h-0">
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color.split(' ')[0]?.replace('from-', '') || '#14b8a6'} />
              <stop offset="100%" stopColor={color.split(' ')[1]?.replace('to-', '') || '#10b981'} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-extrabold text-slate-800">
            {value}{max === 100 ? '%' : ''}
          </span>
        </div>
      </div>
      <span className="text-[8px] font-mono text-slate-500 uppercase mt-1 tracking-wider">{label}</span>
    </motion.div>
  );
};

// ---------- Main Component ----------
export const Education: React.FC = () => {
  const getStatusColor = (status: string, accent: string) => {
    if (status === 'Pursuing') {
      return `bg-${accent}-50 text-${accent}-700 border-${accent}-200`;
    }
    return 'bg-slate-100 text-slate-600 border-slate-200';
  };

  return (
    <motion.section
      id="education"
      className="relative overflow-hidden"
      style={{ scrollMarginTop: '72px' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={containerVariants}
    >
      {/* ===== Background with animated accents ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-teal-50/30" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-[400px] h-[400px] bg-gradient-to-br from-teal-200/20 to-emerald-200/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 60, 0], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-gradient-to-tr from-cyan-200/20 to-teal-200/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], rotate: [0, -45, 0], x: [0, -30, 0], y: [0, 30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear', delay: 2 }}
        />
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-gradient-to-r from-teal-300/30 to-emerald-300/30"
            style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
            animate={{ y: [0, -15, 0], x: [0, 8, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10 sm:py-14">
        {/* ===== Header (tighter spacing) ===== */}
        <motion.div className="flex flex-col items-start mb-8" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-teal-50/80 to-emerald-50/80 backdrop-blur-sm border border-teal-200/30 text-teal-800 text-[10px] font-mono font-semibold uppercase tracking-wider"
            whileHover={{ scale: 1.03 }}
          >
            <motion.span animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <GraduationCap className="w-3.5 h-3.5 text-teal-500" />
            </motion.span>
            <span>Academic Journey</span>
          </motion.div>
          <motion.h2
            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-2"
            variants={itemVariants}
          >
            <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">
              Education
            </span>
          </motion.h2>
          <motion.p
            className="text-slate-600 text-sm sm:text-base mt-1.5 max-w-2xl leading-relaxed"
            variants={itemVariants}
          >
            Formal education built on a strong foundation in computing, data systems, and analytical reasoning.
          </motion.p>
          <motion.div className="w-16 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 rounded-full mt-3" variants={itemVariants} />
        </motion.div>

        {/* ===== Desktop: Horizontal Timeline (reduced gaps) ===== */}
        <div className="hidden md:block relative">
          <div className="absolute left-0 right-0 top-16 h-0.5 bg-gradient-to-r from-teal-200/50 via-emerald-200/50 to-cyan-200/50" />

          <div className="grid grid-cols-3 gap-4 relative">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                className="relative"
                variants={cardVariants}
                whileHover="hover"
                custom={index}
              >
                <div className="relative">
                  {/* Year marker - moved closer to card */}
                  <motion.div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                  >
                    <span
                      className={`text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-gradient-to-r ${edu.color} text-white shadow-md shadow-${edu.accentColor}-500/20`}
                    >
                      {edu.startYear} – {edu.endYear}
                    </span>
                  </motion.div>

                  {/* Card - reduced top margin */}
                  <motion.div
                    className="mt-10 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-md hover:shadow-xl transition-all duration-400 group relative overflow-hidden"
                    whileHover={{
                      borderColor: 'rgba(20, 184, 166, 0.3)',
                      boxShadow: '0 20px 40px -12px rgba(0,0,0,0.12)',
                    }}
                  >
                    <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${edu.color}`} />
                    <motion.div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-5 transition-opacity duration-400`} />

                    <div className="flex items-center justify-between mb-2 relative z-10">
                      <motion.span
                        className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full border ${getStatusColor(edu.status, edu.accentColor)}`}
                        whileHover={{ scale: 1.05 }}
                      >
                        {edu.status}
                      </motion.span>
                      {edu.status === 'Pursuing' && (
                        <motion.div animate={pulseVariants.animate} variants={pulseVariants} initial="initial">
                          <Sparkles className="w-3.5 h-3.5 text-teal-500" />
                        </motion.div>
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-teal-600 transition-colors leading-tight relative z-10">
                      {edu.degree}
                    </h3>
                    <div className="text-xs font-medium text-slate-700 mt-0.5 flex items-center gap-1 relative z-10">
                      <Building className="w-3 h-3 text-teal-400" />
                      {edu.institution}
                    </div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 relative z-10">
                      <MapPin className="w-2.5 h-2.5" />
                      {edu.location}
                    </div>

                    <div className="flex justify-center my-2 relative z-10">
                      <CircularProgress value={edu.grade} max={edu.gradeMax} label={edu.gradeLabel} color={edu.color} />
                    </div>

                    <div className="mb-2 relative z-10">
                      <h4 className="text-[9px] font-mono uppercase text-slate-500 font-semibold mb-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-teal-400" />
                        Highlights
                      </h4>
                      <ul className="space-y-0.5 text-[10px] text-slate-700">
                        {edu.highlights.map((item, idx) => (
                          <motion.li
                            key={idx}
                            className="flex items-start gap-1.5"
                            initial={{ opacity: 0, x: -3 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + idx * 0.06 }}
                          >
                            <span className={`w-1 h-1 rounded-full bg-${edu.accentColor}-400 mt-1 shrink-0`} />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10">
                      <h4 className="text-[9px] font-mono uppercase text-slate-500 font-semibold mb-1 flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-cyan-400" />
                        Coursework
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {edu.coursework.map((course) => (
                          <motion.span
                            key={course}
                            className={`px-2 py-0.5 rounded-full text-[8px] font-mono font-medium bg-${edu.accentColor}-50 text-slate-700 border border-${edu.accentColor}-200/50 group-hover:border-${edu.accentColor}-300 transition-colors`}
                            whileHover={{ scale: 1.05, y: -0.5 }}
                          >
                            {course}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      className="absolute -bottom-4 -right-4 text-5xl opacity-5 group-hover:opacity-10 transition-opacity"
                      animate={floatVariants.animate}
                      variants={floatVariants}
                    >
                      {edu.icon}
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== Mobile: Vertical Timeline (reduced gaps) ===== */}
        <div className="md:hidden relative pl-5">
          <div className="absolute left-[5px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-teal-300/50 via-emerald-300/50 to-cyan-300/50" />

          {educationData.map((edu, index) => (
            <motion.div key={edu.id} className="relative mb-6 last:mb-0 group" variants={itemVariants}>
              <motion.div className="absolute -left-[19px] top-1.5" whileHover={{ scale: 1.15 }}>
                <div
                  className={`w-4 h-4 rounded-full border-2 ${
                    edu.status === 'Pursuing'
                      ? `border-${edu.accentColor}-500 bg-${edu.accentColor}-50 shadow-md shadow-${edu.accentColor}-500/20`
                      : 'border-slate-300 bg-white'
                  } flex items-center justify-center transition-all duration-300`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      edu.status === 'Pursuing' ? `bg-${edu.accentColor}-500 animate-pulse` : 'bg-slate-400'
                    }`}
                  />
                </div>
              </motion.div>

              <motion.div
                className="ml-5 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-slate-200/50 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden"
                whileHover={{ borderColor: 'rgba(20, 184, 166, 0.2)' }}
              >
                <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${edu.color}`} />

                <div className="flex items-center justify-between mb-1.5">
                  <span className={`text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full border ${getStatusColor(edu.status, edu.accentColor)}`}>
                    {edu.status}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    {edu.startYear} – {edu.endYear}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">{edu.degree}</h3>
                <div className="text-xs font-medium text-slate-700">{edu.institution}</div>
                <div className="text-[10px] text-slate-500 mb-1.5">{edu.location}</div>

                <div className="flex items-center gap-3 my-2">
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-0.5">
                      <span>{edu.gradeLabel}</span>
                      <span className="font-bold text-slate-800">{edu.grade}{edu.gradeMax === 100 ? '%' : ''}</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${edu.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(edu.grade / edu.gradeMax) * 100}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-2">
                  <h4 className="text-[9px] font-mono uppercase text-slate-500 font-semibold mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-teal-400" />
                    Highlights
                  </h4>
                  <ul className="space-y-0.5 text-[10px] text-slate-700">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className={`w-1 h-1 rounded-full bg-${edu.accentColor}-400 mt-1 shrink-0`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-[9px] font-mono uppercase text-slate-500 font-semibold mb-1 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-cyan-400" />
                    Coursework
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className={`px-2 py-0.5 rounded-full text-[8px] font-mono font-medium bg-${edu.accentColor}-50 text-slate-700 border border-${edu.accentColor}-200/50`}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ===== Footer (reduced spacing) ===== */}
        <motion.div className="mt-10 text-center" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2 text-[10px] text-slate-400 font-mono"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            <span>Continuous learning journey — building the future, one step at a time</span>
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};