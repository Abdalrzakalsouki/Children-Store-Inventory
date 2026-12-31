import { Avatar } from '../../components/Avatar/Avatar.tsx'
import { Badge, StockBadge } from '../../components/Badge/Badge.tsx'
import { KpiCard } from '../../components/KpiCard/KpiCard.tsx'
import { ProductThumbnail } from '../../components/ProductThumbnail/ProductThumbnail.tsx'
import { type Category, products } from '../../data.ts'
import { Group } from '../Group.tsx'

const categories: Category[] = ['Toys', 'Books', 'Clothing', 'Baby care']

export default function Display() {
  return (
    <>
      <Group title="Badge">
        <StockBadge stock={54} />
        <StockBadge stock={10} />
        <StockBadge stock={0} />
        <Badge tone="info" icon="rotate-3d">
          Info
        </Badge>
        <Badge tone="neutral" icon="rotate-3d">
          Neutral
        </Badge>
      </Group>
      <Group title="Avatar">
        <Avatar initials="RK" name="Rosa Kramer" />
      </Group>
      <Group title="Product thumbnail">
        {categories.map((category) => (
          <ProductThumbnail key={category} product={{ name: category, category }} />
        ))}
        <ProductThumbnail product={products[1]} size="lg" />
      </Group>
      <Group title="KPI card">
        <KpiCard icon="package" label="Neutral" value={128} caption="Caption" tone="neutral" />
        <KpiCard icon="shopping-bag" label="Accent" value={412} caption="Caption" />
        <KpiCard icon="alert-triangle" label="Warning" value={7} caption="Caption" tone="warning" />
        <KpiCard icon="alert-triangle" label="Danger" value={3} caption="Caption" tone="danger" />
      </Group>
    </>
  )
}
