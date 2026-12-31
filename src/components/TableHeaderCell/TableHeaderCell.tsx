import type { ReactNode } from 'react'
import { cx } from '../../lib/cx.ts'
import { Icon } from '../Icon/Icon.tsx'
import styles from './TableHeaderCell.module.css'

type TableHeaderCellProps = {
  align?: 'left' | 'right'
  sorted?: 'ascending' | 'descending'
  children: ReactNode
}

export function TableHeaderCell({ align = 'left', sorted, children }: TableHeaderCellProps) {
  return (
    <th scope="col" aria-sort={sorted} className={cx(styles.cell, styles[align])}>
      <span className={styles.content}>
        {children}
        {sorted && <Icon name="arrow-up-down" size={14} />}
      </span>
    </th>
  )
}
