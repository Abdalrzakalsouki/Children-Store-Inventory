import styles from './ChartTooltip.module.css'

export function ChartTooltip({ title, value }: { title: string; value: string }) {
  return (
    <div role="tooltip" className={styles.tooltip}>
      <p className={styles.title}>{title}</p>
      <p className={styles.value}>{value}</p>
    </div>
  )
}
