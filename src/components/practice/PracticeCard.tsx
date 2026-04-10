import AnswerInput from './AnswerInput'
import Button from '../ui/Button'

type Props = {
  prompt: string
  promptLang: string
  answerLang: string
  answer: string
  lastCheck: { isCorrect: boolean; expected: string } | null
  onAnswerChange: (value: string) => void
  onCheck: () => void
  onNext: () => void
  onCorrectAnyway: () => void
}

export default function PracticeCard({
  prompt,
  promptLang,
  answerLang,
  answer,
  lastCheck,
  onAnswerChange,
  onCheck,
  onNext,
  onCorrectAnyway,
}: Props) {
  const languageHint = `${promptLang} -> ${answerLang}`

  return (
    <section className="card-surface p-5">
      <h2 className="font-display text-3xl font-semibold text-slate-900">{prompt}</h2>
      <p className="mt-1 text-xs text-slate-500">Translate {languageHint}</p>

      <div className="mt-5 space-y-3">
        <AnswerInput value={answer} onChange={onAnswerChange} onSubmit={onCheck} disabled={Boolean(lastCheck)} />

        <div
          className={[
            'overflow-hidden rounded-2xl px-3 transition-all duration-200',
            lastCheck ? 'max-h-24 py-2 opacity-100' : 'max-h-0 py-0 opacity-0',
          ].join(' ')}
        >
          {lastCheck && lastCheck.isCorrect && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-700">
              <p>Correct. Great recall.</p>
              <p className="text-sm text-emerald-800">Correct answer: {lastCheck.expected}</p>
            </div>
          )}

          {lastCheck && !lastCheck.isCorrect && (
            <div className="space-y-2 rounded-2xl border border-red-200 bg-red-50 px-3 py-2 text-red-700">
              <p>Incorrect. Correct answer: {lastCheck.expected}</p>
              <Button variant="ghost" onClick={onCorrectAnyway}>
                Mark as correct anyway
              </Button>
            </div>
          )}
        </div>

        <Button
          className="w-full transition-all duration-200"
          disabled={!lastCheck && !answer.trim()}
          onClick={lastCheck ? onNext : onCheck}
        >
          {lastCheck ? 'Next' : 'Check'}
        </Button>
      </div>
    </section>
  )
}
