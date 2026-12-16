import { QuestionInput } from '../schemas/quiz.schema';

type OptionRow = { text: string; isCorrect: boolean; position: number };

/**
 * Converts the API shape of a question into the rows stored in the Option table.*:
 */
export function toOptionRows(question: QuestionInput): OptionRow[] {
  switch (question.type) {
    case 'BOOLEAN':
      return [
        { text: 'True', isCorrect: question.correctAnswer, position: 0 },
        { text: 'False', isCorrect: !question.correctAnswer, position: 1 },
      ];
    case 'INPUT':
      return [{ text: question.correctAnswer, isCorrect: true, position: 0 }];
    case 'CHECKBOX':
      return question.options.map((option, index) => ({
        text: option.text,
        isCorrect: option.isCorrect,
        position: index,
      }));
  }
}
