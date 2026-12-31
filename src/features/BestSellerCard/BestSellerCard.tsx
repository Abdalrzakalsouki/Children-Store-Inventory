import { Badge, StockBadge } from '../../components/Badge/Badge.tsx'
import { Card } from '../../components/Card/Card.tsx'
import { bestSeller } from '../../data.ts'
import { ToyViewer } from '../ToyViewer/ToyViewer.tsx'
import styles from './BestSellerCard.module.css'

export function BestSellerCard() {
  const { product, soldThisWeek } = bestSeller
  return (
    <Card
      title="Best seller"
      subtitle="This week · by units sold"
      action={<Badge tone="info">360° view</Badge>}
      className={styles.card}
    >
      <ToyViewer name={product.name} />
      <div className={styles.product}>
        <div>
          <p className={styles.name}>{product.name}</p>
          <p className={styles.meta}>
            {product.sku} · {soldThisWeek} sold this week
          </p>
        </div>
        <StockBadge stock={product.stock} />
      </div>
    </Card>
  )
}
