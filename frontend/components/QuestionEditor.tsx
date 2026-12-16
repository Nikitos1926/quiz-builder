import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { ErrorMessage } from '@/components/ErrorMessage';
import { OptionsEditor } from '@/components/OptionsEditor';
import type { CreateQuizInput } from '@/schemas/quiz.schema';
import type { QuestionType } from '@/types/quiz';
import { TrashIcon } from './TrashIcon';

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  BOOLEAN: 'True / False',
  INPUT: 'Short answer',
  CHECKBOX: 'Multiple choice',
};

type QuestionEditorProps = {
  index: number;
  canRemove: boolean;
  onRemove: () => void;
  onTypeChange: (type: QuestionType) => void;
};

export function QuestionEditor({ index, canRemove, onRemove, onTypeChange }: QuestionEditorProps) {
  const { control, register } = useFormContext<CreateQuizInput>();
  const type = useWatch({ control, name: `questions.${index}.type` });
  const idPrefix = `question-${index}`;

  return (
    <li className="flex flex-col gap-4 rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-medium">Question {index + 1}</h2>
        <div className="flex items-center gap-2">
          <label htmlFor={`${idPrefix}-type`} className="sr-only">
            Question {index + 1} type
          </label>
          <select
            id={`${idPrefix}-type`}
            value={type}
            onChange={(event) => onTypeChange(event.target.value as QuestionType)}
            className="rounded-md border border-zinc-300 px-2 py-1.5 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            {Object.entries(QUESTION_TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onRemove}
            disabled={!canRemove}
            aria-label={`Remove question ${index + 1}`}
            title="Remove question"
            className="rounded-md p-2 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30 dark:text-red-400 dark:hover:bg-red-950"
          >
            <TrashIcon className="size-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`${idPrefix}-text`} className="text-sm font-medium">
          Question text
        </label>
        <input
          id={`${idPrefix}-text`}
          className="rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
          {...register(`questions.${index}.text`)}
        />
        <ErrorMessage name={`questions.${index}.text`} />
      </div>

      {type === 'BOOLEAN' && (
        <Controller
          control={control}
          name={`questions.${index}.correctAnswer`}
          render={({ field }) => (
            <fieldset className="flex flex-col gap-1">
              <legend className="mb-1 text-sm font-medium">Correct answer</legend>
              <div className="flex gap-6">
                {[true, false].map((value) => (
                  <label key={String(value)} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={field.name}
                      checked={field.value === value}
                      onChange={() => field.onChange(value)}
                      onBlur={field.onBlur}
                    />
                    {value ? 'True' : 'False'}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        />
      )}

      {type === 'INPUT' && (
        <div className="flex flex-col gap-1">
          <label htmlFor={`${idPrefix}-answer`} className="text-sm font-medium">
            Correct answer
          </label>
          <input
            id={`${idPrefix}-answer`}
            className="rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
            {...register(`questions.${index}.correctAnswer`)}
          />
          <ErrorMessage name={`questions.${index}.correctAnswer`} />
        </div>
      )}

      {type === 'CHECKBOX' && <OptionsEditor questionIndex={index} />}
    </li>
  );
}
