import { Button } from '../../components/Button/Button.tsx'
import { IconButton } from '../../components/IconButton/IconButton.tsx'
import { Group } from '../Group.tsx'
import styles from '../Gallery.module.css'

const variants = ['primary', 'secondary', 'ghost'] as const

export default function Actions() {
  return (
    <>
      <Group title="Button">
        {variants.map((variant) => (
          <div key={variant} className={styles.items}>
            <Button variant={variant}>{variant}</Button>
            <Button variant={variant} icon="plus">{`${variant} icon`}</Button>
            <Button variant={variant} disabled>{`${variant} disabled`}</Button>
            <Button variant={variant} loading>{`${variant} loading`}</Button>
          </div>
        ))}
      </Group>
      <Group title="Icon button">
        <IconButton icon="bell" label="Notifications" />
        <IconButton icon="bell" label="Notifications, 3 unread" showBadge />
        <IconButton icon="zoom-out" label="Zoom out" aria-disabled />
      </Group>
    </>
  )
}
