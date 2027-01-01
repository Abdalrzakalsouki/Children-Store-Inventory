import type { ModelViewerElement } from '@google/model-viewer'
import { expect, spyOn } from 'storybook/test'
import preview from '../../../.storybook/preview.ts'
import { ToyViewer } from './ToyViewer.tsx'

const meta = preview.meta({
  component: ToyViewer,
  tags: ['ai-generated'],
  args: { name: 'Sky Hopper biplane' },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', width: 288, height: 300 }}>
        <Story />
      </div>
    ),
  ],
})

export const Default = meta.story({
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Rotate right' }))
    // It starts at 35° and one press turns it by 45°.
    await expect(canvasElement.querySelector<ModelViewerElement>('model-viewer')?.cameraOrbit).toMatch(/^-10deg/)
  },
})

/** Without WebGL only the picture is left, so there are no controls. */
export const No3D = meta.story({
  name: 'No 3D support',
  // The fake below would also reach the other story on a docs page.
  tags: ['!autodocs'],
  beforeEach: () => {
    spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Rotate right' })).not.toBeInTheDocument()
  },
})
