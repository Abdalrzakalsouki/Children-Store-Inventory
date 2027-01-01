import preview from '../../../.storybook/preview.ts'
import { AppBar } from './AppBar.tsx'

const meta = preview.meta({
  component: AppBar,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  globals: { viewport: { value: 'mobile' } },
})

export const Default = meta.story()
