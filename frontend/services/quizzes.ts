import { CreateQuizInput } from '@/schemas/quiz.schema';
import { QuizDetails, QuizSummary } from '@/types/quiz';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export type ValidationIssue = {
  path: string;
  message: string;
};

type ErrorResponseBody = {
  message?: string;
  issues?: ValidationIssue[];
};

export class ApiError extends Error {
  readonly status: number;
  readonly issues: ValidationIssue[];

  constructor(status: number, message: string, issues: ValidationIssue[] = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.issues = issues;
  }
}

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`${API_URL}${path}`, init);

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ErrorResponseBody | null;
    throw new ApiError(
      response.status,
      body?.message ?? `Request failed with status ${response.status}`,
      body?.issues,
    );
  }

  return response;
}

export async function getQuizzes(): Promise<QuizSummary[]> {
  const response = await request('/quizzes');
  return (await response.json()) as QuizSummary[];
}

export async function getQuiz(id: string): Promise<QuizDetails> {
  const response = await request(`/quizzes/${id}`);
  return (await response.json()) as QuizDetails;
}

export async function createQuiz(input: CreateQuizInput): Promise<QuizDetails> {
  const response = await request('/quizzes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  return (await response.json()) as QuizDetails;
}

export async function deleteQuiz(id: string): Promise<void> {
  await request(`/quizzes/${id}`, { method: 'DELETE' });
}
