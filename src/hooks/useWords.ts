import { useCallback, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import type { Word, WordStats, WordStatus } from '../types/word'

const EMPTY_STATS: WordStats = {
  total: 0,
  learning: 0,
  mastered: 0,
}

const wordsCacheByUser = new Map<number, Word[]>()

function buildStats(words: Word[]): WordStats {
  return words.reduce(
    (acc, item) => {
      acc.total += 1
      if (item.status === 'mastered') {
        acc.mastered += 1
      } else {
        acc.learning += 1
      }
      return acc
    },
    { ...EMPTY_STATS },
  )
}

export function useWords(userId: number | undefined) {
  const [words, setWords] = useState<Word[]>([])
  const [isLoadingWords, setIsLoadingWords] = useState(false)
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const wordsById = useMemo(() => {
    const map = new Map<number, Word>()
    for (const word of words) {
      map.set(word.id, word)
    }
    return map
  }, [words])

  const stats = useMemo(() => buildStats(words), [words])

  const loadWords = useCallback(async () => {
    if (!userId) {
      return
    }
    setError(null)

    const cached = wordsCacheByUser.get(userId)
    if (cached) {
      setWords(cached)
      setHasLoadedOnce(true)
      return
    }

    setIsLoadingWords(true)

    const response = await supabase
      .from('words')
      .select('id,user_id,word,translation,source_lang,target_lang,status,created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (response.error) {
      setError(response.error.message)
    } else {
      const loadedWords = (response.data || []) as Word[]
      wordsCacheByUser.set(userId, loadedWords)
      setWords(loadedWords)
      setHasLoadedOnce(true)
    }

    setIsLoadingWords(false)
  }, [userId])

  const addWord = useCallback(
    async (payload: { word: string; translation: string; source_lang: string; target_lang: string }) => {
      if (!userId) {
        throw new Error('Not authenticated')
      }

      const response = await supabase
        .from('words')
        .insert({
          user_id: userId,
          word: payload.word,
          translation: payload.translation,
          source_lang: payload.source_lang,
          target_lang: payload.target_lang,
          status: 'new',
        })
        .select('id,user_id,word,translation,source_lang,target_lang,status,created_at')
        .single<Word>()

      if (response.error || !response.data) {
        throw new Error(response.error?.message || 'Failed to create word')
      }

      setWords((current) => {
        const next = [response.data, ...current]
        wordsCacheByUser.set(userId, next)
        return next
      })
    },
    [userId],
  )

  const markWordStatus = useCallback(async (ids: number[], status: WordStatus) => {
    if (!ids.length) {
      return
    }
    const response = await supabase.from('words').update({ status }).in('id', ids)
    if (response.error) {
      throw new Error(response.error.message)
    }
    setWords((current) => {
      const source =
        current.length > 0
          ? current
          : userId
            ? (wordsCacheByUser.get(userId) || [])
            : []
      const next = source.map((item) => (ids.includes(item.id) ? { ...item, status } : item))
      if (userId) {
        wordsCacheByUser.set(userId, next)
      }
      return next
    })
  }, [userId])

  return {
    words,
    wordsById,
    stats,
    error,
    hasLoadedOnce,
    isLoadingWords,
    loadWords,
    addWord,
    markWordStatus,
  }
}
