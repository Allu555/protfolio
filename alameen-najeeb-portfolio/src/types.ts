/**
 * Types & Interfaces for Alameen Najeeb Portfolio
 */

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  features: string[];
  category: 'ai_web' | 'cyber';
  terminalCommand: string;
  liveUrl?: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; iconName?: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  glowColor: string;
  credentialId?: string;
  verificationUrl?: string;
  description?: string;
  skillsTested?: string[];
  certType?: 'thm_2024' | 'thm_2025' | 'ecc_achievement' | 'offenso' | 'redteam360';
  recipient?: string;
  date?: string;
  signatoryName1?: string;
  signatoryTitle1?: string;
  signatoryName2?: string;
  signatoryTitle2?: string;
  specialText?: string;
}

export interface TimelineEvent {
  period: string;
  title: string;
  institution: string;
  description: string;
  details?: string[];
}

export interface TerminalLog {
  text: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'input';
  timestamp: string;
}
