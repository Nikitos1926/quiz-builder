import { Router } from 'express';
import { createQuizSchema } from '../schemas/quiz.schema';
import { prisma } from '../lib/prisma';
import { toOptionRows } from '../services/quiz.mapper';

export const quizzesRouter = Router();

const quizDetailsInclude = {
  questions: {
    orderBy: { position: 'asc' },
    include: {
      options: {
        orderBy: { position: 'asc' },
      },
    },
  },
} as const;

quizzesRouter.post('/', async (req, res) => {
  const result = createQuizSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({
      message: 'Validation failed',
      issues: result.error.issues.map((issue) => ({
        path: issue.path.map(String).join('.'),
        message: issue.message,
      })),
    });
    return;
  }

  const { title, questions } = result.data;

  const quiz = await prisma.quiz.create({
    data: {
      title,
      questions: {
        create: questions.map((question, index) => ({
          type: question.type,
          text: question.text,
          position: index,
          options: { create: toOptionRows(question) },
        })),
      },
    },
    include: quizDetailsInclude,
  });

  res.status(201).json(quiz);
});

quizzesRouter.get('/', async (_req, res) => {
  const quizzes = await prisma.quiz.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      createdAt: true,
      _count: { select: { questions: true } },
    },
  });

  res.json(
    quizzes.map(({ _count, ...quiz }) => ({
      ...quiz,
      questionCount: _count.questions,
    })),
  );
});

quizzesRouter.get('/:id', async (req, res) => {
  const quiz = await prisma.quiz.findUnique({
    where: { id: req.params.id },
    include: quizDetailsInclude,
  });

  if (!quiz) {
    res.status(404).json({ message: 'Quiz not found' });
    return;
  }

  res.json(quiz);
});

quizzesRouter.delete('/:id', async (req, res) => {
  const { count } = await prisma.quiz.deleteMany({
    where: { id: req.params.id },
  });

  if (count === 0) {
    res.status(404).json({ message: 'Quiz not found' });
    return;
  }

  res.status(204).end();
});
