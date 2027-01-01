import { type FormEvent, type RefObject, useId, useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { IconButton } from '../../components/IconButton/IconButton.tsx'
import { ProductThumbnail } from '../../components/ProductThumbnail/ProductThumbnail.tsx'
import { Select } from '../../components/Select/Select.tsx'
import { TextField } from '../../components/TextField/TextField.tsx'
import { type Product, suppliers } from '../../data.ts'
import styles from './RestockPanel.module.css'

type RestockPanelProps = {
  product: Product
  titleId: string
  descriptionId: string
  quantityRef: RefObject<HTMLInputElement | null>
  onClose: () => void
}

/** Contents of the side panel. Remount it with a new `key` to start with a fresh form. */
export function RestockPanel({ product, titleId, descriptionId, quantityRef, onClose }: RestockPanelProps) {
  const supplierId = useId()
  const [error, setError] = useState<string>()

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const input = quantityRef.current
    if (!input?.checkValidity()) {
      setError('Enter a whole number of 1 or more.')
      input?.focus()
      return
    }
    // There is no API: placing the order only closes the panel, as in the prototype.
    onClose()
  }

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <header className={styles.header}>
        <ProductThumbnail product={product} size="lg" />
        <div className={styles.heading}>
          <p className={styles.caption}>
            SKU {product.sku} · {product.category} · {product.age}
          </p>
          <h2 id={titleId} className={styles.title}>
            {product.name}
          </h2>
          <p id={descriptionId} className={styles.description}>
            Order more stock from the supplier.
          </p>
        </div>
        <IconButton icon="x" label="Close" onClick={onClose} className={styles.close} />
      </header>

      <div className={styles.body}>
        <dl className={styles.stats}>
          <div className={styles.tile}>
            <dt>In stock</dt>
            <dd className={styles.value}>{product.stock}</dd>
          </div>
          <div className={styles.tile}>
            <dt>Sold, last 4 weeks</dt>
            <dd className={styles.value}>{product.soldLast4Weeks}</dd>
            <dd className={styles.caption}>About {Math.round(product.soldLast4Weeks / 4)} a week</dd>
          </div>
        </dl>
        <TextField
          ref={quantityRef}
          label="Quantity to order"
          // Not type="number", because scrolling over that changes the amount.
          inputMode="numeric"
          pattern="0*[1-9][0-9]*"
          name="quantity"
          required
          defaultValue={product.suggestedQty}
          suffix="units"
          helper={`Suggested: ${product.suggestedQty} units.`}
          error={error}
          onChange={() => setError(undefined)}
        />
        <div className={styles.field}>
          <label htmlFor={supplierId}>Supplier</label>
          <Select
            id={supplierId}
            name="supplier"
            icon="truck"
            defaultValue={suppliers.find((supplier) => supplier.default)?.name}
          >
            {suppliers.map(({ name, delivery }) => (
              <option key={name} value={name}>
                {delivery ? `${name} · ${delivery}` : name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <footer className={styles.footer}>
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">Place reorder</Button>
      </footer>
    </form>
  )
}
