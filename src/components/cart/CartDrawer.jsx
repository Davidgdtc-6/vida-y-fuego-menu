import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertCircle,
  ArrowLeft,
  Bike,
  ChevronRight,
  MapPin,
  MessageCircle,
  Pencil,
  Receipt,
  ShoppingBag,
  Store,
  Trash2,
  X,
} from 'lucide-react'
import { SITE } from '../../data/site'
import { formatTotal } from '../../lib/catalog'
import { DELIVERY_FEE, FULFILLMENT, getOrderTotals } from '../../lib/order'
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  isPhoneValid,
} from '../../lib/whatsapp'
import { useCart } from '../../context/CartContext'
import { useToast } from '../Toasts'
import { useDialog } from '../../hooks/useDialog'
import ProductImage from '../ui/ProductImage'
import QtyStepper from '../ui/QtyStepper'
import GlassFinish from '../liquid-glass/GlassFinish'

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={id}
          className="font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-charcoal"
        >
          {label}
        </label>
        {hint && (
          <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/35">
            {hint}
          </span>
        )}
      </div>
      <div className="mt-1.5">{children}</div>
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 flex items-center gap-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-terracotta"
        >
          <AlertCircle size={9} aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'vf-glass-field h-11 w-full rounded-xl border border-charcoal/15 px-3.5 text-[12px] text-charcoal outline-none transition placeholder:text-charcoal/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10'

const EMPTY_CUSTOMER = {
  name: '',
  phone: '',
  address: '',
  notes: '',
}

