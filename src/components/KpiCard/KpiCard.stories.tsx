import preview from '../../../.storybook/preview.ts'
import { KpiCard } from './KpiCard.tsx'

const meta = preview.meta({
  component: KpiCard,
  tags: ['ai-generated'],
  args: { icon: 'shopping-bag', label: 'Units sold this week', value: 412, caption: '+8% vs last week' },
  decorators: [
    (Story) => (
      <div style={{ width: 260 }}>
        <Story />
      </div>
    ),
  ],
})

export const Accent = meta.story()

export const Neutral = meta.story({
  args: { icon: 'package', label: 'Products', value: 128, caption: 'Across 4 categories', tone: 'neutral' },
})

export const Warning = meta.story({
  args: { icon: 'alert-triangle', label: 'Low stock', value: 7, caption: 'At or below reorder point', tone: 'warning' },
})

export const Danger = meta.story({
  args: { icon: 'alert-triangle', label: 'Out of stock', value: 3, caption: 'Not available to sell', tone: 'danger' },
})
