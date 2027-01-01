import preview from '../../../.storybook/preview.ts'
import { ProductThumbnail } from './ProductThumbnail.tsx'

const meta = preview.meta({
  component: ProductThumbnail,
  tags: ['ai-generated'],
  args: { product: { name: 'Rainbow stacking rings', category: 'Toys' } },
})

export const Toys = meta.story()

export const Books = meta.story({ args: { product: { name: 'Bedtime stories box set', category: 'Books' } } })

export const Clothing = meta.story({ args: { product: { name: 'Cotton romper', category: 'Clothing' } } })

export const BabyCare = meta.story({ args: { product: { name: 'Muslin cloths', category: 'Baby care' } } })

/** Figma draws this toy in green instead of the blue of its category. */
export const ToneOverride = meta.story({
  args: { product: { name: 'Sky Hopper biplane', category: 'Toys', thumbnailTone: 'green' } },
})

export const Large = meta.story({ args: { size: 'lg' } })
