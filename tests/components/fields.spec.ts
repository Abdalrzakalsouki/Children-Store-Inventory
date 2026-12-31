import { expect, test } from '@playwright/test'
import { color } from '../tokens.ts'

test.use({ viewport: { width: 1280, height: 900 } })

test.beforeEach(async ({ page }) => {
  await page.goto('/gallery.html')
})

test('Select: hover and focus', async ({ page }) => {
  const select = page.getByRole('combobox', { name: 'Supplier' })
  await expect(select).toHaveCSS('border-color', color.control)
  await select.hover()
  await expect(select).toHaveCSS('background-color', color.hover)
  await select.focus()
  await expect(select).toHaveCSS('border-color', color.focus)
})

test('Input field: default, focus, error and disabled', async ({ page }) => {
  const group = page.getByRole('region', { name: 'Input field' })
  const control = (name: string) => group.getByLabel(name).locator('..')
  await expect(control('Default')).toHaveCSS('border-color', color.control)
  await group.getByLabel('Default').focus()
  await expect(control('Default')).toHaveCSS('border-color', color.focus)

  await expect(control('Error')).toHaveCSS('border-color', color.danger)
  await expect(group.getByLabel('Error')).toHaveAccessibleDescription('Error message')
  await expect(group.getByText('Error message')).toHaveCSS('color', color.textDanger)

  await expect(control('Disabled')).toHaveCSS('background-color', color.muted)
  await expect(group.getByLabel('Disabled')).toHaveCSS('color', color.textDisabled)
})
