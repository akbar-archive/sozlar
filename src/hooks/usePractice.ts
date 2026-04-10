import { useMemo, useState } from 'react'
import { compareAnswers } from '../lib/utils/compareAnswers'
import type { PracticeAttempt, PracticeMode } from '../types/practice'
import type { Word } from '../types/word'

function getExpected(mode: PracticeMode, word: Word, index: number) {
  if (mode === 'word_to_translation') {
    return {
      prompt: word.word,
      expected: word.translation,
      promptLang: word.source_lang || 'source',
      answerLang: word.target_lang || 'target',
    }
  }
  if (mode === 'translation_to_word') {
    return {
      prompt: word.translation,
      expected: word.word,
      promptLang: word.target_lang || 'target',
      answerLang: word.source_lang || 'source',
    }
  }

  return index % 2 === 0
    ? {
        prompt: word.word,
        expected: word.translation,
        promptLang: word.source_lang || 'source',
        answerLang: word.target_lang || 'target',
      }
    : {
        prompt: word.translation,
        expected: word.word,
        promptLang: word.target_lang || 'target',
        answerLang: word.source_lang || 'source',
      }
}

export function usePractice(words: Word[], mode: PracticeMode) {
  const [index, setIndex] = useState(0)
  const [attempts, setAttempts] = useState<PracticeAttempt[]>([])
  const [lastCheck, setLastCheck] = useState<{ isCorrect: boolean; expected: string } | null>(null)

  const currentWord = words[index]
  const isFinished = index >= words.length

  const currentPrompt = useMemo(() => {
    if (!currentWord) {
      return null
    }
    return getExpected(mode, currentWord, index)
  }, [currentWord, index, mode])

  function submitAnswer(answer: string) {
    if (!currentWord || !currentPrompt) {
      return
    }

    const isCorrect = compareAnswers(answer, currentPrompt.expected, true)

    setAttempts((current) => [
      ...current,
      {
        wordId: currentWord.id,
        expected: currentPrompt.expected,
        answer,
        isCorrect,
      },
    ])
    setLastCheck({ isCorrect, expected: currentPrompt.expected })
  }

  function markAsCorrectAnyway() {
    setAttempts((current) => {
      if (!current.length) {
        return current
      }
      const next = [...current]
      next[next.length - 1] = { ...next[next.length - 1], isCorrect: true }
      return next
    })
    setLastCheck((current) => (current ? { ...current, isCorrect: true } : current))
  }

  function moveNext() {
    setIndex((current) => current + 1)
    setLastCheck(null)
  }

  const summary = useMemo(() => {
    const incorrect = attempts.filter((item) => !item.isCorrect)
    return {
      correctCount: attempts.length - incorrect.length,
      incorrectCount: incorrect.length,
      mistakes: incorrect,
    }
  }, [attempts])

  return {
    currentWord,
    currentPrompt,
    attempts,
    index,
    isFinished,
    lastCheck,
    summary,
    submitAnswer,
    moveNext,
    markAsCorrectAnyway,
  }
}
