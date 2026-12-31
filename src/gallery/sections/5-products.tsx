import { useState } from 'react'
import { ProductListItem } from '../../components/ProductListItem/ProductListItem.tsx'
import { ProductRow } from '../../components/ProductRow/ProductRow.tsx'
import { TableHeaderCell } from '../../components/TableHeaderCell/TableHeaderCell.tsx'
import { products } from '../../data.ts'
import { Group } from '../Group.tsx'
import styles from '../Gallery.module.css'

export default function Products() {
  const [selected, setSelected] = useState(products[1])
  return (
    <>
      <Group title="Product row">
        <table className={styles.table}>
          <thead>
            <tr>
              <TableHeaderCell>Left</TableHeaderCell>
              <TableHeaderCell sorted="ascending">Left sorted</TableHeaderCell>
              <TableHeaderCell>Age</TableHeaderCell>
              <TableHeaderCell align="right" sorted="ascending">
                Right sorted
              </TableHeaderCell>
              <TableHeaderCell align="right">Right</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <td />
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <ProductRow key={product.sku} product={product} selected={product === selected} onSelect={setSelected} />
            ))}
          </tbody>
        </table>
      </Group>
      <Group title="Product list item">
        <ul className={styles.list}>
          {products.map((product) => (
            <ProductListItem
              key={product.sku}
              product={product}
              selected={product === selected}
              onSelect={setSelected}
            />
          ))}
        </ul>
      </Group>
    </>
  )
}
