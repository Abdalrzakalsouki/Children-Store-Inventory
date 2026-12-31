import { Icon, type IconName } from '../Icon/Icon.tsx'
import styles from './NavItem.module.css'

type NavItemProps = { href: string; icon: IconName; label: string; count?: number; active?: boolean }

export function NavItem({ href, icon, label, count, active = false }: NavItemProps) {
  return (
    <a href={href} className={styles.item} aria-current={active ? 'page' : undefined}>
      <Icon name={icon} size={18} />
      <span className={styles.label}>{label}</span>
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </a>
  )
}
