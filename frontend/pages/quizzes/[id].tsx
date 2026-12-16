import type { GetServerSideProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { QuestionView } from '@/components/QuestionView';
import { ApiError, getQuiz } from '@/services/quizzes';
import type { QuizDetails } from '@/types/quiz';

type QuizPageProps = {
  quiz: QuizDetails;
};

export const getServerSideProps: GetServerSideProps<QuizPageProps, { id: string }> = async ({
  params,
}) => {
  if (!params) {
    return { notFound: true };
  }

  try {
    const quiz = await getQuiz(params.id);
    return { props: { quiz } };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return { notFound: true };
    }
    throw error;
  }
};

export default function QuizPage({ quiz }: QuizPageProps) {
  const questionLabel = quiz.questions.length === 1 ? 'question' : 'questions';

  return (
    <>
      <Head>
        <title>{`${quiz.title} - Quiz Builder`}</title>
      </Head>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
        <Link href="/quizzes" className="text-sm text-zinc-500 hover:underline">
          Back to quizzes
        </Link>
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold break-words">{quiz.title}</h1>
          <p className="text-zinc-500">
            {quiz.questions.length} {questionLabel}
          </p>
        </header>
        <ol className="flex flex-col gap-4">
          {quiz.questions.map((question, index) => (
            <QuestionView key={question.id} question={question} number={index + 1} />
          ))}
        </ol>
      </main>
    </>
  );
}
