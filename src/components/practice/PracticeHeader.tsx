import Button from '../ui/Button'

type Props = {
  onBack: () => void
}

export default function PracticeHeader({ onBack }: Props) {
  return (
    <header className="card-surface mb-4 flex items-center justify-between px-4 py-3">
      <div>
        <h1 className="font-display text-2xl font-semibold text-slate-900">Practice</h1>
      </div>
      <Button variant="ghost" onClick={onBack}>
        Back
      </Button>
    </header>
  )
}
