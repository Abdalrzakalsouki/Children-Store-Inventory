import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { TextField } from './TextField.tsx'

const meta = preview.meta({
  component: TextField,
  tags: ['ai-generated'],
  args: { label: 'Quantity to order', defaultValue: '36', suffix: 'units' },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Quantity to order')
    await userEvent.clear(input)
    await userEvent.type(input, '48')
    await expect(input).toHaveValue('48')
  },
})

export const WithHelper = meta.story({ args: { helper: 'Suggested: 36 units.' } })

/** The error replaces the helper text and is announced by screen readers. */
export const ErrorState = meta.story({
  name: 'Error',
  args: { defaultValue: '0', helper: 'Suggested: 36 units.', error: 'Enter a whole number of 1 or more.' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Quantity to order')
    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription('Enter a whole number of 1 or more.')
    await expect(canvas.queryByText('Suggested: 36 units.')).not.toBeInTheDocument()
  },
})

export const Disabled = meta.story({ args: { disabled: true } })
