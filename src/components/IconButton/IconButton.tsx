import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx.ts'
import { Icon, type IconName } from '../Icon/Icon.tsx'
import styles from './IconButton.module.css'

type IconButtonProps = Omit<ComponentProps<'button'>, 'children' | 'aria-label'> & {
  icon: IconName
  /** Accessible name. Include any count here, e.g. "Notifications, 3 unread". */
  label: string
  showBadge?: boolean
}

export function IconButton({ icon, label, showBadge = false, className, ...props }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} className={cx(styles.button, className)} {...props}>
      <Icon name={icon} size={18} />
      {showBadge && <span className={styles.dot} />}
    </button>
  )
}
