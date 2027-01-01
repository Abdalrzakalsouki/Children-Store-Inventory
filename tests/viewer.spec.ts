import type { ModelViewerElement } from '@google/model-viewer'
import { expect, type Locator, test } from '@playwright/test'
import { color } from './tokens.ts'

test.use({ viewport: { width: 1440, height: 1024 } })

const angle = (viewer: Locator) =>
  viewer.evaluate((el) => ((el as ModelViewerElement).getCameraOrbit().theta * 180) / Math.PI)
const zoom = (viewer: Locator) =>
  viewer.evaluate((el) => {
    const half = (degrees: number) => Math.tan((degrees * Math.PI) / 360)
    const viewer = el as ModelViewerElement
    return half(viewer.getMaximumFieldOfView()) / half(viewer.getFieldOfView())
  })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect
    .poll(() => page.locator('model-viewer').evaluate((el) => (el as ModelViewerElement).loaded), { timeout: 20_000 })
    .toBe(true)
})

test('the repaired model is shown, with its parts the right way out', async ({ page }) => {
  // toy.png is our own render, because Figma's preview pictures have slightly different colours and light.
  await expect(page.locator('model-viewer')).toHaveScreenshot(['tests', 'toy.png'], { maxDiffPixelRatio: 0.03 })
})

test('rotate buttons turn the toy 45° and it never turns on its own', async ({ page }) => {
  const viewer = page.locator('model-viewer')
  const start = await angle(viewer)
  await page.waitForTimeout(1000)
  expect(await angle(viewer)).toBeCloseTo(start, 3)

  await page.getByRole('button', { name: 'Rotate right' }).click()
  // The camera's angle goes down as the toy turns right, the same as when dragging right.
  await expect.poll(async () => (await angle(viewer)) - start).toBeCloseTo(-45, 0)
  await page.getByRole('button', { name: 'Rotate left' }).click()
  await expect.poll(async () => (await angle(viewer)) - start).toBeCloseTo(0, 0)
  await page.getByRole('button', { name: 'Rotate left' }).click()
  await expect.poll(async () => (await angle(viewer)) - start).toBeCloseTo(45, 0)
})

test('dragging turns the toy past a full circle', async ({ page }) => {
  const viewer = page.locator('model-viewer')
  const start = await angle(viewer)
  const box = (await viewer.boundingBox())!
  const y = box.y + box.height / 2
  for (let i = 0; i < 4; i++) {
    await page.mouse.move(box.x + 20, y)
    await page.mouse.down()
    await page.mouse.move(box.x + 220, y, { steps: 10 })
    await page.mouse.up()
  }
  await expect.poll(async () => (await angle(viewer)) - start).toBeLessThan(-360)
})

test('zoom goes from 1x to 2x with buttons and scroll', async ({ page }) => {
  const viewer = page.locator('model-viewer')
  const zoomIn = page.getByRole('button', { name: 'Zoom in' })
  const zoomOut = page.getByRole('button', { name: 'Zoom out' })
  await expect(zoomOut).toHaveAttribute('aria-disabled', 'true')

  await zoomIn.click()
  await expect.poll(() => zoom(viewer)).toBeCloseTo(2, 1)
  await expect(zoomIn).toHaveAttribute('aria-disabled', 'true')
  await zoomOut.click()
  await expect.poll(() => zoom(viewer)).toBeCloseTo(1, 1)

  await viewer.hover()
  for (let i = 0; i < 30; i++) await page.mouse.wheel(0, -200)
  await expect.poll(() => zoom(viewer)).toBeCloseTo(2, 1)
})

test('dragging from the very centre of the toy turns it', async ({ page }) => {
  const viewer = page.locator('model-viewer')
  const start = await angle(viewer)
  const box = (await viewer.boundingBox())!
  const [x, y] = [box.x + box.width / 2 + 1, box.y + box.height / 2 + 1]
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 100, y, { steps: 10 })
  await page.mouse.up()
  await expect.poll(async () => Math.abs((await angle(viewer)) - start)).toBeGreaterThan(45)
})

test('the toy area shows our focus ring', async ({ page }) => {
  const stage = page.locator('div:has(> model-viewer)')
  await expect(stage).toHaveCSS('outline-style', 'none')
  await page.getByRole('region', { name: 'Best seller' }).click({ position: { x: 5, y: 5 } })
  await page.keyboard.press('Tab')
  await expect(page.locator('model-viewer')).toBeFocused()
  await expect(stage).toHaveCSS('outline', `2px solid ${color.focus}`)
})

test('the picture stays and the controls go when the browser cannot draw 3D', async ({ page }) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null
  })
  await page.reload()
  await expect(page.getByRole('button', { name: 'Zoom in' })).toBeHidden()
  await expect(page.getByText('Drag to rotate')).toBeHidden()
  await expect(page.locator('model-viewer img')).toBeVisible()
})

test('the picture stays and the controls go when the model cannot load', async ({ page }) => {
  await page.route(/\.glb$/, (route) => route.abort())
  await page.reload()
  await expect(page.getByRole('button', { name: 'Zoom in' })).toBeHidden()
  await expect(page.getByText('Drag to rotate')).toBeHidden()
  await expect(page.locator('model-viewer img')).toBeVisible()
})
