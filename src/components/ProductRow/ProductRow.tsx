import type { Product } from '../../data.ts'
import { formatPrice } from '../../lib/format.ts'
import { getStockStatus } from '../../lib/stock.ts'
import { cx } from '../../lib/cx.ts'
import { StockBadge } from '../Badge/Badge.tsx'
import { Icon } from '../Icon/Icon.tsx'
import { ProductThumbnail } from '../ProductThumbnail/ProductThumbnail.tsx'
import styles from './ProductRow.module.css'

type ProductRowProps = { product: Product; selected?: boolean; onSelect: (product: Product) => void }

/** The name is a real button whose click area covers the row, so mouse and keyboard both work. */
export function ProductRow({ product, selected = false, onSelect }: ProductRowProps) {
  const status = getStockStatus(product.stock)
  return (
    <tr className={cx(styles.row, selected && styles.selected)}>
      <td>
        <div className={styles.product}>
          <ProductThumbnail product={product} />
          <div>
            <button
              type="button"
              className={styles.name}
              aria-haspopup="dialog"
              onClick={() => onSelect(product)}
            >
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
