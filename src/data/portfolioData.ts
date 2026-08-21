import {
  ProfileLinks,
  SkillItem,
  ExperienceItem,
  ProjectItem,
  EducationItem,
  CertificationItem,
  AnalyticsRecord,
} from '../types';

// ============================================================
// PROFILE
// ============================================================
export const profileLinks: ProfileLinks = {
  name: 'Reddy Ganesh',
  title: 'Data Analyst & Analytics Engineer',
  roleSubtitle: 'Turning Complex Datasets into Clear, Actionable Business Intelligence',
  email: 'reddyganesh.analytics@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gundluru-reddy-ganesh-437b59309/',
  github: 'https://github.com/reddy2045',
  location: 'India',
  resumeUrl: 'https://drive.google.com/drive/u/0/folders/1rqFiqwctKuB1Nmg6et3bNirBkguURFAn',
  status: 'Open to Data Analyst & Analytics Engineer Opportunities',
};

// ============================================================
// HERO STATS
// ============================================================
export const heroStats = [
  { label: 'Core Focus', value: 'Data Analytics & BI' },
  { label: 'Primary Stack', value: 'Python • SQL • Power BI' },
  { label: 'Graduation', value: 'B.Tech CSE (2027)' },
  { label: 'Work Experience', value: 'Fintech Analytics' },
];

// ============================================================
// ABOUT STATS
// ============================================================
export const aboutStats = [
  {
    id: 'projects',
    title: 'Analytical Projects',
    value: '3+ Major',
    description: 'End-to-end data pipelines, exploratory notebooks & interactive BI dashboards',
  },
  {
    id: 'skills',
    title: 'Technical Skills',
    value: '15+ Tools',
    description: 'Python, SQL, Power BI, DAX, Pandas, NumPy, and statistical frameworks',
  },
  {
    id: 'tools',
    title: 'Analytics Stack',
    value: 'BI & SQL',
    description: 'Advanced Excel modeling, Power Query transformations, MySQL warehousing',
  },
  {
    id: 'growth',
    title: 'Learning & Growth',
    value: 'Continuous',
    description: 'Consistent coursework, hands-on dataset competitions & engineering projects',
  },
];

// ============================================================
// SKILLS
// ============================================================
export const skillsData: SkillItem[] = [
  // Programming
  { name: 'Python', category: 'Programming', proficiency: 'Advanced Core', highlight: true },
  { name: 'JavaScript', category: 'Programming', proficiency: 'Intermediate', highlight: false },
  
  // Data Analytics
  { name: 'Pandas', category: 'Data Analytics', proficiency: 'Data Wrangling', highlight: true },
  { name: 'NumPy', category: 'Data Analytics', proficiency: 'Vectorized Compute', highlight: true },
  { name: 'Excel (Advanced)', category: 'Data Analytics', proficiency: 'Formulas, Pivots, VBA', highlight: true },
  { name: 'SQL', category: 'Data Analytics', proficiency: 'Complex Joins, CTEs, Window Functions', highlight: true },
  { name: 'Data Cleaning', category: 'Data Analytics', proficiency: 'Outliers & Imputation', highlight: true },
  { name: 'Exploratory Data Analysis', category: 'Data Analytics', proficiency: 'Hypothesis Testing', highlight: true },
  { name: 'Statistical Analysis', category: 'Data Analytics', proficiency: 'Distributions & Variance', highlight: false },

  // Data Visualization
  { name: 'Power BI', category: 'Data Visualization', proficiency: 'Interactive Reporting', highlight: true },
  { name: 'Matplotlib', category: 'Data Visualization', proficiency: 'Statistical Plots', highlight: false },
  { name: 'Seaborn', category: 'Data Visualization', proficiency: 'Heatmaps & Categoricals', highlight: false },
  { name: 'Power Query', category: 'Data Visualization', proficiency: 'ETL Pipelines', highlight: true },
  { name: 'DAX', category: 'Data Visualization', proficiency: 'Calculated Measures', highlight: true },

  // Database
  { name: 'MySQL', category: 'Database', proficiency: 'Relational Schemas & Queries', highlight: true },

  // Development
  { name: 'HTML5', category: 'Development', proficiency: 'Semantic Web', highlight: false },
  { name: 'CSS3', category: 'Development', proficiency: 'Modern Styling', highlight: false },
  { name: 'React', category: 'Development', proficiency: 'UI Components', highlight: true },
  { name: 'Flask', category: 'Development', proficiency: 'REST APIs & Backend', highlight: false },
  { name: 'Django', category: 'Development', proficiency: 'Web Framework', highlight: false },

  // Tools
  { name: 'Git', category: 'Tools', proficiency: 'Version Control', highlight: true },
  { name: 'GitHub', category: 'Tools', proficiency: 'Repositories & Collaboration', highlight: true },
  { name: 'VS Code', category: 'Tools', proficiency: 'Development IDE', highlight: false },
];

