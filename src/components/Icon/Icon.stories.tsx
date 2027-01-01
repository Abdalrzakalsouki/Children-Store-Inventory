import preview from '../../../.storybook/preview.ts'
import { Icon, type IconName } from './Icon.tsx'
import { icons } from './icons.ts'

const meta = preview.meta({
  component: Icon,
  tags: ['ai-generated'],
  args: { name: 'package' },
})

export const Default = meta.story()

/** Every icon that the app uses, with its name. */
export const AllIcons = meta.story({
  render: (args) => (
    <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
      {(Object.keys(icons) as IconName[]).map((name) => (
        <li key={name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Icon {...args} name={name} />
          {name}
        </li>
      ))}
    </ul>
  ),
})
