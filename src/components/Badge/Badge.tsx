import type { ReactNode } from 'react'
import { getStockStatus } from '../../lib/stock.ts'
import { cx } from '../../lib/cx.ts'
import { Icon, type IconName } from '../Icon/Icon.tsx'
import styles from './Badge.module.css'

type StockTone = 'success' | 'warning' | 'danger'
type BadgeTone = StockTone | 'info' | 'neutral'

const meterBars = [1, 2, 3]
const filledBars: Record<StockTone, number> = { success: 3, warning: 1, danger: 0 }

type BadgeProps = { tone: BadgeTone; icon?: IconName; children: ReactNode }

/** Stock tones show a 3-bar meter. Info and neutral show an optional icon. */
export function Badge({ tone, icon, children }: BadgeProps) {
  return (
    <span className={cx(styles.badge, styles[tone])}>
      {tone === 'info' || tone === 'neutral' ? (
        icon && <Icon name={icon} size={14} strokeWidth={2} />
      ) : (
        <span className={styles.meter} aria-hidden="true">
          {meterBars.map((bar) => (
            <span key={bar} className={bar <= filledBars[tone] ? undefined : styles.empty} />
          ))}
        </span>
      )}
      {children}
    </span>
  )
}

const stockBadges = {
  in: { tone: 'success', label: 'In stock' },
  low: { tone: 'warning', label: 'Low stock' },
  out: { tone: 'danger', label: 'Out of stock' },
} as const

export function StockBadge({ stock }: { stock: number }) {
  const { tone, label } = stockBadges[getStockStatus(stock)]
  return <Badge tone={tone}>{label}</Badge>
}
