export type WordStatus = 'new' | 'learning' | 'mastered'

export type Word = {
  id: number
  user_id: number | null
  word: string
  translation: string
  source_lang?: string | null
  target_lang?: string | null
  status: WordStatus
  created_at: string | null
}

export type WordStats = {
  total: number
  learning: number
  mastered: number
}
