import { Avatar } from '../../components/Avatar/Avatar.tsx'
import { Icon } from '../../components/Icon/Icon.tsx'
import { NavItem } from '../../components/NavItem/NavItem.tsx'
import { store } from '../../data.ts'
import styles from './Sidebar.module.css'

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.logo}>
          <Icon name="smile" size={18} />
        </span>
        <div>
          <p className={styles.name}>{store.name}</p>
          <p className={styles.caption}>{store.subtitle}</p>
        </div>
      </div>
      <nav aria-label="Main" className={styles.nav}>
        <p className={styles.section}>Store</p>
        <NavItem href="#overview" icon="layout-dashboard" label="Overview" />
        <NavItem href="#inventory" icon="package" label="Inventory" count={store.inventoryBadge} active />
        <NavItem href="#orders" icon="shopping-bag" label="Orders" />
        <div className={styles.spacer} />
        <NavItem href="#settings" icon="settings" label="Settings" />
      </nav>
      <div className={styles.account}>
        <Avatar initials={store.user.initials} />
        <div className={styles.user}>
          <p className={styles.userName}>{store.user.name}</p>
          <p className={styles.caption}>{store.user.role}</p>
        </div>
        <Icon name="more-horizontal" size={18} />
      </div>
    </aside>
  )
}
