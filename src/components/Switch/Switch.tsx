import type { ComponentProps } from 'react'
import styles from './Switch.module.css'

type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'role'> & { label: string }

/** The label is part of the click target. A native checkbox exposes the checked state. */
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className={styles.row}>
      {label}
      <input type="checkbox" role="switch" className={styles.switch} {...props} />
    </label>
  )
}
