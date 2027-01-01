import preview from '../../../.storybook/preview.ts'
import { Badge } from './Badge.tsx'

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
  args: { tone: 'success', children: 'In stock' },
})

export const Success = meta.story()

export const Warning = meta.story({ args: { tone: 'warning', children: 'Low stock' } })

export const Danger = meta.story({ args: { tone: 'danger', children: 'Out of stock' } })

export const Info = meta.story({ args: { tone: 'info', icon: 'rotate-3d', children: '360° view' } })

export const Neutral = meta.story({ args: { tone: 'neutral', icon: 'package', children: 'Draft' } })
