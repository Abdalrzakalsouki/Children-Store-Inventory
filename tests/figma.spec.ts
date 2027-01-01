import { expect, type Page, test } from '@playwright/test'

// The expected pictures are the Figma exports in design-references/.
// This catches blocks that move or change size. Missing text and wrong colours are too small a difference,
// so content.spec.ts and style.spec.ts check those.
const frames = [
  {
    file: '01-desktop.png',
    width: 1440,
    height: 1024,
    prepare: (page: Page) =>
      page.getByRole('region', { name: 'Units sold per week' }).locator('circle').last().hover({ force: true }),
  },
  {
    file: '02-panel.png',
    width: 1440,
    height: 1024,
    prepare: (page: Page) => page.getByRole('button', { name: 'Rainbow stacking rings' }).click(),
  },
  { file: '03-mobile.png', width: 393, height: 1581, prepare: async () => {} },
]

for (const { file, width, height, prepare } of frames) {
  test(`${file}: the layout matches Figma`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    // The 3D model never arrives, so the viewer keeps showing the same toy picture as Figma.
    // viewer.spec.ts checks the model itself.
    await page.route(/\.glb$/, () => {})
    await page.goto('/')
    await prepare(page)
    await expect(page).toHaveScreenshot(['design-references', file], { maxDiffPixelRatio: 0.02 })
  })
}
