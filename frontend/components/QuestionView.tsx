import type { QuestionType, QuizQuestion } from '@/types/quiz';

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  BOOLEAN: 'True / False',
  INPUT: 'Short answer',
  CHECKBOX: 'Multiple choice',
};

type QuestionViewProps = {
  question: QuizQuestion;
  number: number;
};

export function QuestionView({ question, number }: QuestionViewProps) {
  return (
    <li className="flex flex-col gap-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <p className="text-sm text-zinc-500">
        Question {number} - {QUESTION_TYPE_LABELS[question.type]}
      </p>
      <p className="font-medium">{question.text}</p>

      {question.type === 'INPUT' ? (
        <p className="text-sm">
          Correct answer: <strong>{question.options[0]?.text}</strong>
        </p>
      ) : (
        <ul className="flex flex-col gap-1">
          {question.options.map((option) => (
            <li
              key={option.id}
              className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                option.isCorrect
                  ? 'bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-300'
                  : 'bg-zinc-50 dark:bg-zinc-900'
              }`}
            >
              <span aria-hidden="true">{option.isCorrect ? '✓' : '✕'}</span>
              <span className="min-w-0 wrap-break-word">{option.text}</span>
              {option.isCorrect && <span className="ml-auto text-xs font-medium">Correct</span>}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
