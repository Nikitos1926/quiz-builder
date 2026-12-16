import { QuizSummary } from '@/types/quiz';
import Link from 'next/link';
import { TrashIcon } from './TrashIcon';

type QuizCardProps = {
  quiz: QuizSummary;
  isDeleting: boolean;
  onDelete: (quiz: QuizSummary) => void;
};

export function QuizCard({ quiz, isDeleting, onDelete }: QuizCardProps) {
  const questionLabel = quiz.questionCount === 1 ? 'question' : 'questions';

  return (
    <li className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
      <div className="min-w-0">
        <Link
          href={`/quizzes/${quiz.id}`}
          className="block truncate text-lg font-medium hover:underline"
        >
          {quiz.title}
        </Link>
        <p className="text-sm text-zinc-500">
          {quiz.questionCount} {questionLabel}
        </p>
      </div>
      <button
        type="button"
        aria-label={`Delete quiz "${quiz.title}"`}
        title="Delete quiz"
        onClick={() => onDelete(quiz)}
        disabled={isDeleting}
        className="self-start rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto dark:border-red-900 dark:hover:bg-red-950"
      >
        <TrashIcon className="size-5" />
      </button>
    </li>
  );
}
