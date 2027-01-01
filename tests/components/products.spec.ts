import { expect, test } from '@playwright/test'
import { color } from '../tokens.ts'

test.use({ viewport: { width: 1280, height: 900 } })

test.beforeEach(async ({ page }) => {
  await page.goto('/gallery.html')
})

test('Table header cell: sorted columns are announced', async ({ page }) => {
  const header = page.getByRole('columnheader', { name: 'Right sorted' })
  await expect(header).toHaveAttribute('aria-sort', 'ascending')
  await expect(header.locator('svg')).toHaveCSS('color', color.iconPrimary)
  await expect(header).toHaveCSS('color', color.textPrimary)
})

test('Product row: default, hover, selected and stock colours', async ({ page }) => {
  const row = (name: string) => page.getByRole('row', { name })
  await row('Sky Hopper biplane').hover()
  await expect(row('Sky Hopper biplane')).toHaveCSS('background-color', color.hover)
  await expect(row('Rainbow stacking rings')).toHaveCSS('background-color', color.selected)
  await expect(row('Rainbow stacking rings')).toHaveCSS('height', '52px')
  await expect(row('Sky Hopper biplane').getByText('S', { exact: true })).toHaveCSS('background-color', color.success)
  await expect(row('Rainbow stacking rings').getByRole('cell', { name: '4', exact: true })).toHaveCSS(
    'color',
    color.textWarning,
  )
  await expect(row('Bedtime stories').getByRole('cell', { name: '0', exact: true })).toHaveCSS(
    'color',
    color.textDanger,
  )
})

test('Product list item: selected, and no stock text when out of stock', async ({ page }) => {
  const item = (name: string) => page.getByRole('listitem').filter({ hasText: name })
  await expect(item('Rainbow stacking rings')).toHaveCSS('background-color', color.selected)
  await expect(item('Rainbow stacking rings').getByText('4 in stock')).toHaveCSS('color', color.textWarning)
  await expect(item('Bedtime stories')).not.toContainText('0 in stock')
})

for (const role of ['row', 'listitem'] as const) {
  test(`Product ${role}: every part of it can be clicked, and the keyboard works`, async ({ page }) => {
    const item = (name: string) => page.getByRole(role).filter({ hasText: name })
    const button = (name: string) => item(name).getByRole('button', { name })

    // The faded bars of the stock meter are the easiest part to miss.
    await item('Bedtime stories').locator('[aria-hidden] > span').last().click()
    await expect(item('Bedtime stories')).toHaveCSS('background-color', color.selected)
    await expect(button('Bedtime stories')).toBeFocused()

    await button('Sky Hopper biplane').focus()
    await page.keyboard.press('Enter')
    await expect(item('Sky Hopper biplane')).toHaveCSS('background-color', color.selected)
    await expect(item('Sky Hopper biplane')).toHaveCSS('outline', `2px solid ${color.focus}`)
  })
}
