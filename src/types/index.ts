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
  repoUrl: string;
  demoUrl?: string;
  featured?: boolean;
  status: 'Complete' | 'Active Development' | 'Research';
  stars?: number;
}

export interface Certification {
  id: string;
  name: string;
  code: string;
  issuer: string;
  year: string;
  why: string;
  skills: string[];
  badgeColor: 'cyan' | 'magenta' | 'purple' | 'green';
  status: 'Verified Credential' | 'Active';
  verificationNote: string;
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

export interface LabModule {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'ONLINE' | 'ACTIVE' | 'TESTED';
  tools: string[];
  metrics: { label: string; value: string }[];
  actionLabel: string;
  category: string;
}

export interface SkillCategory {
  title: string;
  tag: string;
  iconName: string;
  accent: 'cyan' | 'magenta' | 'purple' | 'blue' | 'green';
  skills: { name: string; level: string; desc: string }[];
}

export interface TimelineEvent {
  year: string;
  role: string;
  institution: string;
  location: string;
  type: 'Education' | 'Experience' | 'Certification' | 'Milestone';
  details: string[];
  tags: string[];
}
