import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { products } from '../../data.ts'
import { ProductRow } from './ProductRow.tsx'

const [outOfStock, lowStock, inStock] = products

const meta = preview.meta({
  component: ProductRow,
  tags: ['ai-generated'],
  args: { product: inStock, onSelect: fn() },
  decorators: [
    (Story) => (
      <table style={{ width: '100%', borderSpacing: 0 }}>
        <tbody>
          <Story />
        </tbody>
      </table>
    ),
  ],
})

export const InStock = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    // Clicking outside the name still selects the product and focuses its button.
    await userEvent.click(canvas.getByText('€24.95'))
    await expect(args.onSelect).toHaveBeenCalledExactlyOnceWith(inStock)
    await expect(canvas.getByRole('button', { name: inStock.name })).toHaveFocus()
  },
})

export const LowStock = meta.story({ args: { product: lowStock } })

export const OutOfStock = meta.story({ args: { product: outOfStock } })

export const Selected = meta.story({ args: { selected: true } })
