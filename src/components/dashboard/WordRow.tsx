import { Languages } from 'lucide-react'
import { formatDate } from '../../lib/utils/formatDate'
import type { Word } from '../../types/word'

type Props = {
  word: Word
}

export default function WordRow({ word }: Props) {
  return (
    <div className="grid w-full grid-cols-[1fr_1fr_auto] items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-left transition hover:border-slate-300 hover:bg-white">
      <div>
        <p className="font-semibold text-slate-900">{word.word}</p>
        <p className="inline-flex items-center gap-1 text-xs text-slate-500">
          <Languages size={13} />
          {word.source_lang || '-'} to {word.target_lang || '-'}
        </p>
      </div>
      <p className="text-slate-600">{word.translation}</p>
      <p className="text-xs text-slate-400">{formatDate(word.created_at)}</p>
    </div>
  )
}
