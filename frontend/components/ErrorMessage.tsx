import { get, useFormState, type FieldPath } from 'react-hook-form';
import type { CreateQuizInput } from '@/schemas/quiz.schema';

type ErrorMessageProps = {
  name: FieldPath<CreateQuizInput>;
};

type ErrorShape = {
  message?: string;
  root?: { message?: string };
};

export function ErrorMessage({ name }: ErrorMessageProps) {
  const { errors } = useFormState<CreateQuizInput>({ name });
  const error = get(errors, name) as ErrorShape | undefined;
  const message = error?.message ?? error?.root?.message;

  if (!message) {
    return null;
  }

  return (
    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}
