import styles from './App.module.css'
import { KpiCard } from './components/KpiCard/KpiCard.tsx'
import { kpis, store } from './data.ts'
import { AppBar } from './features/AppBar/AppBar.tsx'
import { BestSellerCard } from './features/BestSellerCard/BestSellerCard.tsx'
import { ProductsCard } from './features/ProductsCard/ProductsCard.tsx'
import { SalesChart } from './features/SalesChart/SalesChart.tsx'
import { Sidebar } from './features/Sidebar/Sidebar.tsx'
import { useIsDesktop } from './lib/useMediaQuery.ts'

export default function App() {
  const isDesktop = useIsDesktop()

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
        <ProductsCard />
      </main>
    </div>
  )
}
