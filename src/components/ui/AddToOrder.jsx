import { Check, Plus, SlidersHorizontal } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useToast } from '../Toasts'
import QtyStepper from './QtyStepper'

export default function AddToOrder({
  product,
  onConfigure,
  compact = false,
  iconOnly = false,
  dark = false,
  className = '',
  forceLabel,
}) {
  const cart = useCart()
  const { pushToast } = useToast()

  if (!product || product.infoOnly) return null

  const quantity = cart.quantityByProduct[product.id] ?? 0
  const needsConfiguration =
    product.configurator ||
    (product.variants?.length ?? 0) > 1 ||
    (product.priceOptions?.length ?? 0) > 1 ||
    product.configureOnAdd ||
    (product.options ?? []).length > 0

  const simpleLine = !needsConfiguration
    ? cart.lines.find((line) => line.productId === product.id)
    : null
  const configuredLine = needsConfiguration
    ? cart.lines.find((line) => line.productId === product.id)
    : null

  if (!needsConfiguration && simpleLine) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {!compact && (
          <span
            className={`inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.18em] ${
              dark ? 'text-gold' : 'text-forest'
            }`}
          >
            <Check size={10} aria-hidden="true" /> En tu pedido
          </span>
        )}
        <QtyStepper
          value={simpleLine.qty}
          min={0}
          compact={compact}
          tone={dark ? 'dark' : 'light'}
          label={`Cantidad de ${product.name}`}
          onChange={(next) => {
            if (next <= 0) {
              cart.removeItem(simpleLine.lineId)
              pushToast(`${product.name} retirado del pedido`, { tone: 'remove' })
            } else {
              cart.updateQty(simpleLine.lineId, next)
              pushToast('Pedido actualizado', { tone: 'info' })
            }
          }}
        />
      </div>
    )
  }

  const addSimple = () => {
    cart.addItem(product, {}, 1)
    pushToast(`Añadido al pedido: ${product.name}`, { tone: 'success' })
  }

  const openConfiguration = () => {
    onConfigure?.(product, configuredLine ?? null)
  }

  const label =
    forceLabel ??
    (product.configurator
      ? 'Arma tu bowl'
      : (product.options ?? []).some((group) => group.id === 'guarniciones') ||
          product.configureOnAdd
        ? 'Elegir guarniciones'
        : (product.priceOptions?.length ?? 0) > 1
          ? 'Elegir importe'
          : (product.variants?.length ?? 0) > 1
            ? 'Elegir presentación'
            : (product.options ?? []).length > 0
              ? 'Elegir opciones'
              : 'Añadir')

  if (iconOnly && !needsConfiguration) {
    return (
      <button
        type="button"
        onClick={addSimple}
        aria-label={`Añadir ${product.name}`}
        title={`Añadir ${product.name}`}
        className={`vf-glass-tint grid shrink-0 place-items-center rounded-full shadow-sm transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          dark
            ? 'bg-cream text-terracotta hover:bg-gold hover:text-charcoal'
            : 'bg-terracotta text-cream hover:bg-terracotta-deep'
        } ${compact ? 'h-8 w-8' : 'h-10 w-10'} ${className}`}
      >
        <Plus size={compact ? 13 : 15} strokeWidth={2.2} aria-hidden="true" />
      </button>
    )
  }

  if (iconOnly) {
    return (
      <button
        type="button"
        onClick={openConfiguration}
        aria-haspopup="dialog"
        aria-label={`${quantity > 0 ? 'Editar' : label}: ${product.name}`}
        title={quantity > 0 ? `Editar ${product.name}` : `${label}: ${product.name}`}
        className={`vf-glass-tint relative grid shrink-0 place-items-center rounded-full shadow-sm transition-all duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          dark
            ? 'bg-cream text-terracotta hover:bg-gold hover:text-charcoal'
            : 'bg-terracotta text-cream hover:bg-terracotta-deep'
        } ${compact ? 'h-8 w-8' : 'h-10 w-10'} ${className}`}
      >
        <SlidersHorizontal size={compact ? 13 : 15} strokeWidth={1.9} aria-hidden="true" />
        {quantity > 0 && (
          <span
            className={`absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full px-1 font-mono text-[8px] leading-none ${
              dark ? 'bg-terracotta text-cream' : 'bg-gold text-charcoal'
            }`}
          >
            {quantity}
          </span>
        )}
      </button>
    )
  }

  if (!needsConfiguration) {
    return (
      <button
        type="button"
        onClick={addSimple}
        className={`vf-glass-field group/add inline-flex items-center justify-center gap-2 rounded-full border font-sans font-semibold uppercase transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          dark
            ? 'border-cream/25 text-cream hover:border-gold hover:bg-gold hover:text-charcoal'
            : 'border-terracotta/25 text-terracotta hover:border-terracotta hover:bg-terracotta hover:text-cream'
        } ${compact ? 'h-8 px-3 text-[9px] tracking-[0.16em]' : 'h-10 px-4 text-[10px] tracking-[0.18em]'} ${className}`}
      >
        <Plus size={compact ? 11 : 13} strokeWidth={2} aria-hidden="true" />
        {forceLabel ?? 'Añadir'}
      </button>
    )
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {quantity > 0 && (
        <span
          className={`vf-glass-ticket inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
            dark ? 'bg-cream/10 text-cream/80' : 'bg-forest/8 text-forest'
          }`}
        >
          <Check size={10} aria-hidden="true" /> En pedido · {quantity}
        </span>
      )}
      <button
        type="button"
        onClick={openConfiguration}
        aria-haspopup="dialog"
        className={`vf-glass-field inline-flex items-center justify-center gap-2 rounded-full border font-sans font-semibold uppercase transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
          dark
            ? 'border-gold/50 bg-gold/10 text-gold hover:bg-gold hover:text-charcoal'
            : product.configurator
              ? 'border-terracotta bg-terracotta text-cream hover:bg-terracotta-deep'
              : 'border-terracotta/25 text-terracotta hover:border-terracotta hover:bg-terracotta hover:text-cream'
        } ${compact ? 'h-8 px-3 text-[9px] tracking-[0.16em]' : 'h-10 px-4 text-[10px] tracking-[0.18em]'}`}
      >
        <SlidersHorizontal size={compact ? 11 : 13} strokeWidth={1.8} aria-hidden="true" />
        {quantity > 0 && product.configurator ? 'Editar bowl' : label}
      </button>
    </div>
  )
}
