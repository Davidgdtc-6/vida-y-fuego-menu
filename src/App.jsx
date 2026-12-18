import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CategoryIndex from './components/menu/CategoryIndex'
import CategoryView from './components/menu/CategoryView'
import ProductModal from './components/menu/ProductModal'
import CartDrawer from './components/cart/CartDrawer'
import InfoWindow from './components/InfoWindow'
import Process from './components/sections/Process'
import Philosophy from './components/sections/Philosophy'
import Footer from './components/Footer'
import MobileOrderBar from './components/MobileOrderBar'
import PageLoader from './components/PageLoader'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './components/Toasts'
import { CATEGORY_BY_ID } from './data/menu'
import { useHashRoute } from './hooks/useHashRoute'

const PAGE_TITLES = {
  home: 'Vida & Fuego · Restóbar',
  categories: 'La carta · Vida & Fuego',
  about: 'Nosotros · Vida & Fuego',
  how: 'Cómo pedir · Vida & Fuego',
}

const ROUTE_LABELS = {
  home: 'Inicio',
  categories: 'Carta de categorías',
  about: 'Nosotros',
  how: 'Cómo pedir',
}

function Experience() {
  const route = useHashRoute()
  const [active, setActive] = useState(null)

  const openProduct = useCallback((product) => {
    setActive({ product, line: null })
  }, [])

  const configureProduct = useCallback((product, line = null) => {
    setActive({ product, line: line ?? null })
  }, [])

  const editLine = useCallback((line) => {
    setActive({ product: line.product, line })
  }, [])

  const closeProduct = useCallback(() => setActive(null), [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [route.key])

  const isMenuRoute = route.name === 'categories' || route.name === 'category'

  useEffect(() => {
    document.body.classList.toggle('menu-route', isMenuRoute)
    return () => document.body.classList.remove('menu-route')
  }, [isMenuRoute])

  useEffect(() => {
    const category = route.name === 'category' ? CATEGORY_BY_ID[route.categoryId] : null
    document.title = category ? `${category.name} · Vida & Fuego` : PAGE_TITLES[route.name]
  }, [route.name, route.categoryId])

  const activeLabel =
    route.name === 'category'
      ? `Categoría ${CATEGORY_BY_ID[route.categoryId]?.name ?? ''}`
      : ROUTE_LABELS[route.name]

  return (
    <>
      <Navbar route={route} />

      <main
        id="contenido"
        key={route.key}
        className={route.name === 'home' ? '' : 'window-in'}
      >
        {route.name === 'home' && <Hero />}

        {route.name === 'categories' && <CategoryIndex onOpenProduct={openProduct} />}

        {route.name === 'category' && (
          <CategoryView
            key={route.categoryId}
            categoryId={route.categoryId}
            onOpen={openProduct}
            onConfigure={configureProduct}
          />
        )}

        {route.name === 'about' && (
          <InfoWindow>
            <Philosophy />
          </InfoWindow>
        )}

        {route.name === 'how' && (
          <InfoWindow>
            <Process />
          </InfoWindow>
        )}
      </main>

      {(route.name === 'about' || route.name === 'how') && <Footer />}

      {route.name !== 'home' && (
        <PageLoader key={`loader-${route.key}`} tone={isMenuRoute ? 'dark' : 'light'} />
      )}

      <MobileOrderBar />
      <CartDrawer onEditLine={editLine} />

      {active && (
        <ProductModal
          key={`${active.product.id}-${active.line?.lineId ?? 'new'}`}
          product={active.product}
          line={active.line}
          onClose={closeProduct}
        />
      )}

      <p className="sr-only" role="status" aria-live="polite">
        {activeLabel}
      </p>

      <div
        aria-hidden="true"
        className="noise-layer pointer-events-none fixed inset-0 z-[90] opacity-[0.028] mix-blend-multiply"
      />
    </>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <Experience />
      </CartProvider>
    </ToastProvider>
  )
}
