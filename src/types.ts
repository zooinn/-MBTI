export type MBTI = 'ENTJ' | 'INTJ' | 'ENFJ' | 'INFJ' | 'ENTP' | 'INTP' | 'ENFP' | 'INFP' | 'ESTJ' | 'ISTJ' | 'ESFJ' | 'ISFJ' | 'ESTP' | 'ISTP' | 'ESFP' | 'ISFP';

export interface SajuProfile {
  mbti: MBTI;
  name: string;
  sajuEnergy: string; // e.g. "목(木) 기운", "화(火) 기운"
  soulArchitecture: string; // e.g. "Soul Architecture"
  luckScore: number;
}

export interface DiaryLog {
  id: string;
  date: string; // YYYY-MM-DD
  rawText: string;
  mbti: MBTI;
  sajuInsight: string;
  moodIndex: number; // 1-100
  luckIndex: number; // 1-100
  symbol: 'circle' | 'change_history' | 'bolt' | 'square';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  deepAnalysis?: boolean;
}
