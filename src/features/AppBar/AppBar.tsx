import { Icon } from '../../components/Icon/Icon.tsx'
import { IconButton } from '../../components/IconButton/IconButton.tsx'
import { store } from '../../data.ts'
import styles from './AppBar.module.css'

export function AppBar() {
  return (
    <header className={styles.bar}>
      {/* Visual only, as the brief asks. */}
      <IconButton icon="menu" label="Open navigation" />
      <span className={styles.logo}>
        <Icon name="smile" size={16} />
      </span>
      <p className={styles.name}>{store.name}</p>
    </header>
  )
}
