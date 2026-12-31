import { expect, test } from '@playwright/test'
import { color } from './tokens.ts'

test('desktop shows the sidebar and the summary cards in one row', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1024 })
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Overview' }).locator('svg')).toHaveCSS('color', color.iconPrimary)
  await expect(page.getByText('128 products · Last synced today at 09:41')).toBeVisible()
  const summary = page.getByRole('region', { name: 'Summary' })
  await expect(summary).toContainText('Units sold this week')
  expect(await summary.boundingBox()).toEqual({ x: 276, y: 96, width: 1132, height: 132 })
})

test('mobile shows the app bar and shorter texts', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 852 })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden()
  await expect(page.getByText('128 products · Synced today at 09:41')).toBeVisible()
  await expect(page.getByRole('region', { name: 'Summary' })).toContainText('Sold this week')
})
