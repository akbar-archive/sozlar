import type { Word } from './word'

export type PracticeMode = 'word_to_translation' | 'translation_to_word' | 'random'

export type PracticeAttempt = {
  wordId: number
  expected: string
  answer: string
  isCorrect: boolean
}

export type PracticeMistake = {
  word: Word
  userAnswer: string
  correctAnswer: string
}
