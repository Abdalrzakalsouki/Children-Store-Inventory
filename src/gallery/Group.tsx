import type { ReactNode } from 'react'
import styles from './Gallery.module.css'

export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.items}>{children}</div>
    </section>
  )
}
