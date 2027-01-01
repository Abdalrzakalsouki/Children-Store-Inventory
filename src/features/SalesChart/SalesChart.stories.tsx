import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { SalesChart } from './SalesChart.tsx'

const meta = preview.meta({
  component: SalesChart,
  tags: ['ai-generated', '!autodocs'],
})

export const Desktop = meta.story({
  globals: { viewport: { value: 'desktop' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('6-week average')).toBeVisible()
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(await canvas.findByRole('tooltip')).toHaveTextContent('Week 44 · 26 Oct–1 Nov')
  },
})

export const Mobile = meta.story({
  globals: { viewport: { value: 'mobile' } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('6-week average')).not.toBeInTheDocument()
  },
})
