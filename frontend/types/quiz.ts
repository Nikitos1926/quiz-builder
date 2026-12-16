import { QuestionInput } from '@/schemas/quiz.schema';

export type QuestionType = QuestionInput['type'];

export type QuizSummary = {
  id: string;
  title: string;
  createdAt: string;
  questionCount: number;
};

export type QuizOption = {
  id: string;
  questionId: string;
  text: string;
  isCorrect: boolean;
  position: number;
};

export type QuizQuestion = {
  id: string;
  quizId: string;
  type: QuestionType;
  text: string;
  position: number;
  options: QuizOption[];
};

export type QuizDetails = {
  id: string;
  title: string;
  createdAt: string;
  questions: QuizQuestion[];
};
