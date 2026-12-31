import { useRef } from 'react'
import type { Product } from '../../data.ts'
import { formatPrice } from '../../lib/format.ts'
import { getStockStatus } from '../../lib/stock.ts'
import { cx } from '../../lib/cx.ts'
import { StockBadge } from '../Badge/Badge.tsx'
import { Icon } from '../Icon/Icon.tsx'
import { ProductThumbnail } from '../ProductThumbnail/ProductThumbnail.tsx'
import styles from './ProductRow.module.css'

type ProductRowProps = { product: Product; selected?: boolean; onSelect: (product: Product) => void }

/** The whole row reacts to a click. The name is a real button, for keyboards and screen readers. */
export function ProductRow({ product, selected = false, onSelect }: ProductRowProps) {
  const status = getStockStatus(product.stock)
  const button = useRef<HTMLButtonElement>(null)

  // The name button's own clicks and key presses bubble up to here too.
  // Focusing it gives the panel somewhere to return focus to when it closes.
  const select = () => {
    button.current?.focus()
    onSelect(product)
  }

  return (
    <tr className={cx(styles.row, selected && styles.selected)} onClick={select}>
      <td>
        <div className={styles.product}>
          <ProductThumbnail product={product} />
          <div>
            <button ref={button} type="button" className={styles.name} aria-haspopup="dialog">
              {product.name}
            </button>
            <div className={styles.sku}>SKU {product.sku}</div>
          </div>
        </div>
      </td>
      <td className={styles.muted}>{product.category}</td>
      <td className={styles.muted}>{product.age}</td>
      <td className={cx(styles.right, styles.stock, styles[status])}>
        <span className={styles.stockValue}>
          {status === 'low' && <Icon name="alert-triangle" size={14} />}
          {product.stock}
        </span>
      </td>
      <td className={styles.right}>{formatPrice(product.price)}</td>
      <td>
        <StockBadge stock={product.stock} />
      </td>
      <td className={styles.open}>
        <Icon name="chevron-right" size={16} />
      </td>
    </tr>
  )
}
