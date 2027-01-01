import { expect, test } from '@playwright/test'

test.describe('desktop', () => {
  test.use({ viewport: { width: 1440, height: 1024 } })

  test('points sit where Figma draws them', async ({ page }) => {
    await page.goto('/')
    const chart = page.getByRole('region', { name: 'Units sold per week' })
    const dots = chart.locator('circle')
    await expect(dots).toHaveCount(6)
    const card = (await chart.boundingBox())!
    // Point centres in Figma, relative to the card.
    const expected = [
      [120.5, 380],
      [239.5, 297.9],
      [358.5, 253.4],
      [477.5, 273.9],
      [596.5, 197],
      [715.5, 144],
    ]
    for (const [index, [x, y]] of expected.entries()) {
      const box = (await dots.nth(index).boundingBox())!
      expect(Math.abs(box.x + box.width / 2 - card.x - x)).toBeLessThan(1.5)
      expect(Math.abs(box.y + box.height / 2 - card.y - y)).toBeLessThan(1.5)
    }
  })

  test('tooltip appears on hover and with the arrow keys', async ({ page }) => {
    await page.goto('/')
    const chart = page.getByRole('region', { name: 'Units sold per week' })
    const tooltip = page.getByRole('tooltip')
    await expect(tooltip).toBeHidden()

    await chart.locator('circle').nth(5).hover({ force: true })
    await expect(tooltip).toHaveText('Week 48 · 23–29 Nov412 units sold · +8%')
    await page.mouse.move(0, 0)
    await expect(tooltip).toBeHidden()

    await chart.getByRole('application').focus()
    await page.keyboard.press('ArrowRight')
    await expect(chart.getByRole('status')).toContainText('Week 44 · 26 Oct–1 Nov')
    await chart.getByRole('application').blur()
    await expect(tooltip).toBeHidden()
  })
})

test.describe('mobile', () => {
  test.use({ viewport: { width: 393, height: 852 }, hasTouch: true })

  test('tooltip appears on tap', async ({ page }) => {
    await page.goto('/')
    const chart = page.getByRole('region', { name: 'Units sold per week' })
    await chart.locator('circle').nth(2).tap({ force: true })
    await expect(page.getByRole('tooltip')).toContainText('Week 45')
  })
})
