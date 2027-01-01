import { useId, useRef } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { products } from '../../data.ts'
import { RestockPanel } from './RestockPanel.tsx'

const [outOfStock, lowStock] = products

const meta = preview.meta({
  component: RestockPanel,
  tags: ['ai-generated'],
  args: {
    product: lowStock,
    titleId: 'title',
    descriptionId: 'description',
    quantityRef: { current: null },
    onClose: fn(),
  },
  // Each story needs its own ids and ref, because a docs page shows them all at once.
  render: function Render(args) {
    const titleId = useId()
    const descriptionId = useId()
    const quantityRef = useRef<HTMLInputElement>(null)
    return (
      <div style={{ maxWidth: 440, height: 640, background: 'var(--color-bg-surface)' }}>
        <RestockPanel {...args} titleId={titleId} descriptionId={descriptionId} quantityRef={quantityRef} />
      </div>
    )
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByLabelText('Quantity to order')).toHaveValue('36')
    await userEvent.click(canvas.getByRole('button', { name: 'Place reorder' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const OutOfStock = meta.story({ args: { product: outOfStock } })

export const InvalidQuantity = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const quantity = canvas.getByLabelText('Quantity to order')
    await userEvent.clear(quantity)
    await userEvent.type(quantity, '0')
    await userEvent.click(canvas.getByRole('button', { name: 'Place reorder' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a whole number of 1 or more.')
    await expect(quantity).toHaveFocus()
    await expect(args.onClose).not.toHaveBeenCalled()
  },
})
