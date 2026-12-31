import type { KpiTone } from '../../data.ts'
import { cx } from '../../lib/cx.ts'
import { Icon, type IconName } from '../Icon/Icon.tsx'
import styles from './KpiCard.module.css'

type KpiCardProps = { icon: IconName; label: string; value: number; caption: string; tone?: KpiTone }

/** `tone` only changes the icon tile. */
export function KpiCard({ icon, label, value, caption, tone = 'accent' }: KpiCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={cx(styles.tile, styles[tone])}>
          <Icon name={icon} size={16} />
        </span>
        <p className={styles.label}>{label}</p>
      </div>
      <p className={styles.value}>{value}</p>
      <p className={styles.caption}>{caption}</p>
    </div>
  )
}
