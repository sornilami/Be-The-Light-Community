import { QuizQuestion } from '../types';

export interface DailyVerseResponse {
  verse: string;
  reference: string;
  devotional: string;
}

async function parseErrorMessage(response: Response, fallback: string): Promise<string> {
  try {
    const data = await response.json();
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error;
    }
  } catch {
    // Ignore JSON parse errors on non-JSON error responses
  }
  return fallback;
}

export const getBibleQuiz = async (): Promise<QuizQuestion[]> => {
  const response = await fetch('/api/gemini/bible-quiz', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const message = await parseErrorMessage(response, 'Gagal memuat kuis Alkitab.');
    throw new Error(message);
  }

  const data = await response.json();
  return data.questions as QuizQuestion[];
};

export const getDailyVerse = async (): Promise<DailyVerseResponse> => {
  const response = await fetch('/api/gemini/daily-verse', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });

  if (!response.ok) {
    const message = await parseErrorMessage(response, 'Gagal memuat renungan harian.');
    throw new Error(message);
  }

  return (await response.json()) as DailyVerseResponse;
};
