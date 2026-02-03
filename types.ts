export enum RiskLevel {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  DANGEROUS = 'DANGEROUS',
  UNKNOWN = 'UNKNOWN'
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  summary: string;
  redFlags: string[];
  technicalDetails: string;
  educationalTip: string;
  timestamp: string;
}

export interface HistoryItem extends AnalysisResult {
  id: string;
  originalContent: string;
  type: 'link' | 'text' | 'email';
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface UserSettings {
  theme: 'light' | 'dark';
  sensitivity: 'standard' | 'high';
  notifications: boolean;
  autoClearHistory: boolean;
}