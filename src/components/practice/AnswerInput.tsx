import type { FormEvent } from 'react'
import Input from '../ui/Input'

type Props = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
}

export default function AnswerInput({ value, onChange, onSubmit, disabled }: Props) {
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Type your answer"
        autoFocus
        disabled={disabled}
      />
    </form>
  )
}
