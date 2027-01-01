import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { Button } from '../Button/Button.tsx'
import { SidePanel } from './SidePanel.tsx'

const meta = preview.meta({
  component: SidePanel,
  tags: ['ai-generated', '!autodocs'],
  args: { open: true, onClose: fn(), labelledBy: 'panel-title', children: null },
  render: function Render(args) {
    const [open, setOpen] = useState(args.open)
    const close = () => {
      setOpen(false)
      args.onClose()
    }
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open panel</Button>
        <SidePanel {...args} open={open} onClose={close}>
          <div style={{ padding: 'var(--space-6)' }}>
            <h2 id="panel-title">Restock product</h2>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
          </div>
        </SidePanel>
      </>
    )
  },
})

export const Open = meta.story()

export const OpensAndCloses = meta.story({
  args: { open: false },
  play: async ({ args, canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'Open panel' })
    await userEvent.click(opener)
    const panel = await canvas.findByRole('dialog', { name: 'Restock product' })

    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(panel).not.toBeVisible())
    await expect(args.onClose).toHaveBeenCalled()

    // The dialog element itself is the scrim; its content covers the rest.
    await userEvent.click(opener)
    await userEvent.click(await canvas.findByRole('dialog', { name: 'Restock product' }))
    await waitFor(() => expect(panel).not.toBeVisible())
  },
})
