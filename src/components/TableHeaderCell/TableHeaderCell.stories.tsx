import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { TableHeaderCell } from './TableHeaderCell.tsx'

const meta = preview.meta({
  component: TableHeaderCell,
  tags: ['ai-generated'],
  args: { children: 'Product' },
  decorators: [
    (Story) => (
      <table style={{ width: 200, borderSpacing: 0 }}>
        <thead>
          <tr>
            <Story />
          </tr>
        </thead>
      </table>
    ),
  ],
})

export const Left = meta.story()

export const Right = meta.story({ args: { align: 'right', children: 'Price' } })

export const Sorted = meta.story({
  args: { align: 'right', sorted: 'ascending', children: 'Stock' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('columnheader', { name: 'Stock' })).toHaveAttribute('aria-sort', 'ascending')
  },
})
