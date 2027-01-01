import preview from '../../../.storybook/preview.ts'
import { BestSellerCard } from './BestSellerCard.tsx'

const meta = preview.meta({
  component: BestSellerCard,
  tags: ['ai-generated'],
  decorators: [
    (Story) => (
      <div style={{ display: 'grid', width: 320, height: 466 }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story()
