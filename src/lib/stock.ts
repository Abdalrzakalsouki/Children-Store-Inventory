export type StockStatus = 'in' | 'low' | 'out'

const LOW_STOCK_LIMIT = 10

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'out'
  return stock <= LOW_STOCK_LIMIT ? 'low' : 'in'
}
