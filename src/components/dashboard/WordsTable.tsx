import type { Word } from '../../types/word'
import WordRow from './WordRow'
import Skeleton from '../ui/Skeleton'

type Props = {
  words: Word[]
  isLoading: boolean
}

export default function WordsTable({ words, isLoading }: Props) {

  if (isLoading) {
    return (
      <div className="card-surface grid gap-2 p-3">
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
        <Skeleton className="h-16" />
      </div>
    )
  }

  return (
    <div className="card-surface grid gap-2 p-3">
      {words.map((item) => (
        <WordRow key={item.id} word={item} />
      ))}
    </div>
  )
}
