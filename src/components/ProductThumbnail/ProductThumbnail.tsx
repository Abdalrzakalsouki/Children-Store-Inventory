import { cx } from '../../lib/cx.ts'
import type { Category, Product } from '../../data.ts'
import styles from './ProductThumbnail.module.css'

const tones: Record<Category, string> = {
  Toys: styles.blue,
  Books: styles.teal,
  Clothing: styles.amber,
  'Baby care': styles.green,
}

type ProductThumbnailProps = { product: Pick<Product, 'name' | 'category' | 'thumbnailTone'>; size?: 'md' | 'lg' }

export function ProductThumbnail({ product, size = 'md' }: ProductThumbnailProps) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        styles.thumbnail,
        styles[size],
        product.thumbnailTone ? styles[product.thumbnailTone] : tones[product.category],
      )}
    >
      {product.name[0]}
    </span>
  )
}
