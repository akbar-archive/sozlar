import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Play, Table2 } from 'lucide-react'
import PracticeCard from '../../components/practice/PracticeCard'
import PracticeHeader from '../../components/practice/PracticeHeader'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import WordsTable from '../../components/ui/WordsTable'
import { useAuth } from '../../hooks/useAuth'
import { usePractice } from '../../hooks/usePractice'
import { useWords } from '../../hooks/useWords'
import type { PracticeMode } from '../../types/practice'
import type { Word } from '../../types/word'

export default function PracticePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const wordsApi = useWords(user?.id)
  const [mode] = useState<PracticeMode>('random')
  const [answer, setAnswer] = useState('')
  const [hasStarted, setHasStarted] = useState(false)
  const [showBackConfirm, setShowBackConfirm] = useState(false)

  const practiceWords = useMemo(() => {
    const raw = sessionStorage.getItem('practice_words')
    if (!raw) {
      return []
    }
    try {
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) {
        return []
      }
      return parsed
    } catch {
      return []
    }
  }, [])

  const [selectedIds, setSelectedIds] = useState<Set<number>>(
    new Set(practiceWords.map((item: Word) => item.id)),
  )

  const selectedWords = useMemo(
    () => practiceWords.filter((item: Word) => selectedIds.has(item.id)),
    [practiceWords, selectedIds],
  )

  const practice = usePractice(selectedWords, mode)

  const resultById = useMemo(() => {
    const map = new Map<number, 'mistake' | 'correct'>()
    for (const attempt of practice.attempts) {
      map.set(attempt.wordId, attempt.isCorrect ? 'correct' : 'mistake')
    }
    return map
  }, [practice.attempts])

  const orderedResultWords = useMemo(() => {
    return [...selectedWords].sort((a, b) => {
      const aRank = resultById.get(a.id) === 'mistake' ? 0 : 1
      const bRank = resultById.get(b.id) === 'mistake' ? 0 : 1
      return aRank - bRank
    })
  }, [resultById, selectedWords])

  if (!practiceWords.length) {
    return <Navigate to="/dashboard" replace />
  }

  function toggleSelected(id: number) {
    setSelectedIds((current) => {
      const next = new Set(current)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <main className="page-shell">
      <PracticeHeader onBack={() => setShowBackConfirm(true)} />

      {!hasStarted && (
        <section className="card-surface space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-1.5 text-sm text-slate-700">
              <Table2 size={16} />
              <span>
                Selected: <strong>{selectedWords.length}</strong>
              </span>
            </div>
            <div className="flex gap-2">
              <Button disabled={!selectedWords.length} onClick={() => setHasStarted(true)}>
                <span className="inline-flex items-center gap-2">
                  <Play size={16} />
                  Start Test
                </span>
              </Button>
            </div>
          </div>

          <WordsTable
            words={practiceWords}
            selectable
            selectedIds={selectedIds}
            onToggleSelect={toggleSelected}
          />
        </section>
      )}

      {hasStarted && !practice.isFinished && practice.currentWord && practice.currentPrompt && (
        <PracticeCard
          prompt={practice.currentPrompt.prompt}
          promptLang={practice.currentPrompt.promptLang}
          answerLang={practice.currentPrompt.answerLang}
          answer={answer}
          lastCheck={practice.lastCheck}
          onAnswerChange={setAnswer}
          onCheck={() => practice.submitAnswer(answer)}
          onCorrectAnyway={practice.markAsCorrectAnyway}
          onNext={() => {
            setAnswer('')
            practice.moveNext()
          }}
        />
      )}

      {hasStarted && practice.isFinished && (
        <section className="space-y-3">
          <div className="card-surface p-4">
            <h2 className="font-display text-xl font-semibold text-slate-900">Results</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-xl bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                Correct {practice.summary.correctCount}
              </span>
              <span className="rounded-xl bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
                Incorrect {practice.summary.incorrectCount}
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="ghost" onClick={() => navigate('/dashboard', { replace: true })}>
                Back to dashboard
              </Button>
            </div>
          </div>

          <WordsTable
            words={orderedResultWords}
            resultById={resultById}
            actionHeader="Action"
            renderRowAction={(word) => {
              if (resultById.get(word.id) !== 'correct') {
                return null
              }
              return (
                <Button
                  variant="success"
                  className="px-2 py-1 text-xs"
                  onClick={async (event) => {
                    event.stopPropagation()
                    await wordsApi.markWordStatus([word.id], 'mastered')
                  }}
                >
                  Learned
                </Button>
              )
            }}
          />
        </section>
      )}

      <Modal
        open={showBackConfirm}
        title="Leave practice?"
        description="Your current practice progress will be lost."
        confirmLabel="Leave"
        cancelLabel="Stay"
        onClose={() => setShowBackConfirm(false)}
        onConfirm={() => {
          setShowBackConfirm(false)
          navigate('/dashboard', { replace: true })
        }}
      />
    </main>
  )
}
