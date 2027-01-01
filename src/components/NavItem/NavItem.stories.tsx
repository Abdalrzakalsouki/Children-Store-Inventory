import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { NavItem } from './NavItem.tsx'

const meta = preview.meta({
  component: NavItem,
  tags: ['ai-generated'],
  args: { href: '#inventory', icon: 'package', label: 'Inventory' },
  decorators: [
    (Story) => (
      <div style={{ width: 208 }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story()

export const WithCount = meta.story({ args: { count: 7 } })

export const Active = meta.story({
  args: { count: 7, active: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Inventory/ })).toHaveAttribute('aria-current', 'page')
  },
})
