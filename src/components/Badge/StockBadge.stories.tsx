import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { StockBadge } from './Badge.tsx'

const meta = preview.meta({
  component: StockBadge,
  tags: ['ai-generated'],
  args: { stock: 54 },
})

export const InStock = meta.story()

/** 10 is the highest amount that still counts as low. */
export const LowStock = meta.story({
  args: { stock: 10 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Low stock')).toBeVisible()
  },
})

export const OutOfStock = meta.story({ args: { stock: 0 } })
