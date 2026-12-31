import { expect, test } from '@playwright/test'
import { formatChange, formatPrice } from '../src/lib/format.ts'
import { getStockStatus } from '../src/lib/stock.ts'

test('stock status follows the brief', () => {
  expect(getStockStatus(0)).toBe('out')
  expect(getStockStatus(1)).toBe('low')
  expect(getStockStatus(10)).toBe('low')
  expect(getStockStatus(11)).toBe('in')
})

test('prices and changes are formatted as in Figma', () => {
  expect(formatPrice(34.5)).toBe('€34.50')
  expect(formatChange(412, 381)).toBe('+8%')
  expect(formatChange(336, 348)).toBe('−3%')
})
