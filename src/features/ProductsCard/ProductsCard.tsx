import { useId, useRef, useState } from 'react'
import { Card } from '../../components/Card/Card.tsx'
import { ProductListItem } from '../../components/ProductListItem/ProductListItem.tsx'
import { ProductRow } from '../../components/ProductRow/ProductRow.tsx'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl.tsx'
import { SidePanel } from '../../components/SidePanel/SidePanel.tsx'
import { TableHeaderCell } from '../../components/TableHeaderCell/TableHeaderCell.tsx'
import { type Product, products } from '../../data.ts'
import { useIsDesktop } from '../../lib/useMediaQuery.ts'
import { RestockPanel } from '../RestockPanel/RestockPanel.tsx'
import styles from './ProductsCard.module.css'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'low', label: 'Low stock' },
  { value: 'out', label: 'Out of stock' },
] as const

/** The product table or list, and the restock panel it opens. */
export function ProductsCard() {
  const isDesktop = useIsDesktop()
  // The brief leaves out working filters, so this only moves the selection.
  const [filter, setFilter] = useState<(typeof filters)[number]['value']>('all')

  const titleId = useId()
  const descriptionId = useId()
  const quantityRef = useRef<HTMLInputElement>(null)
  // The product stays set while the panel closes, so its content does not vanish mid-animation.
  const [restock, setRestock] = useState<{ product: Product; visit: number }>()
  const [open, setOpen] = useState(false)
  const selectedSku = open ? restock?.product.sku : undefined

  const openPanel = (product: Product) => {
    setRestock((previous) => ({ product, visit: (previous?.visit ?? 0) + 1 }))
    setOpen(true)
  }
  const closePanel = () => setOpen(false)

  return (
    <>
      <Card
        title="Products"
        subtitle={`Needs attention first · ${isDesktop ? 'select a product to restock it' : 'tap to restock'}`}
        className={styles.card}
        action={
          <SegmentedControl
            label="Filter products"
            options={filters}
            value={filter}
            onChange={setFilter}
            className={styles.filter}
          />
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
                  onSelect={openPanel}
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
                onSelect={openPanel}
              />
            ))}
          </ul>
        )}
      </Card>
      <SidePanel
        open={open}
        onClose={closePanel}
        initialFocus={quantityRef}
        labelledBy={titleId}
        describedBy={descriptionId}
      >
        {restock && (
          <RestockPanel
            key={restock.visit}
            product={restock.product}
            titleId={titleId}
            descriptionId={descriptionId}
            quantityRef={quantityRef}
            onClose={closePanel}
          />
        )}
      </SidePanel>
    </>
  )
}