function ReceiptTotals({ subtotal, deliveryFee = 0, total, className = '' }) {
  return (
    <div
      className={`vf-glass-ticket rounded-2xl border border-dashed border-charcoal/25 px-4 py-3.5 ${className}`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-charcoal/45">
          Subtotal
        </span>
        <span className="font-mono text-[11px] tabular-nums text-charcoal">
          {formatTotal(subtotal)}
        </span>
      </div>

      {deliveryFee > 0 && (
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <span className="font-mono text-[7.5px] uppercase tracking-[0.12em] text-charcoal/45">
            Delivery (base)
          </span>
          <span className="font-mono text-[11px] tabular-nums text-charcoal">
            +{formatTotal(deliveryFee)}
          </span>
        </div>
      )}

      <div className="mt-2.5 flex items-end justify-between gap-3 border-t border-dashed border-charcoal/20 pt-2.5">
        <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Total
        </span>
        <span className="font-mono text-[1.2rem] font-medium leading-none tabular-nums text-terracotta">
          {formatTotal(total)}
        </span>
      </div>
    </div>
  )
}

export default function CartDrawer({ onEditLine }) {
  const cart = useCart()
  const { pushToast } = useToast()
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const nameRef = useRef(null)
  const phoneRef = useRef(null)
  const addressRef = useRef(null)
  const [customer, setCustomer] = useState(EMPTY_CUSTOMER)
  const [fulfillment, setFulfillment] = useState(FULFILLMENT.pickup)
  const [errors, setErrors] = useState({})
  const [clearing, setClearing] = useState(false)

  useDialog({
    open: cart.isOpen,
    onClose: cart.closeCart,
    containerRef: panelRef,
    initialFocusRef: closeRef,
  })

  if (!cart.isOpen) return null

  const stage = cart.view === 'checkout' ? 'checkout' : 'cart'
  const isEmpty = cart.lines.length === 0
  const isDelivery = fulfillment === FULFILLMENT.delivery
  const totals = getOrderTotals(cart.subtotal, fulfillment)

  const closeAndBrowse = () => {
    cart.closeCart()
    window.setTimeout(() => {
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
  }

  const clearCart = () => {
    setClearing(true)
  }

  const confirmClear = () => {
    cart.clearCart()
    cart.setView('cart')
    setClearing(false)
    pushToast('Pedido vaciado', { tone: 'remove' })
  }

  const handleCheckout = () => {
    if (isEmpty) return
    cart.setView('checkout')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (customer.name.trim().length < 2) {
      nextErrors.name = 'Escribe tu nombre.'
    }
    if (!isPhoneValid(customer.phone)) {
      nextErrors.phone = 'Escribe un número de contacto válido.'
    }
    if (isDelivery && customer.address.trim().length < 5) {
      nextErrors.address = 'Escribe la dirección exacta de entrega.'
    }
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length) {
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.phone) phoneRef.current?.focus()
      else addressRef.current?.focus()
      return
    }

    const message = buildOrderMessage({
      lines: cart.lines,
      subtotal: cart.subtotal,
      customer,
      fulfillment,
      deliveryFee: totals.deliveryFee,
      total: totals.total,
    })
    const url = buildWhatsAppUrl(message)
    window.open(url, '_blank', 'noopener,noreferrer')

    // The order leaves the local cart as soon as it is handed to WhatsApp:
    // returning to the site should never show a stale "ready" screen.
    cart.clearCart()
    cart.setView('cart')
    cart.closeCart()
    setCustomer(EMPTY_CUSTOMER)
    setErrors({})
    setClearing(false)
    pushToast('Pedido enviado a WhatsApp. Revisa la conversación.', { tone: 'success' })
  }

  const headerTitle = stage === 'checkout' ? 'Confirmar pedido' : 'Tu pedido'

  return createPortal(
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fade-in absolute inset-0 bg-charcoal/50 backdrop-blur-md"
        onClick={cart.closeCart}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="vf-glass-drawer drawer-in relative flex h-full w-full flex-col border-l border-charcoal/10 sm:max-w-[28rem]"
      >
        <header className="vf-glass-toolbar flex shrink-0 items-center gap-3 border-b border-charcoal/10 px-4 pb-3.5 pt-[max(1rem,env(safe-area-inset-top))] sm:px-5">
          {stage === 'checkout' && (
            <button
              type="button"
              onClick={() => cart.setView('cart')}
              className="vf-glass-chip grid h-9 w-9 place-items-center rounded-full border text-charcoal/70 transition hover:border-terracotta/30 hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              aria-label="Volver al pedido"
            >
              <ArrowLeft size={15} aria-hidden="true" />
            </button>
          )}
          <div className="flex min-w-0 flex-1 items-baseline gap-2">
            <h2 id="cart-title" className="font-script text-[2.1rem] leading-none text-terracotta">
              {headerTitle}
            </h2>
            {stage === 'cart' && !isEmpty && (
              <span className="rounded-full bg-terracotta/10 px-2 py-0.5 font-mono text-[8px] tabular-nums text-terracotta">
                {cart.count}
              </span>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={cart.closeCart}
            className="vf-glass-chip grid h-9 w-9 place-items-center rounded-full border text-charcoal transition hover:border-terracotta/40 hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label="Cerrar pedido"
          >
            <X size={15} strokeWidth={2} aria-hidden="true" />
          </button>
        </header>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-7 py-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-charcoal/[0.05] text-charcoal/35">
              <ShoppingBag size={24} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <h3 className="mt-5 font-display text-2xl font-light italic text-charcoal">
              Tu pedido está vacío
            </h3>
            <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-charcoal/50">
              Explora el menú, personaliza tus platos y vuelve aquí para enviar tu pedido.
            </p>
            <button
              type="button"
              onClick={closeAndBrowse}
              className="relative mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-6 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-terracotta-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <GlassFinish
                material="tinted"
                pull={false}
                optics={{ borderColor: '#ffffff', borderAlpha: 0.24, shadow: 0.65 }}
              />
              Explorar el menú
              <ChevronRight size={13} aria-hidden="true" />
            </button>
          </div>
        ) : stage === 'checkout' ? (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
              <div className="vf-glass-ticket rounded-2xl border border-charcoal/10 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-forest/10 text-forest">
                    <ShoppingBag size={12} aria-hidden="true" />
                  </span>
                  <div className="flex-1">
                    <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                      Tu pedido
                    </span>
                    <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/40">
                      {cart.count} {cart.count === 1 ? 'producto' : 'productos'} ·{" "}
                      {formatTotal(cart.subtotal)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => cart.setView('cart')}
                    className="font-mono text-[7.5px] uppercase tracking-[0.1em] text-terracotta underline-offset-4 hover:underline"
                  >
                    Editar
                  </button>
                </div>
              </div>

              <fieldset className="mt-4">
                <legend className="font-sans text-[9px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                  Tipo de entrega
                </legend>
                <div className="mt-2 grid gap-2">
                  <label
                    className={`vf-glass-field flex cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-3 transition focus-within:ring-2 focus-within:ring-terracotta/15 ${
                      !isDelivery
                        ? 'border-terracotta bg-terracotta/[0.06]'
                        : 'border-charcoal/10 hover:border-terracotta/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfillment"
                      value={FULFILLMENT.pickup}
                      checked={!isDelivery}
                      onChange={() => {
                        setFulfillment(FULFILLMENT.pickup)
                        setErrors((current) => ({ ...current, address: '' }))
                      }}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        !isDelivery
                          ? 'bg-terracotta text-cream'
                          : 'bg-charcoal/[0.05] text-charcoal/45'
                      }`}
                    >
                      <Store size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                        Retiro en el restaurante
                      </span>
                      <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/40">
                        Sin costo adicional
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                        !isDelivery ? 'border-terracotta' : 'border-charcoal/25'
                      }`}
                    >
                      {!isDelivery && <span className="h-2 w-2 rounded-full bg-terracotta" />}
                    </span>
                  </label>

                  <label
                    className={`vf-glass-field flex cursor-pointer items-center gap-3 rounded-2xl border px-3.5 py-3 transition focus-within:ring-2 focus-within:ring-terracotta/15 ${
                      isDelivery
                        ? 'border-terracotta bg-terracotta/[0.06]'
                        : 'border-charcoal/10 hover:border-terracotta/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fulfillment"
                      value={FULFILLMENT.delivery}
                      checked={isDelivery}
                      onChange={() => setFulfillment(FULFILLMENT.delivery)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                        isDelivery
                          ? 'bg-terracotta text-cream'
                          : 'bg-charcoal/[0.05] text-charcoal/45'
                      }`}
                    >
                      <Bike size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-charcoal">
                        Enviar por delivery
                      </span>
                      <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/40">
                        Costo base +{formatTotal(DELIVERY_FEE)}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border ${
                        isDelivery ? 'border-terracotta' : 'border-charcoal/25'
                      }`}
                    >
                      {isDelivery && <span className="h-2 w-2 rounded-full bg-terracotta" />}
                    </span>
                  </label>
                </div>
              </fieldset>

              <form
                id="checkout-form"
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-4"
              >
                <Field
                  id="checkout-name"
                  label="Nombre"
                  hint="Obligatorio"
                  error={errors.name}
                >
                  <input
                    ref={nameRef}
                    id="checkout-name"
                    name="name"
                    autoComplete="name"
                    value={customer.name}
                    onChange={(event) => {
                      setCustomer((current) => ({ ...current, name: event.target.value }))
                      setErrors((current) => ({ ...current, name: '' }))
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                    placeholder="Tu nombre"
                    className={inputClass}
                  />
                </Field>

                <Field
                  id="checkout-phone"
                  label="Teléfono de contacto"
                  hint="Obligatorio"
                  error={errors.phone}
                >
                  <input
                    ref={phoneRef}
                    id="checkout-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={customer.phone}
                    onChange={(event) => {
                      setCustomer((current) => ({ ...current, phone: event.target.value }))
                      setErrors((current) => ({ ...current, phone: '' }))
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'checkout-phone-error' : undefined}
                    placeholder="09X XXX XXXX"
                    className={inputClass}
                  />
                </Field>

                {isDelivery && (
                  <Field
                    id="checkout-address"
                    label="Dirección exacta"
                    hint="Obligatorio"
                    error={errors.address}
                  >
                    <div className="relative">
                      <MapPin
                        size={13}
                        className="pointer-events-none absolute left-3.5 top-3.5 text-charcoal/35"
                        aria-hidden="true"
                      />
                      <textarea
                        ref={addressRef}
                        id="checkout-address"
                        name="address"
                        rows={2}
                        autoComplete="street-address"
                        value={customer.address}
                        onChange={(event) => {
                          setCustomer((current) => ({
                            ...current,
                            address: event.target.value,
                          }))
                          setErrors((current) => ({ ...current, address: '' }))
                        }}
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                        placeholder="Calle, número, sector y referencia exacta"
                        className="vf-glass-field w-full resize-none rounded-xl border border-charcoal/15 py-3 pl-9 pr-3.5 text-[12px] text-charcoal outline-none transition placeholder:text-charcoal/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10"
                      />
                    </div>
                  </Field>
                )}

                <Field
                  id="checkout-notes"
                  label="Observaciones"
                  hint="Opcional"
                >
                  <textarea
                    id="checkout-notes"
                    name="notes"
                    rows={3}
                    value={customer.notes}
                    onChange={(event) =>
                      setCustomer((current) => ({ ...current, notes: event.target.value }))
                    }
                    placeholder="Alergias, indicaciones o alguna consulta…"
                    className="vf-glass-field w-full resize-none rounded-xl border border-charcoal/15 px-3.5 py-3 text-[12px] text-charcoal outline-none transition placeholder:text-charcoal/30 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10"
                  />
                </Field>
              </form>

              <div className="mt-5">
                <ReceiptTotals
                  subtotal={cart.subtotal}
                  deliveryFee={totals.deliveryFee}
                  total={totals.total}
                />
                <p className="mt-2 font-mono text-[7px] uppercase leading-relaxed tracking-[0.06em] text-charcoal/35">
                  {SITE.priceNotice}
                </p>
                {cart.hasPendingPrices && (
                  <p className="mt-2 flex items-start gap-1.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.06em] text-terracotta/65">
                    <AlertCircle size={9} className="mt-0.5 shrink-0" aria-hidden="true" />
                    Hay opciones con precio por confirmar. No se añaden cargos automáticos.
                  </p>
                )}
              </div>

              <p className="mt-3 text-center font-mono text-[7px] uppercase leading-relaxed tracking-[0.06em] text-charcoal/35">
                Al enviar se abrirá WhatsApp con el resumen. El pedido se confirma en la
                conversación.
              </p>
            </div>

            <div className="vf-glass-toolbar shrink-0 border-t border-charcoal/10 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-5">
              <div className="mb-2 flex items-end justify-between gap-3">
                <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-charcoal/40">
                  Total del pedido
                </span>
                <span className="font-mono text-[1.05rem] font-medium leading-none tabular-nums text-terracotta">
                  {formatTotal(totals.total)}
                </span>
              </div>
              <button
                type="submit"
                form="checkout-form"
                className="relative inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <GlassFinish
                  material="tinted"
                  pull={false}
                  optics={{ borderColor: '#ffffff', borderAlpha: 0.22, shadow: 0.65 }}
                />
                <MessageCircle size={14} aria-hidden="true" />
                Enviar pedido por WhatsApp
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-5">
              {clearing ? (
                <div className="fade-in flex h-full flex-col items-center justify-center px-4 py-10 text-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-terracotta/10 text-terracotta">
                    <Trash2 size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-light italic text-charcoal">
                    ¿Vaciar tu pedido?
                  </h3>
                  <p className="mt-2 max-w-xs text-[11px] leading-relaxed text-charcoal/50">
                    Se quitarán los {cart.count} productos de este dispositivo. Esta acción no
                    se puede deshacer.
                  </p>
                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setClearing(false)}
                      className="vf-glass-field inline-flex h-10 items-center rounded-full border border-charcoal/15 px-5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:border-charcoal"
                    >
                      Conservar
                    </button>
                    <button
                      type="button"
                      onClick={confirmClear}
                      className="vf-glass-tint inline-flex h-10 items-center rounded-full bg-terracotta px-5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.14em] text-cream transition hover:bg-terracotta-deep"
                    >
                      Vaciar pedido
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-3 border-b border-dashed border-charcoal/20 pb-2.5 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[7px] uppercase tracking-[0.2em] text-charcoal/45">
                      <Receipt size={10} aria-hidden="true" />
                      Detalle del pedido
                    </span>
                    <span className="font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/35">
                      {cart.count} {cart.count === 1 ? 'artículo' : 'artículos'}
                    </span>
                  </div>

                  <ul>
                  {cart.lines.map((line) => {
                    const configurable =
                      line.product.options?.length > 0 ||
                      line.product.priceOptions?.length > 1 ||
                      line.product.variants?.length > 1
                    return (
                      <li
                        key={line.lineId}
                        className="flex gap-3 border-b border-dashed border-charcoal/20 py-4 last:border-b-0"
                      >
                        <div className="relative h-[4.5rem] w-[3.8rem] shrink-0 overflow-hidden rounded-xl bg-forest">
                          {line.product.image ? (
                            <ProductImage
                              slug={line.product.image}
                              alt={line.product.name}
                              className="h-full w-full object-cover"
                              sizes="72px"
                            />
                          ) : (
                            <div className="grid h-full w-full place-items-center">
                              <span className="font-script text-3xl text-cream/60">
                                {line.product.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h3 className="font-sans text-[10.5px] font-semibold uppercase leading-snug tracking-[0.06em] text-charcoal">
                                {line.product.name}
                              </h3>
                              {line.product.description && (
                                <p className="mt-1 line-clamp-3 text-[8.5px] leading-relaxed text-charcoal/45">
                                  {line.product.description}
                                </p>
                              )}
                              {line.summary.length > 0 && (
                                <p className="mt-1 text-[9px] leading-relaxed text-charcoal/45">
                                  {line.summary.join(' · ')}
                                </p>
                              )}
                              <p className="mt-1.5 font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/35">
                                {line.qty} × {formatTotal(line.unitPrice)}
                              </p>
                              {line.pendingPrice && (
                                <span className="mt-1 inline-flex items-center gap-1 font-mono text-[6.5px] uppercase tracking-[0.06em] text-terracotta/70">
                                  <AlertCircle size={8} aria-hidden="true" /> Precio por confirmar
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 font-mono text-[11px] tabular-nums text-terracotta">
                              {formatTotal(line.lineTotal)}
                            </span>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <QtyStepper
                              value={line.qty}
                              min={1}
                              max={99}
                              compact
                              label={`Cantidad de ${line.product.name}`}
                              onChange={(next) => cart.updateQty(line.lineId, next)}
                            />
                            <div className="flex items-center gap-0.5">
                              {configurable && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    cart.closeCart()
                                    onEditLine(line)
                                  }}
                                  className="grid h-8 w-8 place-items-center rounded-full text-charcoal/40 transition hover:bg-charcoal/[0.05] hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                                  aria-label={`Editar ${line.product.name}`}
                                >
                                  <Pencil size={12} aria-hidden="true" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  cart.removeItem(line.lineId)
                                  pushToast(`${line.product.name} retirado`, {
                                    tone: 'remove',
                                  })
                                }}
                                className="grid h-8 w-8 place-items-center rounded-full text-charcoal/40 transition hover:bg-terracotta/10 hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                                aria-label={`Quitar ${line.product.name} del pedido`}
                              >
                                <Trash2 size={12} aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
                </>
              )}
            </div>

            {!clearing && (
              <div className="vf-glass-toolbar shrink-0 border-t border-charcoal/10 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-5">
                <ReceiptTotals
                  subtotal={cart.subtotal}
                  deliveryFee={totals.deliveryFee}
                  total={totals.total}
                />

                <p className="mt-2 font-mono text-[7px] uppercase leading-relaxed tracking-[0.06em] text-charcoal/35">
                  {SITE.priceNotice}
                </p>

                {cart.hasPendingPrices && (
                  <p className="mt-1.5 flex items-start gap-1.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.06em] text-terracotta/65">
                    <AlertCircle size={9} className="mt-0.5 shrink-0" aria-hidden="true" />
                    Tienes opciones con precio por confirmar.
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="relative mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-terracotta px-5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-cream transition hover:bg-terracotta-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <GlassFinish
                    material="tinted"
                    pull={false}
                    optics={{ borderColor: '#ffffff', borderAlpha: 0.24, shadow: 0.65 }}
                  />
                  Continuar con el pedido
                  <ChevronRight size={13} aria-hidden="true" />
                </button>

                <div className="mt-1 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={cart.closeCart}
                    className="inline-flex h-9 items-center font-sans text-[8px] font-semibold uppercase tracking-[0.16em] text-charcoal/45 transition hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    Seguir eligiendo
                  </button>
                  <button
                    type="button"
                    onClick={() => setClearing(true)}
                    className="inline-flex h-9 items-center font-mono text-[7px] uppercase tracking-[0.1em] text-charcoal/30 underline-offset-4 transition hover:text-terracotta hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                  >
                    Vaciar pedido
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}
