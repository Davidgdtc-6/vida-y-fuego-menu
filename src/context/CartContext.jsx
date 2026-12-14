import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { PRODUCT_BY_ID } from '../data/menu'
import {
  getProductUnitPrice,
  getSelectionSummary,
  hasPendingPrice,
  isConfigComplete,
  makeLineKey,
  roundMoney,
} from '../lib/catalog'

const STORAGE_KEY = 'vyf-cart-v1'
const CartContext = createContext(null)

function sanitizeConfig(product, rawConfig = {}) {
  const config = {
    variantId: rawConfig.variantId ?? '',
    priceOptionId: rawConfig.priceOptionId ?? '',
    selections: {},
  }

  if (product.variants?.length === 1) {
    config.variantId = product.variants[0].id
  } else if (product.variants?.length > 1) {
    if (!product.variants.some((variant) => variant.id === config.variantId)) {
      config.variantId = ''
    }
  }

  if (product.priceOptions?.length === 1) {
    config.priceOptionId = product.priceOptions[0].id
  } else if (product.priceOptions?.length > 1) {
    if (!product.priceOptions.some((option) => option.id === config.priceOptionId)) {
      config.priceOptionId = ''
    }
  }

  for (const group of product.options ?? []) {
    const source = rawConfig.selections?.[group.id]
    const validIds = new Set(group.choices.map((choice) => choice.id))
    let values = Array.isArray(source) ? source.filter((id) => validIds.has(id)) : []
    values = [...new Set(values)]
    if (group.type === 'single') values = values.slice(0, 1)
    if (group.max) values = values.slice(0, group.max)
    if (values.length) config.selections[group.id] = values
  }

  return config
}

function readStoredCart() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const items = []
    const usedKeys = new Set()

    for (const stored of parsed.slice(0, 100)) {
      const product = PRODUCT_BY_ID[stored?.productId]
      if (!product || !product.available) continue
      const config = sanitizeConfig(product, stored.config)
      if (!isConfigComplete(product, config)) continue
      const lineId = makeLineKey(product.id, config)
      if (usedKeys.has(lineId)) continue
      usedKeys.add(lineId)
      const qty = Math.min(99, Math.max(1, Math.floor(Number(stored.qty) || 1)))
      items.push({ lineId, productId: product.id, qty, config })
    }
    return items
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)
  const [isOpen, setIsOpen] = useState(false)
  const [view, setView] = useState('cart')

  useEffect(() => {
    try {
      const payload = items.map(({ lineId, productId, qty, config }) => ({
        lineId,
        productId,
        qty,
        config,
      }))
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    } catch {
      /* Storage can be unavailable in private mode; the cart still works for this visit. */
    }
  }, [items])

  const addItem = useCallback((product, config, qty = 1) => {
    const cleanConfig = sanitizeConfig(product, config)
    const lineId = makeLineKey(product.id, cleanConfig)
    const safeQty = Math.min(99, Math.max(1, Math.floor(Number(qty) || 1)))
    setItems((current) => {
      const existing = current.find((item) => item.lineId === lineId)
      if (existing) {
        return current.map((item) =>
          item.lineId === lineId
            ? { ...item, qty: Math.min(99, item.qty + safeQty) }
            : item,
        )
      }
      return [...current, { lineId, productId: product.id, qty: safeQty, config: cleanConfig }]
    })
    return lineId
  }, [])

  const updateLine = useCallback((lineId, product, config, qty = 1) => {
    const cleanConfig = sanitizeConfig(product, config)
    const nextLineId = makeLineKey(product.id, cleanConfig)
    const safeQty = Math.min(99, Math.max(1, Math.floor(Number(qty) || 1)))
    setItems((current) => {
      const withoutTarget = current.filter((item) => item.lineId !== lineId)
      const mergeTarget = withoutTarget.find((item) => item.lineId === nextLineId)
      if (mergeTarget) {
        return withoutTarget.map((item) =>
          item.lineId === nextLineId ? { ...item, qty: Math.min(99, item.qty + safeQty) } : item,
        )
      }
      const index = current.findIndex((item) => item.lineId === lineId)
      const replacement = {
        lineId: nextLineId,
        productId: product.id,
        qty: safeQty,
        config: cleanConfig,
      }
      if (index === -1) return [...withoutTarget, replacement]
      const next = [...current]
      next[index] = replacement
      return next.filter(
        (item, itemIndex) => itemIndex === index || item.lineId !== nextLineId,
      )
    })
  }, [])

  const updateQty = useCallback((lineId, qty) => {
    const safeQty = Math.min(99, Math.max(0, Math.floor(Number(qty) || 0)))
    setItems((current) =>
      safeQty === 0
        ? current.filter((item) => item.lineId !== lineId)
        : current.map((item) => (item.lineId === lineId ? { ...item, qty: safeQty } : item)),
    )
  }, [])

  const removeItem = useCallback((lineId) => {
    setItems((current) => current.filter((item) => item.lineId !== lineId))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const openCart = useCallback((nextView = 'cart') => {
    setView(nextView)
    setIsOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsOpen(false)
    setView('cart')
  }, [])

  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = PRODUCT_BY_ID[item.productId]
          if (!product) return null
          const unitPrice = getProductUnitPrice(product, item.config)
          return {
            ...item,
            product,
            unitPrice,
            lineTotal: roundMoney(unitPrice * item.qty),
            summary: getSelectionSummary(product, item.config),
            pendingPrice: hasPendingPrice(product, item.config),
          }
        })
        .filter(Boolean),
    [items],
  )

  const subtotal = useMemo(
    () => roundMoney(lines.reduce((total, line) => total + line.lineTotal, 0)),
    [lines],
  )

  const count = useMemo(() => lines.reduce((total, line) => total + line.qty, 0), [lines])

  const quantityByProduct = useMemo(() => {
    const map = {}
    for (const line of lines) {
      map[line.productId] = (map[line.productId] ?? 0) + line.qty
    }
    return map
  }, [lines])

  const hasPendingPrices = useMemo(
    () => lines.some((line) => line.pendingPrice),
    [lines],
  )

  const value = {
    items,
    lines,
    count,
    subtotal,
    quantityByProduct,
    hasPendingPrices,
    isOpen,
    view,
    setView,
    addItem,
    updateLine,
    updateQty,
    removeItem,
    clearCart,
    openCart,
    closeCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
