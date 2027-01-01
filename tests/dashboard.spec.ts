import type { ModelViewerElement } from '@google/model-viewer'
import { expect, type Page, test } from '@playwright/test'

test.describe.configure({ mode: 'parallel' })

const products = [
  {
    name: 'Bedtime stories box set',
    details: 'SKU BOK-2210 · Books · 3–6 years',
    stock: '0',
    sold: '30',
    perWeek: 'About 8 a week',
    quantity: '32',
  },
  {
    name: 'Rainbow stacking rings',
    details: 'SKU TOY-1042 · Toys · 6–18 months',
    stock: '4',
    sold: '38',
    perWeek: 'About 10 a week',
    quantity: '36',
  },
  {
    name: 'Sky Hopper biplane',
    details: 'SKU TOY-2087 · Toys · 3+ years',
    stock: '54',
    sold: '72',
    perWeek: 'About 18 a week',
    quantity: '20',
  },
]

const screens = [
  { screen: 'desktop', viewport: { width: 1440, height: 1024 }, hasTouch: false },
  { screen: 'mobile', viewport: { width: 393, height: 852 }, hasTouch: true },
]

const toyLoaded = (page: Page) =>
  expect
    .poll(() => page.locator('model-viewer').evaluate((el) => (el as ModelViewerElement).loaded), { timeout: 20_000 })
    .toBe(true)

for (const { screen, viewport, hasTouch } of screens) {
  test.describe(screen, () => {
    test.use({ viewport, hasTouch })

    test('loads without errors', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (error) => errors.push(error.message))
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
      })
      await page.goto('/')
      await toyLoaded(page)
      expect(errors).toEqual([])
    })

    test('every product opens its own details in the restock panel', async ({ page }) => {
      await page.goto('/')
      for (const { name, details, stock, sold, perWeek, quantity } of products) {
        const product = page.getByRole('button', { name })
        await product.click()
        const panel = page.getByRole('dialog', { name })
        await expect(panel).toContainText(details)
        await expect(panel.getByRole('definition')).toHaveText([stock, sold, perWeek])
        await expect(panel.getByLabel('Quantity to order')).toHaveValue(quantity)
        await panel.getByRole('button', { name: 'Close' }).click()
        await expect(panel).toBeHidden()
        await expect(product).toBeFocused()
      }
    })

    test('an order can be placed with another quantity and supplier', async ({ page }) => {
      await page.goto('/')
      await page.getByRole('button', { name: 'Rainbow stacking rings' }).click()
      const panel = page.getByRole('dialog', { name: 'Rainbow stacking rings' })
      const supplier = panel.getByLabel('Supplier')
      await expect(supplier.getByRole('option')).toHaveText([
        'Tiny Steps Toys BV · delivers in 5–7 days',
        'Happy Hands Trading',
        'Nordic Play Supply',
      ])
      await supplier.selectOption('Nordic Play Supply')
      await expect(supplier).toHaveValue('Nordic Play Supply')
      await panel.getByLabel('Quantity to order').fill('12')
      await panel.getByRole('button', { name: 'Place reorder' }).click()
      await expect(panel).toBeHidden()
    })

    test('the filter moves its selection and keeps every product', async ({ page }) => {
      await page.goto('/')
      const card = page.getByRole('region', { name: 'Products' })
      await expect(card.getByRole('radio', { name: 'All' })).toBeChecked()
      for (const filter of ['Low stock', 'Out of stock']) {
        await card.locator('label', { hasText: filter }).click()
        await expect(card.getByRole('radio', { name: filter })).toBeChecked()
        for (const { name } of products) await expect(card.getByRole('button', { name })).toBeVisible()
      }
    })

    test('the chart shows every week and the average', async ({ page }) => {
      await page.goto('/')
      const chart = page.getByRole('region', { name: 'Units sold per week' })
      const table = chart.getByRole('table', { name: 'Units sold per week, six-week average 346' })
      await expect(table.getByRole('row')).toHaveText([
        'Week 43274',
        'Week 44322',
        'Week 45348',
        'Week 46336',
        'Week 47381',
        'Week 48412',
      ])
      for (const tick of ['250', '350', '450']) await expect(chart.getByText(tick, { exact: true })).toBeVisible()
      // Playwright calls a flat line hidden because it has no height, so check its value.
      await expect(chart.locator('.recharts-reference-line-line')).toHaveAttribute('y', '346')
    })

    test('the best seller card describes the toy', async ({ page }) => {
      await page.goto('/')
      const card = page.getByRole('region', { name: 'Best seller' })
      await expect(card.getByText('Sky Hopper biplane', { exact: true })).toBeVisible()
      await expect(card.getByText('TOY-2087 · 18 sold this week')).toBeVisible()
      await expect(card.getByText('In stock')).toBeVisible()
    })
  })
}

test('a product can be restocked with only the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1024 })
  await page.goto('/')
  await toyLoaded(page)
  const product = page.getByRole('button', { name: 'Rainbow stacking rings' })
  for (let i = 0; i < 30 && !(await product.evaluate((el) => el === document.activeElement)); i++) {
    await page.keyboard.press('Tab')
  }
  await expect(product).toBeFocused()
  await page.keyboard.press('Enter')

  const panel = page.getByRole('dialog', { name: 'Rainbow stacking rings' })
  await expect(panel.getByLabel('Quantity to order')).toBeFocused()
  await page.keyboard.press('ControlOrMeta+A')
  await page.keyboard.type('12')
  await expect(panel.getByLabel('Quantity to order')).toHaveValue('12')
  for (const next of [
    panel.getByLabel('Supplier'),
    panel.getByRole('button', { name: 'Cancel' }),
    panel.getByRole('button', { name: 'Place reorder' }),
  ]) {
    await page.keyboard.press('Tab')
    await expect(next).toBeFocused()
  }
  await page.keyboard.press('Enter')
  await expect(panel).toBeHidden()
  await expect(product).toBeFocused()
})

test.describe('touch', () => {
  test.use({ viewport: { width: 393, height: 852 }, hasTouch: true })

  test('one finger turns the toy and two fingers zoom it', async ({ page }) => {
    await page.goto('/')
    await toyLoaded(page)
    const viewer = page.locator('model-viewer')
    await viewer.scrollIntoViewIfNeeded()
    const camera = () =>
      viewer.evaluate((el) => {
        const toy = el as ModelViewerElement
        return { angle: (toy.getCameraOrbit().theta * 180) / Math.PI, view: toy.getFieldOfView() }
      })
    const start = await camera()
    const box = (await viewer.boundingBox())!
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]

    // Playwright only offers taps, so swipes and pinches go through Chrome's own protocol.
    const chrome = await page.context().newCDPSession(page)
    const gesture = async (steps: { x: number; y: number }[][]) => {
      for (const [index, touchPoints] of steps.entries()) {
        await chrome.send('Input.dispatchTouchEvent', { type: index ? 'touchMove' : 'touchStart', touchPoints })
      }
      await chrome.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    }
    const steps = Array.from({ length: 11 }, (_, i) => i * 8)

    await gesture(steps.map((move) => [{ x: x + move, y }]))
    await expect.poll(async () => Math.abs((await camera()).angle - start.angle)).toBeGreaterThan(30)

    await gesture(
      steps.map((move) => [
        { x: x - 20 - move, y },
        { x: x + 20 + move, y },
      ]),
    )
    await expect.poll(async () => (await camera()).view).toBeLessThan(start.view * 0.8)
  })
})
