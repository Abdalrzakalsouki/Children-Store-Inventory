import { type ReactNode, type RefObject, useEffect, useRef } from 'react'
import styles from './SidePanel.module.css'

type SidePanelProps = {
  open: boolean
  onClose: () => void
  /** Focused when the panel opens. */
  initialFocus?: RefObject<HTMLElement | null>
  labelledBy: string
  describedBy?: string
  children: ReactNode
}

/** Native modal dialog: the browser handles Esc, the focus trap and returning focus. */
export function SidePanel({
  open,
  onClose,
  initialFocus,
  labelledBy,
  describedBy,
  children,
}: SidePanelProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const pressedScrim = useRef(false)

  useEffect(() => {
    const dialog = ref.current
    if (open) {
      dialog?.showModal()
      initialFocus?.current?.focus()
    } else {
      dialog?.close()
    }
  }, [open, initialFocus])

  return (
    <dialog
      ref={ref}
      className={styles.panel}
      aria-labelledby={labelledBy}
      aria-describedby={describedBy}
      onClose={onClose}
      // The content fills the dialog, so events on the dialog itself come from the scrim.
      // The press must start there too, or selecting text and letting go outside would close the panel.
      onPointerDown={(event) => {
        pressedScrim.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedScrim.current && event.target === event.currentTarget) onClose()
      }}
    >
      <div className={styles.content}>{children}</div>
    </dialog>
  )
}
