import preview from '../../../.storybook/preview.ts'
import { Badge } from '../Badge/Badge.tsx'
import { Card } from './Card.tsx'

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
  args: {
    title: 'Best seller',
    subtitle: 'This week · by units sold',
    children: <p>Sky Hopper biplane</p>,
  },
})

export const Default = meta.story()

export const WithAction = meta.story({ args: { action: <Badge tone="info">360° view</Badge> } })
