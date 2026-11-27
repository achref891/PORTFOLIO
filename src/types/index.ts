export interface Project {
  id: string;
  title: string;
  tag: string;
  category: 'Offensive Security' | 'Blue Team / SOC' | 'Security Research' | 'Development' | 'AI & Automation';
  summary: string;
  tools: string[];
  what: string;
  why: string;
  objective: string;
  did: string[];
  skills: string[];
  outcome: string;
  relevance: string;
  repoUrl?: string;
  isInternalCaseStudy?: boolean;
  featured?: boolean;
  status: 'Completed' | 'In Progress' | 'Research';
}

export interface InternshipCaseStudy {
  id: string;
  title: string;
  organization: string;
  period: string;
  role: string;
  environment: string;
  summary: string;
  architecture: string[];
  keyActions: {
    category: string;
    details: string;
  }[];
  tools: string[];
  outcome: string;
}

export interface Certification {
  id: string;
  name: string;
  code: string;
  issuer: string;
  year: string;
  why: string;
  skills: string[];
  badgeColor: 'cyan' | 'magenta' | 'purple' | 'blue';
  status: string;
  verificationNote: string;
  verificationUrl?: string;
}

export interface SecurityWriteup {
  id: string;
  title: string;
  category: 'Cryptography' | 'TryHackMe' | 'Web Exploitation' | 'Smart Contract';
  platform: string;
  date: string;
  summary: string;
  keyTechnique: string;
  link: string;
}

export interface SkillItem {
  name: string;
  desc: string;
  focus?: string;
}

export interface SkillCategory {
  title: string;
  tag: string;
  iconName: string;
  accent: 'cyan' | 'magenta' | 'purple' | 'blue' | 'green';
  skills: SkillItem[];
}

export interface TimelineEvent {
  year: string;
  role: string;
  institution: string;
  location: string;
  type: 'Education' | 'Experience' | 'Certification';
  summary: string;
  details: string[];
  tags: string[];
}
