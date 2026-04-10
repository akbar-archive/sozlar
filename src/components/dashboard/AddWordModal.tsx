import { useState } from 'react'
import { Languages, PlusCircle } from 'lucide-react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import Modal from '../ui/Modal'

type Props = {
  open: boolean
  onClose: () => void
  onCreate: (payload: {
    word: string
    translation: string
    source_lang: string
    target_lang: string
  }) => Promise<void>
}

const DEFAULT_SOURCE = 'uzbek'
const DEFAULT_TARGET = 'russian'

export default function AddWordModal({ open, onClose, onCreate }: Props) {
  const [word, setWord] = useState('')
  const [translation, setTranslation] = useState('')
  const [sourceLang, setSourceLang] = useState(DEFAULT_SOURCE)
  const [targetLang, setTargetLang] = useState(DEFAULT_TARGET)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!open) {
    return null
  }

  async function handleCreate() {
    setError(null)
    setIsSubmitting(true)
    try {
      await onCreate({
        word: word.trim(),
        translation: translation.trim(),
        source_lang: sourceLang,
        target_lang: targetLang,
      })
      setWord('')
      setTranslation('')
      setSourceLang(DEFAULT_SOURCE)
      setTargetLang(DEFAULT_TARGET)
      onClose()
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Failed to add word')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal open={open} title="Add New Word" onClose={onClose} showFooter={false} maxWidthClassName="max-w-xl">
      <div className="mt-4 grid gap-3">
        <p className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <PlusCircle size={16} />
          Add vocabulary with source and target language
        </p>
        <Input label="Word" value={word} onChange={(event) => setWord(event.target.value)} placeholder="Enter word" />
        <Input
          label="Translation"
          value={translation}
          onChange={(event) => setTranslation(event.target.value)}
          placeholder="Enter translation"
        />

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Languages size={16} />
            Language pair
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <label className="grid gap-1 text-xs text-slate-500">
              Source language
              <select
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                value={sourceLang}
                onChange={(event) => setSourceLang(event.target.value)}
              >
                <option value="uzbek">Uzbek</option>
                <option value="russian">Russian</option>
                <option value="english">English</option>
              </select>
            </label>
            <label className="grid gap-1 text-xs text-slate-500">
              Target language
              <select
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
                value={targetLang}
                onChange={(event) => setTargetLang(event.target.value)}
              >
                <option value="russian">Russian</option>
                <option value="uzbek">Uzbek</option>
                <option value="english">English</option>
              </select>
            </label>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="mt-2 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={isSubmitting || !word.trim() || !translation.trim()} onClick={handleCreate}>
            {isSubmitting ? 'Adding...' : 'Add Word'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
