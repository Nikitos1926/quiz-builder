import { useFieldArray, useFormContext } from 'react-hook-form';
import { ErrorMessage } from '@/components/ErrorMessage';
import type { CreateQuizInput } from '@/schemas/quiz.schema';

const MAX_OPTIONS = 10;

type OptionsEditorProps = {
  questionIndex: number;
};

export function OptionsEditor({ questionIndex }: OptionsEditorProps) {
  const { control, register } = useFormContext<CreateQuizInput>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `questions.${questionIndex}.options`,
  });

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-sm font-medium">Options (tick the correct ones)</legend>

      {fields.map((field, optionIndex) => {
        const optionId = `question-${questionIndex}-option-${optionIndex}`;

        return (
          <div key={field.id} className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                aria-label={`Option ${optionIndex + 1} is correct`}
                className="size-4 shrink-0"
                {...register(`questions.${questionIndex}.options.${optionIndex}.isCorrect`)}
              />
              <input
                id={optionId}
                aria-label={`Option ${optionIndex + 1}`}
                placeholder={`Option ${optionIndex + 1}`}
                className="min-w-0 flex-1 rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
                {...register(`questions.${questionIndex}.options.${optionIndex}.text`)}
              />
              <button
                type="button"
                onClick={() => remove(optionIndex)}
                disabled={fields.length <= 2}
                aria-label={`Remove option ${optionIndex + 1}`}
                className="rounded-md px-2 py-1 text-red-600 hover:bg-zinc-100 disabled:opacity-30 dark:hover:bg-zinc-800"
              >
                ✕
              </button>
            </div>
            <ErrorMessage name={`questions.${questionIndex}.options.${optionIndex}.text`} />
          </div>
        );
      })}

      <ErrorMessage name={`questions.${questionIndex}.options`} />

      <button
        type="button"
        onClick={() => append({ text: '', isCorrect: false })}
        disabled={fields.length >= MAX_OPTIONS}
        className="self-start text-sm font-medium text-blue-600 hover:underline disabled:opacity-50 dark:text-blue-400"
      >
        + Add option
      </button>
    </fieldset>
  );
}
