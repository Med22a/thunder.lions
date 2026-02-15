
export type AppStep = 'AUTH' | 'ONBOARDING' | 'QUIZ' | 'DASHBOARD' | 'LEARNING' | 'LEGAL_HELP' | 'COMMUNITY';

export type Language = 'ar' | 'fr' | 'tn';
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface User {
  username: string;
  email: string;
  birthDate?: string;
  residence?: string;
}

export interface Platform {
  id: string;
  name: string;
  description: string;
  icon: string;
  commonAttacks: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface HistoryItem {
  id: string;
  platformName: string;
  question: string;
  answer: string;
  timestamp: Date;
}

export interface Experience {
  id: string;
  username: string;
  story: string;
  timestamp: Date;
  tag: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
