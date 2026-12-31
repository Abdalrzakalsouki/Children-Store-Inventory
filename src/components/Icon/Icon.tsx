import type { CSSProperties } from 'react'
import { icons } from './icons.ts'
import styles from './Icon.module.css'

export type IconName = keyof typeof icons

type IconProps = { name: IconName; size?: number; strokeWidth?: number }

/** Decorative icon. The control around it carries the accessible name. */
export function Icon({ name, size = 20, strokeWidth = 1.75 }: IconProps) {
  // The SVGs use a 24px grid, but Figma keeps the stroke the same at every size.
  const style = { '--size': `${size}px`, '--stroke': (strokeWidth * 24) / size } as CSSProperties
  return (
    <span
      aria-hidden="true"
      className={styles.icon}
      style={style}
      // Our own files from assets/icons, never user input.
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  )
}
