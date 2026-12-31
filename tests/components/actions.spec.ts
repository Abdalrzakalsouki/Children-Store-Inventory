import { expect, test } from '@playwright/test'
import { color } from '../tokens.ts'

test.use({ viewport: { width: 1280, height: 900 } })

test.beforeEach(async ({ page }) => {
  await page.goto('/gallery.html')
})

test('Button: default, hover, focus, disabled and loading', async ({ page }) => {
  const group = page.getByRole('region', { name: 'Button', exact: true })
  const primary = group.getByRole('button', { name: 'primary', exact: true })
  await expect(primary).toHaveCSS('background-color', color.accent)
  await expect(primary).toHaveCSS('height', '36px')
  await primary.hover()
  await expect(primary).toHaveCSS('background-color', color.accentHover)
  await page.keyboard.press('Tab')
  await expect(primary).toBeFocused()
  await expect(primary).toHaveCSS('outline', `2px solid ${color.focus}`)

  const secondary = group.getByRole('button', { name: 'secondary', exact: true })
  await secondary.hover()
  await expect(secondary).toHaveCSS('background-color', color.hover)
  const ghost = group.getByRole('button', { name: 'ghost', exact: true })
  await ghost.hover()
  await expect(ghost).toHaveCSS('background-color', color.muted)

  await expect(group.getByRole('button', { name: 'primary disabled' })).toHaveCSS('opacity', '0.45')
  const loading = group.getByRole('button', { name: 'primary loading' })
  await expect(loading).toBeDisabled()
  await expect(loading).toHaveAttribute('aria-busy', 'true')
})

test('Icon button: named, hover, and focusable at its limit', async ({ page }) => {
  const group = page.getByRole('region', { name: 'Icon button' })
  const bell = group.getByRole('button', { name: 'Notifications', exact: true })
  await bell.hover()
  await expect(bell).toHaveCSS('background-color', color.hover)
  await expect(group.getByRole('button', { name: 'Notifications, 3 unread' })).toBeVisible()
  const limited = group.getByRole('button', { name: 'Zoom out' })
  await expect(limited).toHaveCSS('opacity', '0.4')
  await limited.focus()
  await expect(limited).toBeFocused()
})

test('Loading spinner stops when the user prefers reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  const running = () => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)
  await expect.poll(running).toBe(0)
})
