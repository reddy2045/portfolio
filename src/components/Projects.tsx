import React, { useState, useMemo, useCallback, useEffect } from 'react';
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
      className="relative bg-white border-b border-slate-200 overflow-hidden"
      style={{ scrollMarginTop: '72px' }}
    >
      {/* Background Accent */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-10 sm:py-12 md:py-16">
        {/* Header */}
        <div className="flex flex-col items-start mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-semibold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Project Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-3">
            Featured Projects
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-3xl leading-relaxed">
            A curated collection of data analytics, full‑stack, and AI‑powered applications built to solve real‑world problems across finance, healthcare, agriculture, and more.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-4" />
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 flex items-center gap-3">
            <Award className="w-5 h-5 text-emerald-500" />
            <div>
              <div className="text-[10px] font-mono text-slate-500">Total Projects</div>
              <div className="text-xl font-bold text-slate-900">{totalProjects}</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 flex items-center gap-3">
            <Code2 className="w-5 h-5 text-cyan-500" />
            <div>
              <div className="text-[10px] font-mono text-slate-500">Technologies</div>
              <div className="text-xl font-bold text-slate-900">{totalTechs}</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 flex items-center gap-3">
            <Zap className="w-5 h-5 text-amber-500" />
            <div>
              <div className="text-[10px] font-mono text-slate-500">Categories</div>
              <div className="text-xl font-bold text-slate-900">{totalCategories}</div>
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <div>
              <div className="text-[10px] font-mono text-slate-500">Latest</div>
              <div className="text-xl font-bold text-slate-900">2026</div>
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects by title, description, or technology..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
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
            filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openModal(project)}
                className="group p-3 rounded-xl bg-white/90 backdrop-blur-sm border border-slate-200/80 hover:border-emerald-300/80 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white flex flex-col cursor-pointer"
              >
                {/* Header with Icon & Category */}
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100 group-hover:bg-emerald-100 transition-colors">
                      {project.icon}
                    </div>
                    <span className="text-[8px] sm:text-[9px] font-mono font-semibold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-full border border-slate-200 truncate max-w-[60px] sm:max-w-[80px]">
                      {project.category}
                    </span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>

                {/* Title */}
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-1.5 leading-tight line-clamp-1">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[10px] sm:text-xs text-slate-600 leading-relaxed flex-1 mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1 mt-auto pt-2 border-t border-slate-100">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-all duration-200 truncate max-w-[50px] sm:max-w-[70px]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[7px] sm:text-[8px] font-mono font-medium bg-slate-100 text-slate-500 border border-slate-200">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                  <span className="text-[9px] sm:text-[10px] font-medium text-emerald-600 group-hover:text-emerald-700 flex items-center gap-0.5 transition-colors">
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
                        className="p-1 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors"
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
                        className="p-1 rounded-lg hover:bg-emerald-50 text-slate-500 hover:text-emerald-600 transition-colors"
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
            <div className="col-span-full text-center py-12 text-slate-500">
              <div className="text-4xl mb-3">🔍</div>
              <p className="font-medium">No projects match your filters</p>
              <p className="text-sm">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* PROJECT DETAIL MODAL */}
      {/* ============================================================ */}
      {modalOpen && selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-in slide-in-from-bottom-10 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="sticky top-4 right-4 float-end z-10 p-2 rounded-full bg-white/90 hover:bg-white border border-slate-200 shadow-md transition-all hover:scale-105"
            >
              <X className="w-5 h-5 text-slate-600" />
            </button>

            <div className="px-6 sm:px-8 pb-8 pt-2">
              {/* Category Badge */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
                  {selectedProject.icon}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                  {selectedProject.category}
                </span>
                {selectedProject.date && (
                  <span className="text-xs font-mono text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedProject.date}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                {selectedProject.title}
              </h2>

              {/* Full Description */}
              <p className="text-slate-700 text-base leading-relaxed mb-6">
                {selectedProject.fullDescription}
              </p>

              {/* Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50/70 border border-emerald-100">
                  <h4 className="text-xs font-mono font-semibold text-emerald-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Key Highlights
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-emerald-500 mt-0.5">✦</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                  Technologies & Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium transition-all hover:scale-105"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition-all hover:scale-105 shadow-md shadow-emerald-600/25"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                <button
                  onClick={closeModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};