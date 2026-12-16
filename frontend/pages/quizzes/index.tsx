import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import { QuizCard } from '@/components/QuizCard';
import { deleteQuiz, getQuizzes } from '@/services/quizzes';
import type { QuizSummary } from '@/types/quiz';

type HomeProps = {
  quizzes: QuizSummary[];
  loadError: string | null;
};

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  try {
    const quizzes = await getQuizzes();
    return { props: { quizzes, loadError: null } };
  } catch {
    return { props: { quizzes: [], loadError: 'Could not load quizzes. Is the API running?' } };
  }
};

export default function Home({ quizzes: initialQuizzes, loadError }: HomeProps) {
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleDelete(quiz: QuizSummary) {
    if (!window.confirm(`Delete "${quiz.title}"? This cannot be undone.`)) {
      return;
    }

    setDeletingId(quiz.id);
    setDeleteError(null);

    try {
      await deleteQuiz(quiz.id);
      setQuizzes((current) => current.filter((item) => item.id !== quiz.id));
    } catch {
      setDeleteError(`Could not delete "${quiz.title}". Please try again.`);
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <Head>
        <title>Quiz Builder</title>
      </Head>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold">Quizzes</h1>
          <Link
            href="/create"
            className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90"
          >
            Create quiz
          </Link>
        </header>

        {loadError && (
          <p
            role="alert"
            className="rounded-md bg-red-50 p-3 text-red-700 dark:bg-red-950 dark:text-red-300"
          >
            {loadError}
          </p>
        )}

        {deleteError && (
          <p
            role="alert"
            className="rounded-md bg-red-50 p-3 text-red-700 dark:bg-red-950 dark:text-red-300"
          >
            {deleteError}
          </p>
        )}

        {!loadError && quizzes.length === 0 && (
          <p className="text-zinc-500">No quizzes yet. Create your first one.</p>
        )}

        {quizzes.length > 0 && (
          <ul className="flex flex-col gap-3">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
                isDeleting={deletingId === quiz.id}
                onDelete={(item) => void handleDelete(item)}
              />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
