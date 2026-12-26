import type { QuizQuestion } from '~/data/quiz'

export function normalizeAnswer(value: string): string {
  return value.trim().toLowerCase()
}

export function isCorrectAnswer(question: QuizQuestion, value: string): boolean {
  if (question.kind === 'choice') {
    return value === question.correctOptionId
  }

  const normalized = normalizeAnswer(value)
  return question.acceptedAnswers.some((answer) => normalizeAnswer(answer) === normalized)
}

export function getAnswerLabel(question: QuizQuestion, value: string): string {
  if (!value) {
    return 'No answer'
  }

  if (question.kind === 'choice') {
    return question.options.find((option) => option.id === value)?.label ?? value
  }

  return value
}
