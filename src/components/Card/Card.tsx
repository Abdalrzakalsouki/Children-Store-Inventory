import { type ReactNode, useId } from 'react'
import { cx } from '../../lib/cx.ts'
import styles from './Card.module.css'

type CardProps = {
  title: string
  subtitle: string
  /** Shown on the right of the title, e.g. a legend, badge or filter. */
  action?: ReactNode
  className?: string
  children: ReactNode
}

export function Card({ title, subtitle, action, className, children }: CardProps) {
  const id = useId()
  return (
    <section aria-labelledby={id} className={cx(styles.card, className)}>
      <header className={styles.header}>
        <div>
          <h2 id={id} className={styles.title}>
            {title}
          </h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>
        {action}
      </header>
      {children}
    </section>
  )
}
