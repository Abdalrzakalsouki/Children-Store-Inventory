import type { ComponentProps } from 'react'
import { cx } from '../../lib/cx.ts'
import { Icon, type IconName } from '../Icon/Icon.tsx'
import styles from './Select.module.css'

type SelectProps = ComponentProps<'select'> & { icon?: IconName }

export function Select({ icon, className, ...props }: SelectProps) {
  return (
    <span className={cx(styles.wrapper, className)}>
      {icon && <Icon name={icon} size={16} />}
      <select className={cx(styles.select, icon && styles.withIcon)} {...props} />
      <Icon name="chevron-down" size={16} />
    </span>
  )
}
