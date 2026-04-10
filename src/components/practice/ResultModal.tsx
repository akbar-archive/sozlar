import type { PracticeMistake } from '../../types/practice'
import Button from '../ui/Button'

type Props = {
  open: boolean
  correct: number
  incorrect: number
  mistakes: PracticeMistake[]
  onClose: () => void
  onMarkLearned: () => void
}

export default function ResultModal({
  open,
  correct,
  incorrect,
  mistakes,
  onClose,
  onMarkLearned,
}: Props) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/30 p-4" onClick={onClose}>
      <div className="card-surface w-full max-w-2xl p-5" onClick={(event) => event.stopPropagation()}>
        <h2 className="font-display text-2xl font-semibold text-slate-900">Practice results</h2>
        <p className="mt-1 text-sm text-slate-600">
          Correct: {correct} | Incorrect: {incorrect}
        </p>

        <div className="mt-4 max-h-64 overflow-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2">Word</th>
                <th className="px-3 py-2">Your answer</th>
                <th className="px-3 py-2">Correct answer</th>
              </tr>
            </thead>
            <tbody>
              {mistakes.length ? (
                mistakes.map((item) => (
                  <tr key={item.word.id} className="border-t border-slate-100">
                    <td className="px-3 py-2">{item.word.word}</td>
                    <td className="px-3 py-2 text-red-600">{item.userAnswer || '-'}</td>
                    <td className="px-3 py-2 text-emerald-700">{item.correctAnswer}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-3 py-4 text-slate-500" colSpan={3}>
                    No mistakes this round.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button variant="success" onClick={onMarkLearned}>
            Learned
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