// ============================================================
// EXPERIENCE
// ============================================================
export const experienceData: ExperienceItem[] = [
  {
    id: 'bluestock-fintech',
    role: 'Data Analytics Intern',
    company: 'Bluestock Fintech',
    type: 'Internship',
    period: 'Internship Experience',
    location: 'Remote / Hybrid',
    summary:
      'Worked with financial and analytical datasets to uncover investment patterns, structure raw market metrics, and deliver executive-ready visualization dashboards.',
    responsibilities: [
      'Worked extensively with financial and analytical datasets across equities and mutual fund segments.',
      'Performed robust data cleaning, missing value treatments, outlier detection, and exploratory data analysis using Python and Pandas.',
      'Designed and deployed interactive analytical dashboards in Power BI for tracking key financial indicators and historical market trends.',
      'Utilized Python (Pandas, NumPy, Matplotlib, Seaborn) to write modular data processing scripts and statistical summaries.',
      'Generated actionable insights from structured relational datasets to assist stakeholders in understanding quantitative metrics.',
      'Documented end-to-end data cleaning pipelines and reporting workflows for analytical reproducibility.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Power Query', 'DAX', 'Excel', 'Financial Modeling'],
    kpis: [
      { label: 'Domain', value: 'Financial Analytics' },
      { label: 'Core Tools', value: 'Python & Power BI' },
      { label: 'Focus', value: 'EDA & Dashboards' },
    ],
  },
];

// ============================================================
// PROJECTS
// ============================================================
export const projectsData: ProjectItem[] = [
  {
    id: 'mutual-fund-analytics',
    title: 'Mutual Fund Analytics System',
    category: 'Financial Analytics',
    shortDescription:
      'Comprehensive financial analytics pipeline evaluating NAV trajectories, Systematic Investment Plan (SIP) returns, and Asset Under Management (AUM) distributions across fund categories.',
    fullDescription:
      'An end-to-end quantitative financial analytics project that ingests historical mutual fund market data, cleans and normalizes multi-fund sheets, and generates deep exploratory statistics. The system benchmarks fund performances against benchmark indices and provides executive dashboards for risk vs. return assessment.',
    problemStatement:
      'Retail investors and portfolio evaluators often struggle to compare multi-cap fund performance across fluctuating market cycles due to inconsistent historical data formatting and dispersed metrics across NAV, SIP yields, expense ratios, and AUM sizes.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Power BI', 'Excel'],
    keyFeatures: [
      'Automated data normalization & cleaning pipeline for historical fund NAV and AUM datasets',
      'SIP return simulation model computing CAGR and annualized rolling returns over 3Y, 5Y, and 10Y horizons',
      'Comparative risk-return matrix visualizer leveraging Seaborn scatter plots and correlation heatmaps',
      'Interactive Power BI executive dashboard with dynamic category slicers (Large Cap, Mid Cap, Small Cap, Hybrid)',
      'Expense ratio impact analysis on net compounding yield over multi-decade tenures',
    ],
    metrics: [
      { label: 'Analysis Metrics', value: 'NAV, SIP, AUM' },
      { label: 'Categories Evaluated', value: 'Equity & Debt' },
      { label: 'Tool Focus', value: 'Python + Power BI' },
    ],
    githubUrl: '#',
    liveDemoUrl: '#',
    accentColor: '#10b981', // emerald
    previewType: 'mutual-fund',
    architecture: ['Raw CSV Ingestion', 'Pandas Data Cleaning', 'Statistical Modeling (NumPy)', 'Power BI Dashboards'],
  },
  {
    id: 'twitter-analytics-dashboard',
    title: 'Twitter Analytics & Engagement Dashboard',
    category: 'Social Media BI',
    shortDescription:
      'Interactive Power BI business intelligence dashboard analyzing audience engagement patterns, hashtag reach, tweet velocity, and sentiment trends.',
    fullDescription:
      'A structured social analytics solution transforming high-volume post datasets into actionable engagement strategies. Implements custom DAX measures to calculate true engagement rates, optimal posting timeframes, and audience interaction depth.',
    problemStatement:
      'Social media managers and digital analysts lack a centralized, high-density visualization system to isolate which content formats drive genuine retweets and replies versus passive impressions.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Excel', 'Data Modeling'],
    keyFeatures: [
      'Automated ETL workflows built in Power Query to ingest, standardize, and type-cast raw social export logs',
      'Custom DAX measures for Engagement Rate % (Engagements/Impressions), Post Frequency, and Retweet Multipliers',
      'Temporal heatmap visualization isolating peak engagement hours across days of the week',
      'Content-type performance matrix segmenting media posts (Images, Video, Threads, Text-only)',
      'Dynamic filtering by hashtag, campaign timeframe, sentiment polarity, and reach tiers',
    ],
    metrics: [
      { label: 'KPIs Tracked', value: 'Engagement Rate, Reach' },
      { label: 'Data Processing', value: 'Power Query ETL' },
      { label: 'Calculations', value: 'Advanced DAX' },
    ],
    githubUrl: '#',
    liveDemoUrl: '#',
    accentColor: '#06b6d4', // cyan
    previewType: 'twitter-analytics',
    architecture: ['Export Data Parsing', 'Power Query Cleansing', 'Star Schema Modeling', 'DAX Calculated Measures'],
  },
  {
    id: 'wellness-coach',
    title: 'Wellness Coach Full-Stack Web App',
    category: 'Full-Stack Web',
    shortDescription:
      'Full-stack digital wellness portal featuring interactive health metric tracking, daily habit logging, and modular backend APIs backed by a relational database.',
    fullDescription:
      'A holistic wellness web application combining a responsive, interactive frontend with a secure Flask REST API and structured MySQL database. Empowers users to log daily habits, track lifestyle parameters, and visualize long-term health consistency.',
    problemStatement:
      'Users needing proactive wellness management frequently abandon fragmented tools that fail to combine simple habit logging with clear visual trend feedback and reliable data storage.',
    technologies: ['React', 'Flask', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    keyFeatures: [
      'Modular React frontend with real-time state management and accessible forms for health metric logging',
      'Flask RESTful API service handling secure CRUD operations for habit tracking and user sessions',
      'Normalized MySQL relational database schema storing time-series wellness logs and user profiles',
      'Visual progress charts summarizing weekly compliance, water intake, sleep patterns, and activity streaks',
      'Responsive design engineered for seamless desktop and mobile viewport adaptation',
    ],
    metrics: [
      { label: 'Architecture', value: 'React + Flask + MySQL' },
      { label: 'Data Model', value: 'Relational 3NF' },
      { label: 'Functionality', value: 'Full CRUD & Analytics' },
    ],
    githubUrl: '#',
    liveDemoUrl: '#',
    accentColor: '#6366f1', // indigo
    previewType: 'wellness-coach',
    architecture: ['React UI State', 'RESTful API (Flask)', 'ORM / SQL Queries', 'MySQL Relational Store'],
  },
];

