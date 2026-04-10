import Button from '../ui/Button'
import { UserRound } from 'lucide-react'

type Props = {
  onProfile: () => void
}

export default function DashboardHeader({ onProfile }: Props) {
  return (
    <header className="card-surface mb-5 flex items-center justify-between px-4 py-3">
      <div>
        <h1 className="font-display text-2xl font-semibold text-slate-900">Sozlar</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" onClick={onProfile}>
          <span className="inline-flex items-center gap-2">
            <UserRound size={16} />
          Profile
          </span>
        </Button>
      </div>
    </header>
  )
}
