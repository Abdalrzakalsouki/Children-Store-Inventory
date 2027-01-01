import preview from '../../../.storybook/preview.ts'
import { ChartTooltip } from './ChartTooltip.tsx'

const meta = preview.meta({
  component: ChartTooltip,
  tags: ['ai-generated'],
  args: { title: 'Week 48 · 23–29 Nov', value: '412 units sold · +8%' },
  decorators: [
    (Story) => (
      <div style={{ width: 'fit-content' }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story()
