export interface ProfileLinks {
  name: string;
  title: string;
  roleSubtitle: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  resumeUrl: string;
  status: string;
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Data Analytics' | 'Data Visualization' | 'Database' | 'Development' | 'Tools';
  proficiency?: string;
  highlight?: boolean;
  iconName?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  kpis?: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Financial Analytics' | 'Social Media BI' | 'Full-Stack Web';
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  technologies: string[];
  keyFeatures: string[];
  metrics?: { label: string; value: string; change?: string }[];
  githubUrl: string;
  liveDemoUrl: string;
  accentColor: string;
  previewType: 'mutual-fund' | 'twitter-analytics' | 'wellness-coach';
  architecture?: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  graduationYear: string;
  status: string;
  highlights: string[];
  relevantCoursework: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  skills: string[];
  verifyUrl?: string;
  category: string;
}

export interface AnalyticsRecord {
  id: string;
  date: string;
  category: string;
  metricA: number; // e.g. Volume/NAV
  metricB: number; // e.g. Engagement/SIP
  status: 'High' | 'Normal' | 'Peak';
  region: string;
}
