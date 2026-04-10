import clsx from 'clsx'
import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export default function Input({ className, label, error, ...props }: InputProps) {
  return (
    <label className="grid gap-2 text-sm">
      {label && <span className="font-semibold text-slate-700">{label}</span>}
      <input
        className={clsx(
          'w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-slate-800 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100',
          className,
        )}
        {...props}
      />
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  )
}
