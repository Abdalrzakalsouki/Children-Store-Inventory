import { useCallback, useId, useRef, useState } from 'react'
import styles from './App.module.css'
import { KpiCard } from './components/KpiCard/KpiCard.tsx'
import { SidePanel } from './components/SidePanel/SidePanel.tsx'
import { kpis, type Product, store } from './data.ts'
import { AppBar } from './features/AppBar/AppBar.tsx'
import { BestSellerCard } from './features/BestSellerCard/BestSellerCard.tsx'
import { ProductsCard } from './features/ProductsCard/ProductsCard.tsx'
import { RestockPanel } from './features/RestockPanel/RestockPanel.tsx'
import { SalesChart } from './features/SalesChart/SalesChart.tsx'
import { Sidebar } from './features/Sidebar/Sidebar.tsx'
import { useIsDesktop } from './lib/useMediaQuery.ts'

export default function App() {
  const isDesktop = useIsDesktop()
  const titleId = useId()
  const descriptionId = useId()
  const quantityRef = useRef<HTMLInputElement>(null)
  // The product stays set while the panel closes, so its content does not vanish mid-animation.
  const [restock, setRestock] = useState<{ product: Product; visit: number }>()
  const [open, setOpen] = useState(false)

  const openPanel = (product: Product) => {
    setRestock((previous) => ({ product, visit: (previous?.visit ?? 0) + 1 }))
    setOpen(true)
  }
  const closePanel = useCallback(() => setOpen(false), [])

  return (
    <div className={styles.page}>
      {isDesktop ? <Sidebar /> : <AppBar />}
      <main className={styles.main}>
        <header>
          <h1 className={styles.title}>Inventory</h1>
          <p className={styles.subtitle}>
            {store.productCount} products · {isDesktop ? 'Last synced' : 'Synced'} {store.lastSynced}
          </p>
        </header>
        <section aria-label="Summary" className={styles.kpis}>
          {kpis.map(({ id, label, shortLabel, ...kpi }) => (
            <KpiCard key={id} label={isDesktop ? label : (shortLabel ?? label)} {...kpi} />
          ))}
        </section>
        <div className={styles.charts}>
          <SalesChart />
          <BestSellerCard />
        </div>
        <ProductsCard selectedSku={open ? restock?.product.sku : undefined} onSelect={openPanel} />
      </main>
      <SidePanel
        open={open}
        onClose={closePanel}
        initialFocus={quantityRef}
        labelledBy={titleId}
        describedBy={descriptionId}
      >
        {restock && (
          <RestockPanel
            key={restock.visit}
            product={restock.product}
            titleId={titleId}
            descriptionId={descriptionId}
            quantityRef={quantityRef}
            onClose={closePanel}
          />
        )}
      </SidePanel>
    </div>
  )
}
