import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { suppliers } from '../../data.ts'
import { Select } from './Select.tsx'

const meta = preview.meta({
  component: Select,
  tags: ['ai-generated'],
  args: {
    'aria-label': 'Supplier',
    children: suppliers.map(({ name }) => <option key={name}>{name}</option>),
  },
})

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const select = canvas.getByRole('combobox', { name: 'Supplier' })
    await userEvent.selectOptions(select, 'Nordic Play Supply')
    await expect(select).toHaveValue('Nordic Play Supply')
  },
})

export const WithIcon = meta.story({ args: { icon: 'truck' } })

export const Disabled = meta.story({ args: { disabled: true } })