// ============================================================
// EDUCATION
// ============================================================
export const educationData: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Andhra University',
    period: '2023 – 2027',
    graduationYear: '2027',
    status: 'Pursuing',
    highlights: [
      'Rigorous foundation in computer science, structured programming, algorithms, and database systems.',
      'Active focus on data analysis, statistical methods, Python scripting, and quantitative computing.',
      'Developed hands-on academic projects spanning database architecture, full-stack development, and data visualization.',
    ],
    relevantCoursework: [
      'Database Management Systems (DBMS & SQL)',
      'Data Structures & Algorithms (DSA)',
      'Probability, Statistics & Linear Algebra',
      'Object-Oriented Programming (Python/Java)',
      'Data Warehousing & Business Intelligence Concepts',
      'Web Application Architecture',
    ],
  },
  {
    degree: 'Intermediate (MPC)',
    field: 'Mathematics, Physics, Chemistry',
    institution: 'APR Junior College, Gyarampalli',
    period: '2020 – 2022',
    graduationYear: '2022',
    status: 'Completed',
    highlights: [
      'Specialized in Mathematics, Physics, and Chemistry',
      'Developed analytical and logical reasoning skills',
      'Prepared for engineering entrance examinations',
    ],
    relevantCoursework: ['Mathematics', 'Physics', 'Chemistry', 'English'],
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    field: 'General',
    institution: 'APRS Gyarampalli',
    period: '2015 – 2020',
    graduationYear: '2020',
    status: 'Completed',
    highlights: [
      'Consistent academic performance with high CGPA',
      'Active participation in extracurricular activities',
      'Foundation in core subjects and languages',
    ],
    relevantCoursework: ['Mathematics', 'Science', 'Social Studies', 'English', 'Hindi'],
  },
];

