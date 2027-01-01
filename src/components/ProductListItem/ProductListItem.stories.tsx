import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { products } from '../../data.ts'
import { ProductListItem } from './ProductListItem.tsx'

const [outOfStock, lowStock, inStock] = products

const meta = preview.meta({
  component: ProductListItem,
  tags: ['ai-generated'],
  args: { product: inStock, onSelect: fn() },
  decorators: [
    (Story) => (
      <ul style={{ maxWidth: 358 }}>
        <Story />
      </ul>
    ),
  ],
})

export const InStock = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('54 in stock'))
    await expect(args.onSelect).toHaveBeenCalledExactlyOnceWith(inStock)
    await expect(canvas.getByRole('button', { name: inStock.name })).toHaveFocus()
  },
})

export const LowStock = meta.story({ args: { product: lowStock } })

/** Shows only the badge, without "0 in stock". */
export const OutOfStock = meta.story({
  args: { product: outOfStock },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('0 in stock')).not.toBeInTheDocument()
  },
})

export const Selected = meta.story({ args: { selected: true } })
