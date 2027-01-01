import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { IconButton } from './IconButton.tsx'

const meta = preview.meta({
  component: IconButton,
  tags: ['ai-generated'],
  args: { icon: 'bell', label: 'Notifications', onClick: fn() },
})

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Notifications' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const WithBadge = meta.story({ args: { label: 'Notifications, 3 unread', showBadge: true } })

/** Uses `aria-disabled`, so the button stays focusable when its limit is reached. */
export const AtLimit = meta.story({ args: { icon: 'zoom-out', label: 'Zoom out', 'aria-disabled': true } })
