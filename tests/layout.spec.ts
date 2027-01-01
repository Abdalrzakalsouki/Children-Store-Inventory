import { expect, test } from '@playwright/test'

for (const width of [320, 393, 480, 768, 1279, 1280, 1440]) {
  test(`no sideways scrolling at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Inventory' })).toBeVisible()
    const overflow = await page.evaluate(() =>
      [document.documentElement, document.querySelector('main')!].map((el) => el.scrollWidth - el.clientWidth),
    )
    expect(overflow).toEqual([0, 0])
    const isDesktop = width >= 1280
    await expect(page.getByRole('table', { name: 'Products' })).toBeVisible({ visible: isDesktop })
    await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible({ visible: isDesktop })
    await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible({ visible: !isDesktop })
  })
}

test('keys scroll a short desktop page, and the sidebar stays in view', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/')
  const sidebar = page.getByRole('complementary')
  const before = await sidebar.boundingBox()
  await page.keyboard.press('End')
  await expect(page.getByText('SKU TOY-2087')).toBeInViewport({ ratio: 1 })
  expect(await sidebar.boundingBox()).toEqual(before)
})

test('desktop blocks match the Figma frame', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1024 })
  await page.goto('/')
  const box = (name: string) => page.getByRole('region', { name }).boundingBox()
  expect(await box('Summary')).toEqual({ x: 276, y: 96, width: 1132, height: 132 })
  expect(await box('Units sold per week')).toEqual({ x: 276, y: 244, width: 796, height: 466 })
  expect(await box('Best seller')).toEqual({ x: 1088, y: 244, width: 320, height: 466 })
  expect(await box('Products')).toEqual({ x: 276, y: 726, width: 1132, height: 270 })
})

test('mobile blocks match the Figma frame', async ({ page }) => {
  await page.setViewportSize({ width: 393, height: 1581 })
  await page.goto('/')
  const box = (name: string) => page.getByRole('region', { name }).boundingBox()
  expect(await box('Units sold per week')).toEqual({ x: 16, y: 447, width: 361, height: 268 })
  expect(await box('Best seller')).toEqual({ x: 16, y: 731, width: 361, height: 420 })
  expect(await box('Products')).toEqual({ x: 16, y: 1167, width: 361, height: 398 })
})
