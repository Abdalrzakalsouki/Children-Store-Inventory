import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { SegmentedControl } from './SegmentedControl.tsx'

const meta = preview.meta({
  component: SegmentedControl,
  tags: ['ai-generated'],
  args: {
    label: 'Filter products',
    options: [
      { value: 'all', label: 'All' },
      { value: 'low', label: 'Low stock' },
      { value: 'out', label: 'Out of stock' },
    ],
    value: 'all',
    onChange: fn(),
  },
  // The parent holds the selection, so the story has to as well.
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return (
      <SegmentedControl
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next)
          args.onChange(next)
        }}
      />
    )
  },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Low stock'))
    await expect(canvas.getByRole('radio', { name: 'Low stock' })).toBeChecked()
    await expect(canvas.getByRole('radio', { name: 'All' })).not.toBeChecked()
    await expect(args.onChange).toHaveBeenCalledWith('low')
  },
})
