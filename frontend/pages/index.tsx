import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Quiz Builder</title>
      </Head>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-12 sm:px-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Quizzes</h1>
        </header>
        <p className="text-zinc-500">No quizzes yet.</p>
      </main>
    </>
  );
}
