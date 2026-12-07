
export interface Activity {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  type: 'program' | 'event' | 'testimony';
}

export interface Member {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  testimony: string;
}

export interface FinancialReport {
  id: string;
  month: string;
  income: number;
  expense: number;
  description: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}

export interface DailyJournal {
  id: string;
  date: string;
  verse: string;
  reflection: string;
}

export interface GrowthMaterial {
  id: string;
  title: string;
  content: string;
  author: string;
  category: string;
  date: string;
}
