import { zodResolver } from '@hookform/resolvers/zod';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { ErrorMessage } from '@/components/ErrorMessage';
import { QuestionEditor } from '@/components/QuestionEditor';
import { createQuizSchema, type CreateQuizInput, type QuestionInput } from '@/schemas/quiz.schema';
import { ApiError, createQuiz } from '@/services/quizzes';
import type { QuestionType } from '@/types/quiz';

const MAX_QUESTIONS = 50;

function createEmptyQuestion(type: QuestionType, text = ''): QuestionInput {
  switch (type) {
    case 'BOOLEAN':
      return { type, text, correctAnswer: true };
    case 'INPUT':
      return { type, text, correctAnswer: '' };
    case 'CHECKBOX':
      return {
        type,
        text,
        options: [
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
        ],
      };
  }
}

const defaultValues: CreateQuizInput = {
  title: '',
  questions: [createEmptyQuestion('INPUT')],
};

export default function CreateQuizPage() {
  const router = useRouter();
  const form = useForm<CreateQuizInput>({
    resolver: zodResolver(createQuizSchema),
    defaultValues,
  });
  const {
    control,
    register,
    handleSubmit,
    getValues,
    setError,
    formState: { errors, isSubmitting },
  } = form;
  const { fields, append, remove, update } = useFieldArray({ control, name: 'questions' });

  function handleTypeChange(index: number, type: QuestionType) {
    update(index, createEmptyQuestion(type, getValues(`questions.${index}.text`)));
  }

  async function onSubmit(values: CreateQuizInput) {
    try {
      const quiz = await createQuiz(values);
      await router.push(`/quizzes/${quiz.id}`);
    } catch (error) {
      const message =
        error instanceof ApiError && error.issues.length > 0
          ? error.issues.map((issue) => `${issue.path}: ${issue.message}`).join('; ')
          : 'Could not save the quiz. Please try again.';
      setError('root.server', { message });
    }
  }

  return (
    <>
      <Head>
        <title>Create quiz - Quiz Builder</title>
      </Head>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
        <Link href="/quizzes" className="text-sm text-zinc-500 hover:underline">
          Back to quizzes
        </Link>
        <h1 className="text-2xl font-semibold">Create quiz</h1>

        <FormProvider {...form}>
          <form
            noValidate
            onSubmit={(event) => void handleSubmit(onSubmit)(event)}
            className="flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="title" className="text-sm font-medium">
                Title
              </label>
              <input
                id="title"
                className="rounded-md border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
                {...register('title')}
              />
              <ErrorMessage name="title" />
            </div>

            <ol className="flex flex-col gap-4">
              {fields.map((field, index) => (
                <QuestionEditor
                  key={field.id}
                  index={index}
                  canRemove={fields.length > 1}
                  onRemove={() => remove(index)}
                  onTypeChange={(type) => handleTypeChange(index, type)}
                />
              ))}
            </ol>
            <ErrorMessage name="questions" />

            <button
              type="button"
              onClick={() => append(createEmptyQuestion('INPUT'))}
              disabled={fields.length >= MAX_QUESTIONS}
              className="self-start rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 disabled:opacity-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              + Add question
            </button>

            {errors.root?.server && (
              <p
                role="alert"
                className="rounded-md bg-red-50 p-3 text-red-700 dark:bg-red-950 dark:text-red-300"
              >
                {errors.root.server.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-md bg-foreground px-4 py-2 font-medium text-background hover:opacity-90 disabled:opacity-50 sm:self-end"
            >
              {isSubmitting ? 'Saving...' : 'Save quiz'}
            </button>
          </form>
        </FormProvider>
      </main>
    </>
  );
}
