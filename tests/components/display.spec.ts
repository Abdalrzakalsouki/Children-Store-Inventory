import { expect, test } from '@playwright/test'
import { color } from '../tokens.ts'

test.use({ viewport: { width: 1280, height: 900 } })

test.beforeEach(async ({ page }) => {
  await page.goto('/gallery.html')
})

test('Badge: the meter shows 3, 1 or 0 filled bars', async ({ page }) => {
  const group = page.getByRole('region', { name: 'Badge' })
  for (const [label, faded] of [
    ['In stock', 0],
    ['Low stock', 2],
    ['Out of stock', 3],
  ] as const) {
    const bars = group.getByText(label).locator('[aria-hidden] > span')
    await expect(bars).toHaveCount(3)
    const opacities = await bars.evaluateAll((all) => all.map((bar) => getComputedStyle(bar).opacity))
    expect(opacities.filter((opacity) => opacity === '0.3')).toHaveLength(faded)
  }
  await expect(group.getByText('Info')).toHaveCSS('height', '22px')
})

test('Avatar, thumbnails and KPI cards use the right tones', async ({ page }) => {
  await expect(page.getByRole('img', { name: 'Rosa Kramer' })).toHaveCSS('background-color', color.selected)
  const thumbnails = page.getByRole('region', { name: 'Product thumbnail' }).locator('[aria-hidden]')
  const background = (all: Element[]) => all.map((el) => getComputedStyle(el).backgroundColor)
  // Blue, teal, amber and green for the four categories, then the large blue one.
  const [blue, teal, amber, green] = [
    'rgb(239, 246, 255)',
    'rgb(204, 251, 241)',
    'rgb(255, 247, 230)',
    'rgb(236, 253, 243)',
  ]
  expect(await thumbnails.evaluateAll(background)).toEqual([blue, teal, amber, green, blue])
  await expect(thumbnails.first()).toHaveCSS('width', '32px')
  await expect(thumbnails.last()).toHaveCSS('width', '44px')
  await expect(page.getByText('412', { exact: true })).toHaveCSS('font-size', '28px')
})
