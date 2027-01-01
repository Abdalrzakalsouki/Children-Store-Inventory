import { expect, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { ProductsCard } from './ProductsCard.tsx'

const meta = preview.meta({
  component: ProductsCard,
  tags: ['ai-generated', '!autodocs'],
})

export const Desktop = meta.story({
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('table', { name: 'Products' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Rainbow stacking rings' }))
    const panel = await canvas.findByRole('dialog', { name: 'Rainbow stacking rings' })
    await expect(canvas.getByLabelText('Quantity to order')).toHaveFocus()
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(panel).not.toBeVisible())
  },
})

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('table')).not.toBeInTheDocument()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
  },
})
