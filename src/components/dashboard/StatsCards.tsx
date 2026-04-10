import Skeleton from '../ui/Skeleton'
import type { WordStats } from '../../types/word'

type Props = {
  stats: WordStats
  isLoading: boolean
}

export default function StatsCards({ stats, isLoading }: Props) {
  if (isLoading) {
    return (
      <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
        <Skeleton className="h-24" />
      </div>
    )
  }

  return (
    <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
      <div className="card-surface p-4">
        <p className="text-sm text-slate-500">Total words</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">{stats.total}</p>
      </div>
      <div className="card-surface p-4">
        <p className="text-sm text-slate-500">Learning</p>
        <p className="mt-1 text-2xl font-bold text-blue-700">{stats.learning}</p>
      </div>
      <div className="card-surface p-4">
        <p className="text-sm text-slate-500">Mastered</p>
        <p className="mt-1 text-2xl font-bold text-emerald-700">{stats.mastered}</p>
      </div>
    </div>
  )
}
