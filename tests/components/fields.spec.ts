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

test('Input field: focus stays visible next to an error', async ({ page }) => {
  const input = page.getByRole('region', { name: 'Input field' }).getByLabel('Error')
  await input.focus()
  await expect(input.locator('..')).toHaveCSS('border-color', color.danger)
  await expect(input.locator('..')).toHaveCSS('outline', `2px solid ${color.focus}`)
})

test('Select and input field show focus in high-contrast mode', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  const input = page.getByRole('region', { name: 'Input field' }).getByLabel('Default')
  const select = page.getByRole('combobox', { name: 'Supplier' })
  for (const [field, ring] of [
    [input, input.locator('..')],
    [select, select],
  ] as const) {
    const before = await ring.screenshot()
    await field.focus()
    await expect(ring).toHaveCSS('outline-style', 'solid')
    expect(await ring.screenshot({ caret: 'hide' })).not.toEqual(before)
  }
})
