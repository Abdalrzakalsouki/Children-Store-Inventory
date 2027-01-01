import preview from '../../../.storybook/preview.ts'
import { Sidebar } from './Sidebar.tsx'

const meta = preview.meta({
  component: Sidebar,
  tags: ['ai-generated'],
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', height: 720 }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story()
