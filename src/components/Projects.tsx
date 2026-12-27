import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FolderGit2,
  Github,
  ExternalLink,
  ArrowRight,
  Search,
  Filter,
  Award,
  Code2,
  Zap,
  Sparkles,
  ChevronRight,
  ChevronDown,
  X,
  Layers,
  BarChart3,
  TrendingUp,
  HeartPulse,
  PieChart,
  Globe,
  ShoppingCart,
  Video,
  Leaf,
  Stethoscope,
  Briefcase,
  Calendar,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

// ---------- Data ----------
interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  technologies: string[];
  category: string;
  icon: React.ReactNode;
  githubUrl?: string;
  demoUrl?: string;
  highlights: string[];
  date?: string;
}

const projectsData: Project[] = [
  {
    id: 'wellness-coach',
    title: 'Wellness-Coach',
    description: 'An intelligent wellness coaching application that provides personalized guidance for fitness, nutrition, lifestyle habits, and daily wellness goals.',
    fullDescription: 'Built with Django and MySQL, this application tracks user habits, suggests personalized workouts, and provides nutritional advice based on user goals. It uses a rule-based engine and integrates with wearable APIs for real-time data. The platform features a comprehensive dashboard for monitoring daily progress, meal planning, and workout routines. Users can set custom goals, receive daily reminders, and track their journey toward better health and wellness.',
    technologies: ['Python', 'Django', 'MySQL', 'CSS', 'JavaScript', 'REST API', 'Wearable Integration'],
    category: 'Full Stack',
    icon: <HeartPulse className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/wellness-2',
    demoUrl: 'https://wellness-coach.demo.com',
    highlights: ['Custom habit tracking engine', 'Personalized nutritional advice', 'Wearable API integration', 'Real-time goal tracking', 'Daily progress monitoring'],
    date: 'June 2026',
  },
  {
    id: 'twitter-analytics',
    title: 'Twitter Analytics Dashboard',
    description: 'An interactive dashboard for analyzing social-media data such as posts, engagement, followers, hashtags, and performance trends.',
    fullDescription: 'Built with Python, Pandas, and Power BI, this dashboard ingests Twitter data via API, processes it using dataframes, and visualizes engagement metrics, sentiment analysis, and influencer identification. It uses SQL for data warehousing and supports real-time updates. The platform provides deep insights into audience demographics, content performance, and trending topics, enabling data-driven social media strategy decisions.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Tableau', 'SQL', 'Twitter API'],
    category: 'Data Analytics',
    icon: <BarChart3 className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/Twitter-Analytics-Dashboard',
    demoUrl: 'https://github.com/reddy2045/Twitter-Analytics-Dashboard',
    highlights: ['Real-time engagement tracking', 'Sentiment analysis engine', 'Influencer scoring algorithm', 'Hashtag performance analysis', 'Automated reporting'],
    date: 'May 2026',
  },
  {
    id: 'mutualfund-analytics',
    title: 'MutualFundAnalytics',
    description: 'A financial analytics system for evaluating mutual funds using returns, risk, NAV trends, performance metrics, and comparative analysis.',
    fullDescription: 'Using Python and Pandas, this system pulls mutual fund data, calculates risk-adjusted returns, Sharpe ratio, and performs comparative analysis across fund categories. Visualizations are built in Power BI and Excel. The platform supports fund screening, portfolio optimization, and performance attribution, providing investors with comprehensive insights for informed investment decisions.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Power BI', 'SQL', 'Excel', 'Financial Analysis'],
    category: 'FinTech',
    icon: <TrendingUp className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/MutualFundAnalytics',
    demoUrl: 'https://mutualfund-analytics.demo.com',
    highlights: ['Risk-return profiling', 'NAV trend forecasting', 'SIP performance analysis', 'Fund comparison tools', 'Portfolio optimization'],
    date: 'April 2026',
  },
  {
    id: 'ap-election-analysis',
    title: 'Andhra Pradesh Election Data Analysis',
    description: 'A data-analysis project exploring election results, constituency-level performance, voting patterns, and regional electoral trends in Andhra Pradesh.',
    fullDescription: 'Cleaned and analysed election data using Python and Pandas, created visualisations in Power BI to show constituency-level results, voter turnout, and party performance. Applied statistical methods to identify swing regions. The analysis reveals key electoral patterns, demographic influences, and predictive insights for future electoral strategies.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Statistics', 'Data Visualization'],
    category: 'Data Analytics',
    icon: <PieChart className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/Andhra-Pradesh-Election-Data-Analysis',
    demoUrl: 'https://ap-election-analysis.demo.com',
    highlights: ['Constituency heatmap', 'Voter turnout analysis', 'Swing prediction model', 'Party performance metrics', 'Demographic pattern analysis'],
    date: 'March 2026',
  },
  {
    id: 'cine-master',
    title: 'Cine Master',
    description: 'A movie-focused application for discovering films, viewing movie information, and interacting with cinema-related content through a modern interface.',
    fullDescription: 'A React-based frontend consuming the TMDB API, providing movie search, details, ratings, and trending lists. Uses Redux for state management and responsive design for all devices. Features include personalized recommendations, watchlist management, and social sharing capabilities for a complete movie discovery experience.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'API Integration', 'Responsive Design'],
    category: 'Web App',
    icon: <Video className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/cine-master-',
    demoUrl: 'https://cine-master-two.vercel.app/',
    highlights: ['Advanced movie search filters', 'Real-time trending updates', 'Favourites management', 'Personalized recommendations', 'Social media integration'],
    date: 'February 2026',
  },
  {
    id: 'n100-financial',
    title: 'N100 Financial Intelligence',
    description: 'A financial intelligence platform focused on company financial data, KPIs, performance trends, and comparative business analysis.',
    fullDescription: 'Built with Python and Power BI, this platform ingests financial statements, computes key ratios, and presents a dashboard for executive decision-making. Uses SQL for data storage and Excel for ad-hoc analysis. The platform provides comprehensive financial health assessment, competitor benchmarking, and trend analysis for informed strategic planning.',
    technologies: ['Python', 'SQL', 'Excel', 'Power BI', 'Business Intelligence', 'Financial Analysis'],
    category: 'FinTech',
    icon: <Briefcase className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/N100_Financial_Intelligences',
    demoUrl: 'https://n100-financial.demo.com',
    highlights: ['Financial ratio analysis', 'Competitor benchmarking', 'Trend visualisation', 'KPI tracking', 'Executive dashboard'],
    date: 'January 2026',
  },
  {
    id: 'ganesh',
    title: 'Ganesh',
    description: 'A digital application designed around the Ganesh theme, providing an interactive and visually engaging user experience.',
    fullDescription: 'A purely front-end project showcasing advanced CSS animations, interactive elements, and responsive design. Built with HTML, CSS, and JavaScript to deliver a rich cultural-themed experience. Features immersive storytelling, interactive visual elements, and a seamless user journey through the cultural narrative.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design', 'Responsive Web Design', 'Animations'],
    category: 'Web App',
    icon: <Sparkles className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/Doctor',
    demoUrl: 'https://ganesh.demo.com',
    highlights: ['Immersive UI animations', 'Interactive storytelling', 'Cultural theme integration', 'Responsive design', 'Engaging user experience'],
    date: 'December 2025',
  },
  {
    id: 'doctor',
    title: 'Doctor',
    description: 'A healthcare management application designed to simplify doctor discovery, patient interaction, and appointment management.',
    fullDescription: 'Full-stack application with React frontend and Python backend, using SQL for patient records and appointment scheduling. Includes secure authentication, doctor profiles, and appointment booking system. Features include patient-doctor matching, telemedicine support, and comprehensive healthcare record management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'SQL', 'REST APIs', 'Authentication'],
    category: 'Full Stack',
    icon: <Stethoscope className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddyganesh/doctor',
    demoUrl: 'https://doctor.demo.com',
    highlights: ['Patient-doctor matching algorithm', 'Appointment scheduling system', 'Secure authentication', 'Telemedicine support', 'Healthcare record management'],
    date: 'November 2025',
  },
  {
    id: 'farmer',
    title: 'Farmer',
    description: 'A smart agriculture platform designed to provide farmers with useful agricultural information and digital tools to support better farming decisions.',
    fullDescription: 'Uses Python and machine learning to suggest crop recommendations, pest control, and weather forecasts. Built with a Flask API and SQLite for data persistence, with a responsive frontend. The platform provides crop price trends, agricultural advice, and community features to help farmers make informed decisions.',
    technologies: ['Python', 'Machine Learning', 'Flask', 'SQL', 'API Integration', 'Responsive Design'],
    category: 'AgriTech',
    icon: <Leaf className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/farmer',
    demoUrl: 'https://farmer.demo.com',
    highlights: ['Crop recommendation engine', 'Weather API integration', 'Pest advisory system', 'Crop price trends', 'Farmer community features'],
    date: 'October 2025',
  },
  {
    id: 'redcart',
    title: 'RedCart',
    description: 'An e-commerce platform supporting product browsing, shopping-cart management, product information, and an online purchasing workflow.',
    fullDescription: 'Full-stack e-commerce solution with React frontend, Node.js/Express backend, and MongoDB for product catalogue. Includes user authentication, cart management, and order processing. Features product search, categories, payment integration, and admin dashboard for inventory management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'REST API', 'Payment Integration'],
    category: 'E-Commerce',
    icon: <ShoppingCart className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddy2045/redcart',
    demoUrl: 'https://redcart.demo.com',
    highlights: ['Product search & filters', 'Cart management', 'Order tracking', 'Payment gateway integration', 'Admin dashboard'],
    date: 'September 2025',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    description: 'A personal portfolio website showcasing data analytics projects, skills, and professional experience with a modern, responsive design.',
    fullDescription: 'Built with React, TypeScript, and Tailwind CSS, this portfolio is fully responsive with dark/light mode, smooth animations, and an interactive project gallery. Features include dynamic content management, project filtering, and a contact form for professional networking.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Framer Motion'],
    category: 'Web App',
    icon: <Globe className="w-5 h-5" />,
    githubUrl: 'https://github.com/reddyganesh/portfolio',
    demoUrl: 'https://reddyganesh.dev',
    highlights: ['Dark/light mode toggle', 'Smooth page animations', 'Project showcase', 'Contact form', 'Responsive design'],
    date: 'August 2025',
  },
];

