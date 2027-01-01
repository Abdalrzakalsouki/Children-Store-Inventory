import { expect, type Page, test } from '@playwright/test'

const open = async (page: Page, name: string) => {
  await page.getByRole('button', { name }).click()
  return page.getByRole('dialog', { name })
}

test.describe('desktop', () => {
  test.use({ viewport: { width: 1440, height: 1024 } })
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('clicking anywhere on a row opens the panel for that product', async ({ page }) => {
    await page.getByRole('row', { name: 'Bedtime stories' }).click({ position: { x: 700, y: 20 } })
    const panel = page.getByRole('dialog', { name: 'Bedtime stories box set' })
    await expect(panel).toBeVisible()
    await expect(panel).toContainText('SKU BOK-2210 · Books · 3–6 years')
    await expect(panel.getByLabel('Quantity to order')).toHaveValue('32')
    await expect(panel.getByLabel('Quantity to order')).toBeFocused()
    await expect(panel.getByLabel('Supplier')).toHaveValue('Tiny Steps Toys BV')
  })

  for (const [way, close] of [
    ['Esc', (page: Page) => page.keyboard.press('Escape')],
    ['the close button', (page: Page) => page.getByRole('button', { name: 'Close' }).click()],
    ['Cancel', (page: Page) => page.getByRole('button', { name: 'Cancel' }).click()],
    ['the scrim', (page: Page) => page.mouse.click(300, 500)],
    ['Place reorder', (page: Page) => page.getByRole('button', { name: 'Place reorder' }).click()],
  ] as const) {
    test(`${way} closes the panel and returns focus`, async ({ page }) => {
      const panel = await open(page, 'Rainbow stacking rings')
      await expect(panel).toBeVisible()
      await close(page)
      await expect(panel).toBeHidden()
      await expect(page.getByRole('button', { name: 'Rainbow stacking rings' })).toBeFocused()
    })
  }

  test('selecting text and letting go on the scrim keeps the panel open', async ({ page }) => {
    // Opened from the price cell, to check that focus still returns to the name.
    await page.getByRole('row', { name: 'Rainbow stacking rings' }).getByText('€18.95').click()
    const panel = page.getByRole('dialog', { name: 'Rainbow stacking rings' })
    const box = (await panel.getByLabel('Quantity to order').boundingBox())!
    await page.mouse.move(box.x + 20, box.y + 10)
    await page.mouse.down()
    await page.mouse.move(300, 500, { steps: 5 })
    await page.mouse.up()
    await expect(panel).toHaveAttribute('open')

    await page.mouse.click(300, 500)
    await expect(panel).toBeHidden()
    await expect(page.getByRole('button', { name: 'Rainbow stacking rings' })).toBeFocused()
  })

  test('scrolling over the quantity does not change it', async ({ page }) => {
    const quantity = (await open(page, 'Rainbow stacking rings')).getByLabel('Quantity to order')
    await expect(quantity).toBeFocused()
    await quantity.hover()
    await page.mouse.wheel(0, -100)
    await page.waitForTimeout(300)
    await expect(quantity).toHaveValue('36')
  })

  test('an invalid quantity shows an error, and reopening starts fresh', async ({ page }) => {
    const panel = await open(page, 'Rainbow stacking rings')
    const quantity = panel.getByLabel('Quantity to order')
    for (const invalid of ['0', '', '1.5', '-3', 'ten']) {
      await quantity.fill(invalid)
      await panel.getByRole('button', { name: 'Place reorder' }).click()
      await expect(quantity).toHaveAccessibleDescription('Enter a whole number of 1 or more.')
      await expect(panel.getByRole('alert')).toBeVisible()
      await expect(panel).toBeVisible()
    }
    await page.keyboard.press('Escape')
    await expect(panel).toBeHidden()
    await open(page, 'Rainbow stacking rings')
    await expect(quantity).toHaveValue('36')
    await expect(quantity).toHaveAccessibleDescription('Suggested: 36 units.')
  })
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 393, height: 852 }, hasTouch: true })

  test('tapping a list item opens the panel full width', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Sky Hopper biplane' }).tap()
    const panel = page.getByRole('dialog', { name: 'Sky Hopper biplane' })
    await expect(panel).toBeVisible()
    await expect.poll(async () => await panel.boundingBox()).toEqual({ x: 0, y: 0, width: 393, height: 852 })
  })
})
