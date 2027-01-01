import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { Button } from './Button.tsx'

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
  args: { children: 'Place reorder', onClick: fn() },
})

export const Primary = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Place reorder' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Cancel' } })

export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Filter' } })

export const WithIcon = meta.story({ args: { icon: 'plus' } })

export const Disabled = meta.story({ args: { disabled: true } })

export const Loading = meta.story({
  args: { loading: true },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Place reorder' })
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute('aria-busy', 'true')
  },
})

/** Fails if the preview stops loading the design tokens. */
export const CssCheck = meta.story({
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByRole('button')).backgroundColor).toBe('rgb(37, 99, 235)')
  },
})
