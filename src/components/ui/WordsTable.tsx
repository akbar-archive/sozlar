import type { ReactNode } from 'react'
import type { Word } from '../../types/word'

type RowResult = 'mistake' | 'correct'

type Props = {
  words: Word[]
  isLoading?: boolean
  selectable?: boolean
  selectedIds?: Set<number>
  onToggleSelect?: (id: number) => void
  resultById?: Map<number, RowResult>
  actionHeader?: string
  renderRowAction?: (word: Word) => ReactNode
  className?: string
}

function languageLabel(lang: string | null | undefined) {
  const normalized = (lang || '').toLowerCase()
  if (normalized === 'uzbek' || normalized === 'uz') {
    return 'uz'
  }
  if (normalized === 'russian' || normalized === 'ru') {
    return 'ru'
  }
  if (normalized === 'english' || normalized === 'en') {
    return 'en'
  }
  return normalized || '--'
}

function languageFlag(langCode: string) {
  if (langCode === 'uz') {
    return '🇺🇿'
  }
  if (langCode === 'ru') {
    return '🇷🇺'
  }
  if (langCode === 'en') {
    return '🇬🇧'
  }
  return '🏳️'
}

export default function WordsTable({
  words,
  isLoading = false,
  selectable = false,
  selectedIds,
  onToggleSelect,
  resultById,
  actionHeader,
  renderRowAction,
  className,
}: Props) {
  if (isLoading) {
    return (
      <div className={className}>
        <div className="card-surface overflow-x-auto p-3">
          <div className="space-y-2">
            <div className="h-8 animate-pulse rounded-xl bg-slate-200" />
            <div className="h-8 animate-pulse rounded-xl bg-slate-200" />
            <div className="h-8 animate-pulse rounded-xl bg-slate-200" />
            <div className="h-8 animate-pulse rounded-xl bg-slate-200" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="card-surface overflow-x-auto">
        <table className="min-w-[560px] w-full table-fixed text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="w-[34%] px-3 py-2 font-semibold">Word</th>
              <th className="w-[34%] px-3 py-2 font-semibold">Translation</th>
              <th className="w-[20%] px-3 py-2 font-semibold">Lang</th>
              {resultById && <th className="w-[12%] px-3 py-2 font-semibold">Result</th>}
              {renderRowAction && <th className="w-[14%] px-3 py-2 font-semibold">{actionHeader || 'Action'}</th>}
            </tr>
          </thead>
          <tbody>
            {words.map((item) => {
              const source = languageLabel(item.source_lang)
              const target = languageLabel(item.target_lang)
              const selected = selectedIds?.has(item.id) ?? false
              const result = resultById?.get(item.id)

              return (
                <tr
                  key={item.id}
                  className={[
                    'border-t border-slate-100',
                    selectable ? 'cursor-pointer select-none active:bg-slate-50' : '',
                    selectable && selected ? 'bg-blue-50/70' : '',
                  ].join(' ')}
                  onClick={selectable ? () => onToggleSelect?.(item.id) : undefined}
                >
                  <td className="px-3 py-2 text-base font-semibold text-slate-900">{item.word}</td>
                  <td className="px-3 py-2 text-base text-slate-700">{item.translation}</td>
                  <td className="px-3 py-2 text-sm text-slate-600">
                    {languageFlag(source)} {source} -&gt; {languageFlag(target)} {target}
                  </td>
                  {resultById && (
                    <td className="px-3 py-2">
                      {result === 'mistake' ? (
                        <span className="rounded-md bg-red-50 px-2 py-1 text-xs text-red-700">mistake</span>
                      ) : (
                        <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-700">correct</span>
                      )}
                    </td>
                  )}
                  {renderRowAction && <td className="px-3 py-2">{renderRowAction(item)}</td>}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
