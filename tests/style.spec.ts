import { expect, type Page, test } from '@playwright/test'

test.use({ viewport: { width: 1440, height: 1024 } })

// Values from docs/design-system.md, checked on the real page because the Figma comparison is too coarse for them.
const shadow = 'rgba(22, 22, 31, 0.08) 0px 1px 2px 0px, rgba(22, 22, 31, 0.08) 0px 1px 3px 0px'
const grey = 'rgb(104, 104, 128)'
const ink = 'rgb(22, 22, 31)'

const checks: [string, (page: Page) => ReturnType<Page['locator']>, Record<string, string>][] = [
  ['page', (page) => page.locator('body'), { 'background-color': 'rgb(246, 246, 250)' }],
  [
    'logo',
    (page) => page.getByRole('complementary').locator('span:has(> span > svg)').first(),
    { 'background-color': 'rgb(255, 213, 74)', 'border-radius': '8px' },
  ],
  [
    'sidebar',
    (page) => page.getByRole('complementary'),
    { 'background-color': 'rgb(255, 255, 255)', 'border-radius': '16px' },
  ],
  [
    'active link',
    (page) => page.getByRole('link', { name: 'Inventory' }),
    { 'background-color': 'rgb(239, 246, 255)' },
  ],
  [
    'active link text',
    (page) => page.getByRole('link', { name: 'Inventory' }).getByText('Inventory'),
    { color: 'rgb(29, 78, 216)' },
  ],
  [
    'page title',
    (page) => page.getByRole('heading', { level: 1 }),
    { color: ink, 'font-family': '"Playfair Display", serif', 'font-size': '24px', 'font-weight': '600' },
  ],
  [
    'page subtitle',
    (page) => page.getByText('128 products'),
    { color: grey, 'font-family': 'Lato, sans-serif', 'font-size': '13px' },
  ],
  [
    'summary card',
    (page) => page.getByRole('region', { name: 'Summary' }).locator('> *').first(),
    { 'border-radius': '12px', 'box-shadow': shadow },
  ],
  [
    'summary number',
    (page) => page.getByText('412', { exact: true }).first(),
    { color: ink, 'font-size': '28px', 'font-weight': '700' },
  ],
  [
    'chart card',
    (page) => page.getByRole('region', { name: 'Units sold per week' }),
    { 'border-radius': '12px', 'box-shadow': shadow },
  ],
  ['chart line', (page) => page.locator('.recharts-area-curve'), { stroke: 'rgb(37, 99, 235)' }],
  [
    'card title',
    (page) => page.getByRole('heading', { name: 'Products' }),
    { 'font-family': '"Playfair Display", serif', 'font-size': '16px' },
  ],
  [
    'column header',
    (page) => page.getByRole('columnheader', { name: 'Category' }),
    { color: grey, 'font-size': '12px', 'font-weight': '700' },
  ],
]

test('colours, corners, shadows and fonts match the design system', async ({ page }) => {
  await page.goto('/')
  for (const [name, find, styles] of checks) {
    for (const [property, value] of Object.entries(styles)) {
      await expect.soft(find(page), `${name}: ${property}`).toHaveCSS(property, value, { timeout: 3000 })
    }
  }
})
