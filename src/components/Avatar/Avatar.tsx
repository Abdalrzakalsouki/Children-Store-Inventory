import styles from './Avatar.module.css'

/** Pass `name` only when the person's name is not already shown next to it. */
export function Avatar({ initials, name }: { initials: string; name?: string }) {
  const a11y = name ? { role: 'img', 'aria-label': name } : { 'aria-hidden': true }
  return (
    <span className={styles.avatar} {...a11y}>
      {initials}
    </span>
  )
}