// ============================================================
// CERTIFICATIONS
// ============================================================
export const certificationsData: CertificationItem[] = [
  {
    id: 'elevanceskills-internship',
    title: 'Data Analyst Internship',
    issuer: 'ElevanceSkills',
    issueDate: 'Jul 28, 2026',
    category: 'Internship',
    credentialId: 'DOC ID: 6a67a03b301a652fd33f590b',
    skills: ['Data Cleaning', 'Python', 'Pandas', 'Power BI', 'Exploratory Data Analysis'],
    certificateUrl: 'https://drive.google.com/your-internship-cert-link',
    description: 'Successfully completed Data Analyst internship from Jun 28, 2026 to Jul 27, 2026. Certified by Vetriselvan G., CEO, ElevanceSkills.',
    orgDetails: 'MSME: UDYAM-TN-11-0114655 | GSTIN: 33AAJCE2556M1ZE',
  },
  {
    id: 'full-stack-web-dev',
    title: 'Full Stack Web Development',
    issuer: 'Metacourses (APSCHE)',
    issueDate: 'Jun 18, 2025',
    category: 'Web Development',
    credentialId: 'MTCI0020',
    skills: ['Full Stack Development', 'Web Technologies', 'Frontend', 'Backend'],
    certificateUrl: 'https://drive.google.com/your-fullstack-cert-link',
    description: 'Successfully completed short-term Internship programme titled Full Stack Web Development from May 1, 2025 to Jun 15, 2025. Approved by AICTE.',
    orgDetails: 'Organized by Metacourses in collaboration with Andhra Pradesh State Council of Higher Education.',
  },
  {
    id: 'data-analyst-101',
    title: 'Data Analyst 101',
    issuer: 'Online Course',
    issueDate: 'Feb 3, 2026',
    category: 'Analytics',
    credentialId: '9796302',
    skills: ['Data Analysis', 'Statistical Methods', 'Reporting', 'Visualization'],
    certificateUrl: 'https://drive.google.com/your-data-analyst-101-link',
    description: 'Declaration of Completion. This professional has demonstrated initiative and commitment to deepening their skills and advancing their career.',
    orgDetails: 'Certificate Code: 9796302 | Issued: Feb 3, 2026',
  },
  {
    id: 'sql-relational-db',
    title: 'SQL and Relational Databases 101',
    issuer: 'Cognitive Class (IBM Skills Network)',
    issueDate: 'Jun 25, 2026',
    category: 'Database',
    credentialId: 'ed608443b0724e7e843e62fd44ef7918',
    skills: ['SQL Queries', 'Relational Databases', 'Database Design', 'Data Modelling'],
    certificateUrl: 'https://courses.cognitiveclass.ai/certificates/ed608443b0724e7e843e62fd44ef7918',
    description: 'Successfully completed and received a passing grade in SQL and Relational Databases 101 (DB0101EN, provided by IBM Skills Network).',
    orgDetails: 'Powered by IBM Developer Skills Network | Cognitive Class',
  },
];

// ============================================================
// SAMPLE ANALYTICS DATA (for the interactive dashboard)
// ============================================================
export const sampleAnalyticsData: AnalyticsRecord[] = [
  { id: 'REC-101', date: '2026-01-05', category: 'Equity Funds', metricA: 48200, metricB: 1240, status: 'Peak', region: 'North' },
  { id: 'REC-102', date: '2026-01-12', category: 'Debt Funds', metricA: 31500, metricB: 890, status: 'Normal', region: 'West' },
  { id: 'REC-103', date: '2026-01-19', category: 'Hybrid Schemes', metricA: 39800, metricB: 1120, status: 'High', region: 'South' },
  { id: 'REC-104', date: '2026-01-26', category: 'Index / ETF', metricA: 56100, metricB: 1680, status: 'Peak', region: 'East' },
  { id: 'REC-105', date: '2026-02-02', category: 'Equity Funds', metricA: 52400, metricB: 1450, status: 'Peak', region: 'North' },
  { id: 'REC-106', date: '2026-02-09', category: 'Small Cap', metricA: 28900, metricB: 760, status: 'Normal', region: 'South' },
  { id: 'REC-107', date: '2026-02-16', category: 'Debt Funds', metricA: 33400, metricB: 920, status: 'Normal', region: 'West' },
  { id: 'REC-108', date: '2026-02-23', category: 'Index / ETF', metricA: 61200, metricB: 1890, status: 'Peak', region: 'East' },
  { id: 'REC-109', date: '2026-03-02', category: 'Hybrid Schemes', metricA: 42100, metricB: 1190, status: 'High', region: 'North' },
  { id: 'REC-110', date: '2026-03-09', category: 'Small Cap', metricA: 36700, metricB: 980, status: 'High', region: 'West' },
  { id: 'REC-111', date: '2026-03-16', category: 'Equity Funds', metricA: 64900, metricB: 2010, status: 'Peak', region: 'South' },
  { id: 'REC-112', date: '2026-03-23', category: 'Index / ETF', metricA: 68500, metricB: 2150, status: 'Peak', region: 'North' },
];