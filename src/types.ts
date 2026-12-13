export interface CvSkillGroup {
  id: 'analytics' | 'programming' | 'os' | 'tools';
  index: string;
  title: string;
  shortTitle: string;
  summaryText: string;
  items: string[];
  accentVariant: 'cream' | 'bordeaux' | 'sand' | 'ink';
}

export interface Project {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: 'solutions' | 'web' | 'data';
  categoryLabel: string;
  status: string;
  summary: string;
  objective: string;
  technologies: string[];
  details: string[];
  linkUrl?: string;
  linkLabel?: string;
  interactiveDemoId?: string;
  tileVariant: 'wide' | 'square-bordeaux' | 'square-cream';
}

export interface Experience {
  id: string;
  index: string;
  role: string;
  period: string;
  organization: string;
  summary: string;
  missions: string[];
}

export interface Education {
  id: string;
  index: string;
  degree: string;
  shortDegree: string;
  institution: string;
  shortInstitution: string;
  location: string;
  period: string;
  keyCourses?: string;
  description: string;
}

export interface DataSample {
  id: number;
  label: string;
  value: number;
  secondaryValue: number;
  category: string;
}
