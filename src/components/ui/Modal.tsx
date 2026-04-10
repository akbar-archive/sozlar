import type { ReactNode } from 'react'
import Button from './Button'

type ModalProps = {
  open: boolean
  title?: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  showCancel?: boolean
  showFooter?: boolean
  maxWidthClassName?: string
  contentClassName?: string
  children?: ReactNode
  onConfirm?: () => void
  onClose: () => void
}

export default function Modal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  showCancel = true,
  showFooter = true,
  maxWidthClassName = 'max-w-md',
  contentClassName,
  children,
  onConfirm,
  onClose,
}: ModalProps) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/35 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className={['card-surface w-full p-6', maxWidthClassName, contentClassName || ''].join(' ')}
        onClick={(event) => event.stopPropagation()}
      >
        {title && <h2 className="font-display text-xl font-semibold text-slate-900">{title}</h2>}
        {description && <p className="mt-2 text-sm text-slate-600">{description}</p>}

        {children}

        {showFooter && onConfirm && (
          <div className="mt-5 flex justify-end gap-2">
            {showCancel && (
              <Button variant="ghost" onClick={onClose}>
                {cancelLabel}
              </Button>
            )}
            <Button onClick={onConfirm}>{confirmLabel}</Button>
          </div>
        )}
      </div>
    </div>
  )
}
