import { useState } from 'react'
import { Card } from '../../components/Card/Card.tsx'
import { ProductListItem } from '../../components/ProductListItem/ProductListItem.tsx'
import { ProductRow } from '../../components/ProductRow/ProductRow.tsx'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.tsx'
import { TableHeaderCell } from '../../components/TableHeaderCell/TableHeaderCell.tsx'
import { type Product, products } from '../../data.ts'
import { useIsDesktop } from '../../lib/useMediaQuery.ts'
import styles from './ProductsCard.module.css'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'low', label: 'Low stock' },
  { value: 'out', label: 'Out of stock' },
] as const

type ProductsCardProps = { selectedSku?: string; onSelect: (product: Product) => void }

export function ProductsCard({ selectedSku, onSelect }: ProductsCardProps) {
  const isDesktop = useIsDesktop()
  // The brief leaves out working filters, so this only moves the selection.
  const [filter, setFilter] = useState<(typeof filters)[number]['value']>('all')

  return (
    <Card
      title="Products"
      subtitle={`Needs attention first · ${isDesktop ? 'select a product to restock it' : 'tap to restock'}`}
      className={styles.card}
      action={
        <SegmentedControl label="Filter products" options={filters} value={filter} onChange={setFilter} className={styles.filter} />
      }
    >
      {isDesktop ? (
        <table aria-label="Products" className={styles.table}>
          <colgroup>
            <col />
            <col style={{ width: 156 }} />
            <col style={{ width: 126 }} />
            <col style={{ width: 116 }} />
            <col style={{ width: 116 }} />
            <col style={{ width: 166 }} />
            <col style={{ width: 64 }} />
          </colgroup>
          <thead>
            <tr>
              <TableHeaderCell>Product</TableHeaderCell>
              <TableHeaderCell>Category</TableHeaderCell>
              <TableHeaderCell>Age</TableHeaderCell>
              <TableHeaderCell align="right" sorted="ascending">
                Stock
              </TableHeaderCell>
              <TableHeaderCell align="right">Price</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <td />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductRow
                key={product.sku}
                product={product}
                selected={product.sku === selectedSku}
                onSelect={onSelect}
              />
            ))}
          </tbody>
        </table>
      ) : (
        <ul role="list" className={styles.list}>
          {products.map((product) => (
            <ProductListItem
              key={product.sku}
              product={product}
              selected={product.sku === selectedSku}
              onSelect={onSelect}
            />
          ))}
        </ul>
      )}
    </Card>
  )
}
