import bestSellerJson from '../data/best-seller.json'
import kpisJson from '../data/kpis.json'
import productsJson from '../data/products.json'
import salesJson from '../data/sales.json'
import storeJson from '../data/store.json'
import suppliersJson from '../data/suppliers.json'
import type { IconName } from './components/Icon/Icon.tsx'

export type Category = 'Toys' | 'Books' | 'Clothing' | 'Baby care'

export type Product = {
  sku: string
  name: string
  category: Category
  age: string
  stock: number
  price: number
  soldLast4Weeks: number
  suggestedQty: number
  /** Overrides the category tone, as the Figma screens do for one product. */
  thumbnailTone?: 'green'
}

export type KpiTone = 'neutral' | 'accent' | 'warning' | 'danger'

export type Kpi = {
  id: string
  label: string
  shortLabel?: string
  value: number
  caption: string
  tone: KpiTone
  icon: IconName
}

export type Supplier = { name: string; delivery?: string; default?: boolean }

export const products = productsJson as Product[]
export const kpis = kpisJson as Kpi[]
export const sales = salesJson
export const store = storeJson
export const suppliers = suppliersJson as Supplier[]
export const bestSeller = {
  product: products.find((product) => product.sku === bestSellerJson.sku)!,
  soldThisWeek: bestSellerJson.soldThisWeek,
}
