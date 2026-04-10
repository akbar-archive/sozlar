import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookPlus, Play } from 'lucide-react'
import AddWordModal from '../../components/dashboard/AddWordModal'
import DashboardHeader from '../../components/dashboard/DashboardHeader'
import StatsCards from '../../components/dashboard/StatsCards'
import Button from '../../components/ui/Button'
import WordsTable from '../../components/ui/WordsTable'
import { useAuth } from '../../hooks/useAuth'
import { useWords } from '../../hooks/useWords'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const wordsApi = useWords(user?.id)
  const [showAddWordModal, setShowAddWordModal] = useState(false)

  useEffect(() => {
    wordsApi.loadWords()
  }, [])

  function startPractice() {
    if (!wordsApi.words.length) {
      return
    }
    sessionStorage.setItem('practice_words', JSON.stringify(wordsApi.words))
    navigate('/practice')
  }

  return (
    <main className="page-shell">
      <DashboardHeader onProfile={() => navigate('/me')} />

      <StatsCards stats={wordsApi.stats} isLoading={wordsApi.isLoadingWords && !wordsApi.hasLoadedOnce} />

      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="rounded-xl bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          Words Loaded {wordsApi.words.length}
        </p>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setShowAddWordModal(true)}>
            <span className="inline-flex items-center gap-2">
              <BookPlus size={16} />
              Add Word
            </span>
          </Button>
          <Button disabled={!wordsApi.words.length} onClick={startPractice}>
            <span className="inline-flex items-center gap-2">
              <Play size={16} />
              Start Practice
            </span>
          </Button>
        </div>
      </div>

      {wordsApi.error && <p className="mb-3 text-sm text-red-600">{wordsApi.error}</p>}

      <WordsTable
        words={wordsApi.words}
        className="mt-2"
        isLoading={wordsApi.isLoadingWords && !wordsApi.hasLoadedOnce}
      />

      <AddWordModal
        open={showAddWordModal}
        onClose={() => setShowAddWordModal(false)}
        onCreate={(payload) => wordsApi.addWord(payload)}
      />
    </main>
  )
}
