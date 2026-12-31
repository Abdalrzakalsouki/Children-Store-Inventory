import type { ComponentType } from 'react'
import styles from './Gallery.module.css'

// Every file in ./sections shows up here, in file name order.
const sections = Object.entries(
  import.meta.glob<{ default: ComponentType }>('./sections/*.tsx', { eager: true }),
)

/** Every component in every state. Hover and focus are real: use the mouse or the Tab key. */
export function Gallery() {
  return (
    <main className={styles.gallery}>
      <h1>Component gallery</h1>
      {sections.map(([path, { default: Section }]) => (
        <Section key={path} />
      ))}
    </main>
  )
}