// ---------- Component ----------
export const Projects: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const reduceMotion = useReducedMotion();

  // Extract all unique categories
  const categories = useMemo(() => {
    const catSet = new Set<string>();
    projectsData.forEach((p) => catSet.add(p.category));
    return ['All', ...Array.from(catSet)];
  }, []);

  // Extract all unique technologies
  const allTechs = useMemo(() => {
    const techSet = new Set<string>();
    projectsData.forEach((p) => p.technologies.forEach((t) => techSet.add(t)));
    return Array.from(techSet).sort();
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  // Stats
  const totalProjects = projectsData.length;
  const totalTechs = allTechs.length;
  const totalCategories = categories.length - 1;

  // Open modal
  const openModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  // Close modal
  const closeModal = useCallback(() => {
    setModalOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedProject(null), 300);
  }, []);

  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeModal]);

  // Category icon mapping
  const getCategoryIcon = (category: string) => {
    const icons: Record<string, React.ReactNode> = {
      'Full Stack': <Layers className="w-3.5 h-3.5" />,
      'Data Analytics': <BarChart3 className="w-3.5 h-3.5" />,
      'FinTech': <TrendingUp className="w-3.5 h-3.5" />,
      'Web App': <Globe className="w-3.5 h-3.5" />,
      'AgriTech': <Leaf className="w-3.5 h-3.5" />,
      'E-Commerce': <ShoppingCart className="w-3.5 h-3.5" />,
    };
    return icons[category] || <FolderGit2 className="w-3.5 h-3.5" />;
  };

  return (
    <section
      id="projects"
      className="projects-minimal-section relative border-b border-[#deded8] overflow-hidden"
      style={{ scrollMarginTop: '72px' }}
    >
      <div className="projects-minimal-bg" aria-hidden="true" />
      <style>{`
        .projects-minimal-section {
          background: #f7f7f4;
        }

        .projects-minimal-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          animation: projectsBackgroundBreathe 18s ease-in-out infinite alternate;
          background:
            radial-gradient(circle at 5% 12%, transparent 0 82px, rgba(255, 74, 53, 0.30) 83px 84px, transparent 85px 92px, rgba(255, 74, 53, 0.24) 93px 94px, transparent 95px 104px, rgba(255, 74, 53, 0.20) 105px 106px, transparent 107px 118px, rgba(255, 74, 53, 0.16) 119px 120px, transparent 121px 132px, rgba(255, 74, 53, 0.12) 133px 134px, transparent 135px 148px, rgba(255, 74, 53, 0.09) 149px 150px, transparent 151px 165px),
            radial-gradient(circle at 94% 65%, transparent 0 118px, rgba(255, 74, 53, 0.24) 119px 120px, transparent 121px 130px, rgba(255, 74, 53, 0.20) 131px 132px, transparent 133px 144px, rgba(255, 74, 53, 0.16) 145px 146px, transparent 147px 158px, rgba(255, 74, 53, 0.12) 159px 160px, transparent 161px 174px, rgba(255, 74, 53, 0.09) 175px 176px, transparent 177px 192px),
            radial-gradient(circle at 55% 92%, transparent 0 92px, rgba(27, 27, 27, 0.10) 93px 94px, transparent 95px 108px, rgba(27, 27, 27, 0.08) 109px 110px, transparent 111px 126px),
            linear-gradient(135deg, #f7f7f4 0%, #fffaf8 52%, #f7f7f4 100%);
          opacity: 0.88;
        }

        .projects-minimal-bg::before,
        .projects-minimal-bg::after {
          content: "";
          position: absolute;
          pointer-events: none;
        }

        .projects-minimal-bg::before {
          width: 320px;
          height: 520px;
          right: 5%;
          top: 0;
          background-image:
            radial-gradient(circle, rgba(255, 74, 53, 0.42) 0 1.2px, transparent 1.5px),
            radial-gradient(circle, rgba(27, 27, 27, 0.22) 0 0.9px, transparent 1.2px);
          background-size: 28px 32px, 43px 47px;
          background-position: 3px 5px, 17px 21px;
          mask-image: linear-gradient(to bottom, black 0%, transparent 72%);
          opacity: 0.55;
          animation: projectsDottedDrift 14s ease-in-out infinite alternate;
        }

        .projects-minimal-bg::after {
          width: 520px;
          height: 250px;
          left: -30px;
          bottom: -20px;
          border-radius: 50%;
          border: 1px solid rgba(255, 74, 53, 0.18);
          box-shadow:
            0 0 0 14px rgba(255,255,255,0.35),
            0 0 0 28px rgba(255, 74, 53, 0.08),
            0 0 0 42px rgba(255,255,255,0.28),
            0 0 0 56px rgba(255, 74, 53, 0.06);
          transform: rotate(-8deg);
          opacity: 0.72;
          animation: projectsRingFloat 16s ease-in-out infinite alternate;
        }

        .projects-minimal-bg {
          will-change: transform;
        }

        .projects-minimal-section::before {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          left: 48%;
          top: 16%;
          border-radius: 50%;
          border: 1px solid rgba(255, 74, 53, 0.12);
          box-shadow:
            0 0 0 18px rgba(255, 74, 53, 0.04),
            0 0 0 36px rgba(255, 74, 53, 0.025),
            0 0 0 54px rgba(27, 27, 27, 0.018);
          pointer-events: none;
          z-index: 0;
          animation: projectsSoftOrbit 12s ease-in-out infinite alternate;
        }

        .projects-slide-in {
          opacity: 0;
          animation: projectsSlideFromLeft 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @keyframes projectsSlideFromLeft {
          from { opacity: 0; transform: translateX(-36px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes projectsBackgroundBreathe {
          from { transform: scale(1) translate3d(0, 0, 0); }
          to { transform: scale(1.015) translate3d(8px, -5px, 0); }
        }

        @keyframes projectsDottedDrift {
          from { transform: translate3d(0, 0, 0); }
          to { transform: translate3d(-18px, 24px, 0); }
        }

        @keyframes projectsRingFloat {
          from { transform: rotate(-8deg) translate3d(0, 0, 0); }
          to { transform: rotate(-4deg) translate3d(18px, -12px, 0); }
        }

        @keyframes projectsSoftOrbit {
          from { transform: translate3d(-20px, 8px, 0) scale(0.94); opacity: 0.35; }
          50% { opacity: 0.72; }
          to { transform: translate3d(35px, -18px, 0) scale(1.08); opacity: 0.45; }
        }

        .projects-search-beam {
          position: relative;
          border-radius: 12px;
        }

        .projects-search-beam::before,
        .projects-search-beam::after {
          content: "";
          position: absolute;
          pointer-events: none;
        }

        .projects-search-beam::before {
          inset: -2px;
          border-radius: 14px;
          border: 1px solid rgba(16, 185, 129, 0.12);
          z-index: 11;
          opacity: 0.9;
        }

        .projects-search-beam::after {
          width: 28%;
          height: 3px;
          left: -4%;
          bottom: -1px;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, rgba(52, 211, 153, 0.95), rgba(20, 184, 166, 0.95), transparent);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.55);
          z-index: 12;
          animation: projectsSearchBeam 3.1s linear infinite;
        }

        @keyframes projectsSearchBeam {
          0% { transform: translateX(-20%); opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { transform: translateX(390%); opacity: 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .projects-minimal-bg,
          .projects-minimal-bg::before,
          .projects-minimal-bg::after,
          .projects-minimal-section::before,
          .projects-search-beam::after,
          .projects-slide-in {
            animation: none;
          }

          .projects-slide-in {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10 sm:py-12 md:py-16">
        {/* Header */}
        <div className="flex flex-col items-start mb-8">
          <div className="projects-slide-in inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-[#b82d20] text-[11px] font-mono font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5 text-[#ff4a35]" />
            <span>Project Portfolio</span>
          </div>
          <h2 className="projects-slide-in text-3xl sm:text-4xl font-extrabold text-[#1b1b1b] tracking-tight leading-tight mt-3" style={{ animationDelay: '100ms' }}>
            Featured Projects
          </h2>
          <p className="projects-slide-in text-[#686860] text-sm sm:text-base mt-2 max-w-3xl leading-relaxed" style={{ animationDelay: '180ms' }}>
            A curated collection of data analytics, full-stack, and AI-powered applications built to solve real-world problems across finance, healthcare, agriculture, and more.
          </p>
          <div className="projects-slide-in w-16 h-1 bg-gradient-to-r from-red-500 to-red-500 rounded-full mt-4" style={{ animationDelay: '260ms' }} />
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="projects-slide-in p-3 rounded-xl bg-[#f7f7f4]/80 border border-[#deded8] flex items-center gap-3" style={{ animationDelay: '320ms' }}>
            <Award className="w-5 h-5 text-red-500" />
            <div>
              <div className="text-[10px] font-mono text-[#85857e]">Total Projects</div>
              <div className="text-xl font-bold text-[#1b1b1b]">{totalProjects}</div>
            </div>
          </div>
          <div className="projects-slide-in p-3 rounded-xl bg-[#f7f7f4]/80 border border-[#deded8] flex items-center gap-3" style={{ animationDelay: '400ms' }}>
            <Code2 className="w-5 h-5 text-red-500" />
            <div>
              <div className="text-[10px] font-mono text-[#85857e]">Technologies</div>
              <div className="text-xl font-bold text-[#1b1b1b]">{totalTechs}</div>
            </div>
          </div>
          <div className="projects-slide-in p-3 rounded-xl bg-[#f7f7f4]/80 border border-[#deded8] flex items-center gap-3" style={{ animationDelay: '480ms' }}>
            <Zap className="w-5 h-5 text-amber-500" />
            <div>
              <div className="text-[10px] font-mono text-[#85857e]">Categories</div>
              <div className="text-xl font-bold text-[#1b1b1b]">{totalCategories}</div>
            </div>
          </div>
          <div className="projects-slide-in p-3 rounded-xl bg-[#f7f7f4]/80 border border-[#deded8] flex items-center gap-3" style={{ animationDelay: '560ms' }}>
            <Sparkles className="w-5 h-5 text-purple-500" />
            <div>
              <div className="text-[10px] font-mono text-[#85857e]">Latest</div>
              <div className="text-xl font-bold text-[#1b1b1b]">2026</div>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
          <div className="projects-search-beam projects-slide-in relative flex-1" style={{ animationDelay: '620ms' }}>
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 z-10" />
            <input
              type="text"
              placeholder="Search projects by title, description, or technology..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-[#deded8] text-sm text-[#292927] placeholder:text-slate-400 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 transition-all relative z-10"
            />
          </div>
          <div className="projects-slide-in flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none" style={{ animationDelay: '700ms' }}>
            <Filter className="w-3.5 h-3.5 text-[#85857e] shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#ff4a35] text-white shadow-sm'
                    : 'bg-white border border-[#deded8] text-[#464640] hover:bg-[#f7f7f4]'
                }`}
              >
                <span className="flex items-center gap-1">
                  {cat !== 'All' && getCategoryIcon(cat)}
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid - 5 columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project, index) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="portfolio-card-reveal group p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-[#deded8]/80 hover:border-red-300/80 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white flex flex-col cursor-pointer"
              >
                {/* Header with Icon & Category */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-red-50 text-[#ff4a35] border border-red-100 group-hover:bg-red-100 transition-colors">
                      {project.icon}
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-mono font-semibold text-[#85857e] bg-[#eeeeea] px-1.5 py-0.5 rounded-full border border-[#deded8] truncate max-w-[60px] sm:max-w-[80px]">
                      {project.category}
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>

                {/* Title */}
                <h3 className="text-xs sm:text-sm font-bold text-[#1b1b1b] group-hover:text-[#cc3525] transition-colors mb-1.5 leading-tight line-clamp-1">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[10px] sm:text-xs text-[#686860] leading-relaxed flex-1 mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1 mt-auto pt-2 border-t border-slate-100">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-mono font-medium bg-[#eeeeea] text-[#464640] border border-[#deded8] group-hover:border-red-200 group-hover:bg-red-50 group-hover:text-[#cc3525] transition-all duration-200 truncate max-w-[50px] sm:max-w-[70px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-mono font-medium bg-[#eeeeea] text-[#85857e] border border-[#deded8]">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                  <span className="text-[9px] sm:text-[10px] font-medium text-[#ff4a35] group-hover:text-[#cc3525] flex items-center gap-0.5 transition-colors">
                    View Project
                    <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <div className="flex items-center gap-1">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 rounded-lg hover:bg-[#eeeeea] text-[#85857e] hover:text-[#292927] transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 rounded-lg hover:bg-red-50 text-[#85857e] hover:text-[#ff4a35] transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-[#85857e]">
              <Search className="w-10 h-10 mx-auto mb-3 text-[#85857e]" aria-hidden="true" />
              <p className="font-medium">No projects match your filters</p>
              <p className="text-sm">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* PROJECT DETAIL MODAL */}
      {/* ============================================================ */}
      {selectedProject && (
        <AnimatePresence>
          {modalOpen && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={closeModal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedProject.title} project details`}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                transition={{ duration: reduceMotion ? 0.12 : 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="sticky top-4 right-4 float-end z-10 p-2 rounded-full bg-white/90 hover:bg-white border border-[#deded8] shadow-md transition-all hover:scale-105"
            >
              <X className="w-5 h-5 text-[#686860]" />
            </button>

            <div className="px-6 sm:px-8 pb-8 pt-2">
              {/* Category Badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-red-50 text-[#ff4a35] border border-red-100">
                  {selectedProject.icon}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#eeeeea] text-[#464640] border border-[#deded8]">
                  {selectedProject.category}
                </span>
                {selectedProject.date && (
                  <span className="text-xs font-mono text-[#85857e] flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedProject.date}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1b1b1b] tracking-tight mb-4">
                {selectedProject.title}
              </h2>

              {/* Full Description */}
              <p className="text-[#464640] text-base leading-relaxed mb-6">
                {selectedProject.fullDescription}
              </p>

              {/* Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-red-50/70 border border-red-100">
                  <h4 className="text-xs font-mono font-semibold text-[#b82d20] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Key Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-[#464640]">
                        <Sparkles className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-semibold text-[#85857e] uppercase tracking-wider mb-2.5">
                  Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[#eeeeea] text-[#464640] border border-[#deded8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-100">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#eeeeea] hover:bg-slate-200 text-[#292927] font-medium transition-all hover:scale-105"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                )}
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff4a35] hover:bg-[#cc3525] text-white font-medium transition-all hover:scale-105 shadow-md shadow-[#ff4a35]/25"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#deded8] hover:bg-[#f7f7f4] text-[#464640] font-medium transition-all"
                >
                  Close
                </button>
              </div>
            </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  );
};