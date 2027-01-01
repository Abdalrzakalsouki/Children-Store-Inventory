import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { Switch } from './Switch.tsx'

const meta = preview.meta({
  component: Switch,
  tags: ['ai-generated'],
  args: { label: 'Low stock alerts' },
})

export const Off = meta.story({
  play: async ({ canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Low stock alerts' })
    await userEvent.click(canvas.getByText('Low stock alerts'))
    await expect(toggle).toBeChecked()
    await userEvent.click(toggle)
    await expect(toggle).not.toBeChecked()
  },
})

export const On = meta.story({ args: { defaultChecked: true } })

export const Disabled = meta.story({ args: { disabled: true } })
