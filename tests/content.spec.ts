import { expect, test } from '@playwright/test'

const products = [
  ['Bedtime stories box set', 'BOK-2210', 'Books', '3–6 years', '0', '€34.50', 'Out of stock'],
  ['Rainbow stacking rings', 'TOY-1042', 'Toys', '6–18 months', '4', '€18.95', 'Low stock'],
  ['Sky Hopper biplane', 'TOY-2087', 'Toys', '3+ years', '54', '€24.95', 'In stock'],
]

const summary = [
  ['Products', '128', 'Across 4 categories'],
  ['Low stock', '7', 'At or below reorder point'],
  ['Out of stock', '3', 'Not available to sell'],
  ['Units sold this week', '412', '+8% vs last week'],
]

test('desktop shows every summary number and product from Figma', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1024 })
  await page.goto('/')
  for (const texts of summary) {
    for (const text of texts) {
      await expect(page.getByRole('region', { name: 'Summary' }).getByText(text, { exact: true })).toBeVisible()
    }
  }
  const rows = page.getByRole('table', { name: 'Products' }).getByRole('row')
  await expect(rows).toHaveCount(products.length + 1)
  for (const [index, texts] of products.entries()) {
    for (const text of texts) await expect(rows.nth(index + 1)).toContainText(text)
  }
})

test('mobile shows the same products as a list', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto('/')
  const items = page.getByRole('region', { name: 'Products' }).getByRole('listitem')
  await expect(items).toHaveCount(products.length)
  for (const [index, [name, sku, category, , , price, status]] of products.entries()) {
    for (const text of [name, `${sku} · ${category} · ${price}`, status]) {
      await expect(items.nth(index)).toContainText(text)
    }
  }
})
