import preview from '../../../.storybook/preview.ts'
import { Avatar } from './Avatar.tsx'

const meta = preview.meta({
  component: Avatar,
  tags: ['ai-generated'],
  args: { initials: 'RK' },
})

/** Hidden from screen readers, for use next to the person's name. */
export const Decorative = meta.story()

export const Named = meta.story({ args: { name: 'Rosa Kramer' } })
