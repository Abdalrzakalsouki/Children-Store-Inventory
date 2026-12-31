import { expect, test } from '@playwright/test'
import { color } from '../tokens.ts'

test.use({ viewport: { width: 1280, height: 900 } })

test.beforeEach(async ({ page }) => {
  await page.goto('/gallery.html')
})

test('Nav item: default, hover and active', async ({ page }) => {
  const item = page.getByRole('link', { name: 'Default' })
  await item.hover()
  await expect(item).toHaveCSS('background-color', color.hover)
  const active = page.getByRole('link', { name: 'Active' })
  await expect(active).toHaveAttribute('aria-current', 'page')
  await expect(active).toHaveCSS('background-color', color.selected)
  await expect(active.getByText('Active')).toHaveCSS('color', color.textAccent)
})

test('Segmented control: arrow keys move the selection', async ({ page }) => {
  await page.getByRole('radio', { name: 'Units' }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('radio', { name: 'Revenue' })).toBeChecked()
  await expect(page.locator('label', { hasText: 'Revenue' })).toHaveCSS('background-color', color.surface)
})

test('Switch: clicking the label toggles it', async ({ page }) => {
  const toggle = page.getByRole('switch', { name: 'Off' })
  await expect(toggle).toHaveCSS('background-color', color.control)
  await page.getByText('Off', { exact: true }).click()
  await expect(toggle).toBeChecked()
  await expect(toggle).toHaveCSS('background-color', color.accent)
})
