'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type SidePanelProps = {
  open: boolean
  onClose: () => void
  labelledBy: string
  children: ReactNode
  className?: string
}

export function SidePanel({
  open,
  onClose,
  labelledBy,
  children,
  className = 'max-w-[420px]',
}: SidePanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      className={`side-panel fixed inset-y-3 right-3 left-auto m-0 h-auto max-h-none w-[calc(100vw-1.5rem)] overflow-hidden rounded-[26px] border border-white/10 p-0 text-foreground shadow-[0_36px_100px_-22px_rgba(0,0,0,0.95)] ${className}`}
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {children}
    </dialog>
  )
}
