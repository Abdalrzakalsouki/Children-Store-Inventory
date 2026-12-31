import { useRef } from 'react'
import type { Product } from '../../data.ts'
import { formatPrice } from '../../lib/format.ts'
import { getStockStatus } from '../../lib/stock.ts'
import { cx } from '../../lib/cx.ts'
import { StockBadge } from '../Badge/Badge.tsx'
import { Icon } from '../Icon/Icon.tsx'
import { ProductThumbnail } from '../ProductThumbnail/ProductThumbnail.tsx'
import styles from './ProductListItem.module.css'

type ProductListItemProps = {
  product: Product
  selected?: boolean
  onSelect: (product: Product) => void
}

/** The whole item reacts to a tap. The name is a real button, for keyboards and screen readers. */
export function ProductListItem({ product, selected = false, onSelect }: ProductListItemProps) {
  const status = getStockStatus(product.stock)
  const button = useRef<HTMLButtonElement>(null)

  // The name button's own clicks and key presses bubble up to here too.
  // Focusing it gives the panel somewhere to return focus to when it closes.
  const select = () => {
    button.current?.focus()
    onSelect(product)
  }

  return (
    <li className={cx(styles.item, selected && styles.selected)} onClick={select}>
      <ProductThumbnail product={product} />
      <div className={styles.text}>
        <button ref={button} type="button" className={styles.name} aria-haspopup="dialog">
          {product.name}
        </button>
        <p className={styles.meta}>
          {product.sku} · {product.category} · {formatPrice(product.price)}
        </p>
        <div className={styles.status}>
          <StockBadge stock={product.stock} />
          {status !== 'out' && (
            <span className={cx(styles.stock, status === 'low' && styles.low)}>
              {product.stock} in stock
            </span>
          )}
        </div>
      </div>
      <Icon name="chevron-right" size={16} />
    </li>
  )
}
