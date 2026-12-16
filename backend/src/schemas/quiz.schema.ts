import { z } from 'zod';

const TITLE_MAX_LENGTH = 200;
const QUESTION_TEXT_MAX_LENGTH = 500;
const OPTION_TEXT_MAX_LENGTH = 200;
const MAX_QUESTIONS = 50;
const MIN_CHECKBOX_OPTIONS = 2;
const MAX_CHECKBOX_OPTIONS = 10;

const requiredText = (maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, 'This field is required')
    .max(maxLength, `Must be at most ${maxLength} characters`);

const booleanQuestionSchema = z.object({
  type: z.literal('BOOLEAN'),
  text: requiredText(QUESTION_TEXT_MAX_LENGTH),
  correctAnswer: z.boolean(),
});

const inputQuestionSchema = z.object({
  type: z.literal('INPUT'),
  text: requiredText(QUESTION_TEXT_MAX_LENGTH),
  correctAnswer: requiredText(OPTION_TEXT_MAX_LENGTH),
});

const checkboxOptionSchema = z.object({
  text: requiredText(OPTION_TEXT_MAX_LENGTH),
  isCorrect: z.boolean(),
});

const checkboxQuestionSchema = z.object({
  type: z.literal('CHECKBOX'),
  text: requiredText(QUESTION_TEXT_MAX_LENGTH),
  options: z
    .array(checkboxOptionSchema)
    .min(MIN_CHECKBOX_OPTIONS, `Add at least ${MIN_CHECKBOX_OPTIONS} options`)
    .max(MAX_CHECKBOX_OPTIONS, `Add at most ${MAX_CHECKBOX_OPTIONS} options`)
    .refine((options) => options.some((option) => option.isCorrect), {
      error: 'Mark at least one option as correct',
    }),
});

export const questionSchema = z.discriminatedUnion('type', [
  booleanQuestionSchema,
  inputQuestionSchema,
  checkboxQuestionSchema,
]);

export const createQuizSchema = z.object({
  title: requiredText(TITLE_MAX_LENGTH),
  questions: z
    .array(questionSchema)
    .min(1, 'Add at least one question')
    .max(MAX_QUESTIONS, `Add at most ${MAX_QUESTIONS} questions`),
});

export type QuestionInput = z.infer<typeof questionSchema>;
export type CreateQuizInput = z.infer<typeof createQuizSchema>;
