
export type Subject = 'Physics' | 'Chemistry' | 'Mathematics' | 'Biology';
export type ExamType = 'JEE Main' | 'JEE Advanced' | 'NEET';
export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Question {
  id: string;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctOption: 'A' | 'B' | 'C' | 'D';
  solution: string;
  topic: string;
  difficulty: Difficulty;
  subject: Subject;
}

export interface QuizSession {
  questions: Question[];
  currentQuestionIndex: number;
  userAnswers: Record<string, 'A' | 'B' | 'C' | 'D' | null>;
  startTime: number;
}

export interface ProgressData {
  date: string;
  score: number;
  subject: Subject;
  totalQuestions: number;
}
