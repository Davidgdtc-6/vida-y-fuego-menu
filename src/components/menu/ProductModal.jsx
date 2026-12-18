import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  AlertCircle,
  Camera,
  Check,
  Flame,
  ImageOff,
  ShoppingBag,
  X,
} from 'lucide-react'
import { CATEGORY_BY_ID } from '../../data/menu'
import {
  formatPrice,
  getMissingRequirements,
  getProductUnitPrice,
  getSelectionSummary,
  hasPendingPrice,
  isConfigComplete,
} from '../../lib/catalog'
import { useCart } from '../../context/CartContext'
import { useToast } from '../Toasts'
import { useDialog } from '../../hooks/useDialog'
import ProductImage from '../ui/ProductImage'
import QtyStepper from '../ui/QtyStepper'
import GlassFinish from '../liquid-glass/GlassFinish'

function makeInitialConfig(product, line) {
  if (line?.config) {
    return {
      variantId: line.config.variantId ?? '',
      priceOptionId: line.config.priceOptionId ?? '',
      selections: Object.fromEntries(
        Object.entries(line.config.selections ?? {}).map(([key, value]) => [key, [...value]]),
      ),
    }
  }
  return {
    variantId: product.variants?.length === 1 ? product.variants[0].id : '',
    priceOptionId: product.priceOptions?.length === 1 ? product.priceOptions[0].id : '',
    selections: {},
  }
}

function PriceOptionGroup({ product, config, onChange }) {
  if (!product.priceOptions?.length) return null
  const selected = config.priceOptionId
  return (
    <fieldset>
      <legend className="flex w-full items-center justify-between gap-3">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-cream">
          {product.pendingPresentation ? 'Elige el importe' : 'Presentación'}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/50">
          Obligatorio
        </span>
      </legend>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {product.priceOptions.map((option) => {
          const checked = selected === option.id
          return (
            <label
              key={option.id}
              className={`vf-glass-field-menu relative flex cursor-pointer flex-col rounded-2xl border p-3.5 transition-all duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold ${
                checked
                  ? 'border-gold bg-cream/[0.12] shadow-sm'
                  : 'border-cream/15 hover:border-cream/40'
              }`}
            >
              <input
                type="radio"
                name={`price-option-${product.id}`}
                value={option.id}
                checked={checked}
                onChange={() => onChange(option.id)}
                className="sr-only"
              />
              <span className="flex items-center justify-between gap-2">
                <span className="font-mono text-[15px] font-medium text-cream">
                  {formatPrice(option.price)}
                </span>
                <span
                  className={`grid h-4 w-4 place-items-center rounded-full border ${
                    checked ? 'border-gold bg-gold text-charcoal' : 'border-cream/30'
                  }`}
                  aria-hidden="true"
                >
                  {checked && <Check size={9} strokeWidth={3} />}
                </span>
              </span>
              {product.pendingPresentation && (
                <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.1em] text-cream/55">
                  Presentación por confirmar
                </span>
              )}
            </label>
          )
        })}
      </div>
      {product.priceOptions.length > 1 && (
        <p className="mt-2 font-mono text-[7.5px] uppercase leading-relaxed tracking-[0.1em] text-cream/55">
          El menú solo indica estos importes; no se asigna una presentación sin confirmación.
        </p>
      )}
    </fieldset>
  )
}

function VariantGroup({ product, config, onChange }) {
  if (!product.variants?.length || product.priceOptions?.length) return null
  return (
    <fieldset>
      <legend className="flex w-full items-center justify-between gap-3">
        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-cream">
          Presentación
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-cream/50">
          Obligatorio
        </span>
      </legend>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {product.variants.map((variant) => {
          const checked = config.variantId === variant.id
          return (
            <label
              key={variant.id}
              className={`vf-glass-field-menu relative flex cursor-pointer items-center justify-between gap-2 rounded-2xl border p-3.5 transition-all duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold ${
                checked
                  ? 'border-gold bg-cream/[0.12] shadow-sm'
                  : 'border-cream/15 hover:border-cream/40'
              }`}
            >
              <input
                type="radio"
                name={`variant-${product.id}`}
                value={variant.id}
                checked={checked}
                onChange={() => onChange(variant.id)}
                className="sr-only"
              />
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-cream">
                {variant.label}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-cream">
                  {formatPrice(variant.price)}
                </span>
                <span
                  className={`grid h-4 w-4 place-items-center rounded-full border ${
                    checked ? 'border-gold bg-gold text-charcoal' : 'border-cream/30'
                  }`}
                  aria-hidden="true"
                >
                  {checked && <Check size={9} strokeWidth={3} />}
                </span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function OptionGroup({ group, product, config, onToggle, dark = false }) {
  const selected = config.selections[group.id] ?? []
  const max = group.max ?? (group.type === 'single' ? 1 : undefined)
  const min = group.min ?? (group.required ? 1 : 0)
  const reachedMax = max ? selected.length >= max : false
  const complete = selected.length >= min

  return (
    <fieldset className="vf-glass-inset-menu rounded-[1.5rem] border border-cream/15 p-4 sm:p-5">
      <legend className="sr-only">{group.label}</legend>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-cream">
              {group.label}
            </span>
            {group.required ? (
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] ${
                  complete ? 'bg-cream/10 text-cream/80' : 'bg-gold/15 text-gold'
                }`}
              >
                {complete ? 'Completo' : 'Obligatorio'}
              </span>
            ) : (
              <span className="rounded-full bg-cream/10 px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.1em] text-cream/60">
                Opcional
              </span>
            )}
          </div>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/55">
            {group.instruction}
            {max ? ` · ${selected.length}/${max}` : ''}
          </p>
        </div>
        <span
          className={`grid h-5 w-5 place-items-center rounded-full border ${
            complete
              ? 'border-gold/50 bg-gold/15 text-gold'
              : 'border-cream/20 text-cream/35'
          }`}
          aria-hidden="true"
        >
          <Check size={10} strokeWidth={2.5} />
        </span>
      </div>

      <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {group.choices.map((choice) => {
          const checked = selected.includes(choice.id)
          const disabled = !checked && reachedMax && group.type !== 'single'
          return (
            <label
              key={choice.id}
              className={`relative flex items-start gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-gold ${
                checked
                  ? 'border-gold/60 bg-cream/[0.12] shadow-sm'
                  : 'border-transparent bg-cream/[0.05] hover:border-cream/20'
              } ${disabled ? 'cursor-not-allowed opacity-35' : 'cursor-pointer'}`}
            >
              <input
                type={group.type === 'single' ? 'radio' : 'checkbox'}
                name={`${product.id}-${group.id}`}
                value={choice.id}
                checked={checked}
                disabled={disabled}
                onChange={() => onToggle(group, choice)}
                className="sr-only"
              />
              <span
                className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center border transition ${
                  group.type === 'single' ? 'rounded-full' : 'rounded-[4px]'
                } ${
                  checked
                    ? 'border-gold bg-gold text-charcoal'
                    : 'border-cream/30 bg-cream/[0.06]'
                }`}
                aria-hidden="true"
              >
                {checked && <Check size={9} strokeWidth={3} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-medium leading-snug text-cream">
                  {choice.name}
                </span>
                {choice.group && (
                  <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.1em] text-cream/50">
                    {choice.group}
                  </span>
                )}
                {choice.description && (
                  <span className="mt-0.5 line-clamp-2 block text-[7.5px] leading-snug text-cream/60">
                    {choice.description}
                  </span>
                )}
                {choice.incompleteDescription && (
                  <span className="mt-0.5 block font-mono text-[6.5px] uppercase tracking-[0.06em] text-gold/75">
                    Descripción incompleta en la carta
                  </span>
                )}
                {choice.pendingPrice && (
                  <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.06em] text-gold/85">
                    Recargo por confirmar
                  </span>
                )}
              </span>
              {choice.price > 0 && (
                <span className="mt-0.5 shrink-0 font-mono text-[9px] text-cream">
                  +{formatPrice(choice.price)}
                </span>
              )}
            </label>
          )
        })}
      </div>

      {group.note && (
        <p className="mt-3 flex items-start gap-1.5 border-t border-cream/15 pt-2.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-cream/55">
          <AlertCircle size={9} className="mt-0.5 shrink-0" aria-hidden="true" />
          {group.note}
        </p>
      )}
    </fieldset>
  )
}

export default function ProductModal({ product, line, onClose }) {
  const cart = useCart()
  const { pushToast } = useToast()
  const category = CATEGORY_BY_ID[product.category]
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const [config, setConfig] = useState(() => makeInitialConfig(product, line))
  const [qty, setQty] = useState(line?.qty ?? 1)
  const [error, setError] = useState('')
  const [attempted, setAttempted] = useState(false)

  useDialog({
    open: true,
    onClose,
    containerRef: panelRef,
    initialFocusRef: closeRef,
  })

  const unitPrice = getProductUnitPrice(product, config)
  const missing = getMissingRequirements(product, config)
  const complete = isConfigComplete(product, config)
  const pending = hasPendingPrice(product, config)
  const summary = getSelectionSummary(product, config)
  const isBowl = Boolean(product.configurator)
  const groups = product.options ?? []
  const completedGroups = groups.filter((group) => {
    const count = (config.selections[group.id] ?? []).length
    return count >= (group.min ?? (group.required ? 1 : 0))
  }).length
  const progress = groups.length ? Math.round((completedGroups / groups.length) * 100) : 100

  const toggleChoice = (group, choice) => {
    setError('')
    setConfig((current) => {
      const existing = current.selections[group.id] ?? []
      if (group.type === 'single') {
        return {
          ...current,
          selections: { ...current.selections, [group.id]: [choice.id] },
        }
      }
      if (existing.includes(choice.id)) {
        return {
          ...current,
          selections: {
            ...current.selections,
            [group.id]: existing.filter((id) => id !== choice.id),
          },
        }
      }
      const max = group.max
      if (max && existing.length >= max) return current
      return {
        ...current,
        selections: { ...current.selections, [group.id]: [...existing, choice.id] },
      }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setAttempted(true)
    if (!complete) {
      const message = `Completa: ${missing.join(', ')}.`
      setError(message)
      pushToast(message, { tone: 'info' })
      return
    }

    if (line?.lineId) {
      cart.updateLine(line.lineId, product, config, qty)
      pushToast(`Actualizado: ${product.name}`, { tone: 'success' })
    } else {
      cart.addItem(product, config, qty)
      pushToast(`Añadido al pedido: ${product.name}`, { tone: 'success' })
    }
    onClose()
  }

  const addAnother = !line
  const addLabel = line
    ? 'Actualizar pedido'
    : addAnother
      ? 'Añadir al pedido'
      : 'Añadir'

  const footer = (
    <div className="vf-glass-toolbar-menu shrink-0 border-t border-cream/15 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3.5 sm:px-6">
      {error && (
        <p
          role="alert"
          className="mb-2.5 flex items-center gap-1.5 rounded-xl bg-gold/15 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.08em] text-gold"
        >
          <AlertCircle size={11} aria-hidden="true" />
          {error}
        </p>
      )}
      <div className="flex items-center gap-3">
        <div className="hidden sm:block">
          <span className="block font-mono text-[7px] uppercase tracking-[0.16em] text-cream/55">
            Cantidad
          </span>
          <div className="mt-1">
            <QtyStepper value={qty} min={1} max={20} onChange={setQty} label="Cantidad" tone="dark" />
          </div>
        </div>

        <div className="flex-1 sm:text-right">
          <span className="block font-mono text-[7px] uppercase tracking-[0.16em] text-cream/55">
            {(product.priceOptions?.length > 1 && !config.priceOptionId) ||
            (product.variants?.length > 1 && !config.variantId)
              ? 'Desde'
              : product.pendingPresentation
                ? 'Importe seleccionado'
                : 'Total'}
          </span>
          <span className="mt-0.5 block font-mono text-xl font-medium tracking-tight text-cream">
            {formatPrice(unitPrice * qty)}
          </span>
        </div>

        {product.infoOnly ? (
          <button
            type="button"
            onClick={onClose}
            className="vf-glass-tint inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cream px-6 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-terracotta transition hover:bg-gold hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Entendido
          </button>
        ) : (
          <div className="flex flex-col gap-1.5">
            <button
              type="submit"
              form={`product-form-${product.id}`}
              className={`group relative inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-terracotta transition-all duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-6 ${
                complete || !attempted
                  ? 'bg-cream hover:bg-gold hover:text-charcoal'
                  : 'bg-cream'
              }`}
            >
              <GlassFinish
                material="tinted"
                pull={false}
                optics={{ borderColor: '#ffffff', borderAlpha: 0.24, shadow: 0.7 }}
              />
              <ShoppingBag size={13} strokeWidth={1.8} aria-hidden="true" />
              {line ? addLabel : complete ? addLabel : 'Revisar opciones'}
            </button>
            <span className="hidden text-right font-mono text-[7px] uppercase tracking-[0.08em] text-cream/50 sm:block">
              {pending ? 'Incluye precio por confirmar' : 'IVA incluido'}
            </span>
          </div>
        )}

        <div className="sm:hidden">
          <QtyStepper value={qty} min={1} max={20} onChange={setQty} compact label="Cantidad" tone="dark" />
        </div>
      </div>
    </div>
  )

  return createPortal(
    <div className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-5">
      <div
        className="fade-in absolute inset-0 bg-charcoal/55 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="vf-glass-panel-menu menu-theme sheet-in relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[2rem] border border-cream/25 sm:max-h-[90dvh] sm:rounded-[2.5rem]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="vf-glass-chip-menu absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-cream/50 hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-4 sm:top-4"
          aria-label="Cerrar detalles"
        >
          <X size={15} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[13rem] overflow-hidden bg-forest lg:min-h-full">
              {product.image ? (
                <ProductImage
                  slug={product.image}
                  alt={product.referential ? `${product.name}, imagen referencial` : product.name}
                  className="absolute inset-0 h-full w-full object-cover"
                  sizes="(min-width:1024px) 42vw, 100vw"
                  eager
                />
              ) : (
                <div className="absolute inset-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(198,166,106,0.22),transparent_55%)]" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-10 right-0 font-script text-[16rem] leading-none text-cream/[0.08]"
                  >
                    {product.name.charAt(0)}
                  </span>
                  <div className="absolute inset-x-5 top-5 flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.24em] text-cream/55">
                    <Flame size={11} strokeWidth={1.5} aria-hidden="true" /> {category?.kicker}
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <span className="block h-px w-10 bg-gold/70" aria-hidden="true" />
                    <p className="mt-3 font-display text-2xl font-light italic text-cream/80">
                      {product.name}
                    </p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-charcoal/10 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-terracotta-deep/10" />
              {product.image && (
                <span className="vf-glass-chip-dark absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[7px] uppercase tracking-[0.14em] text-cream/80">
                  {product.referential ? (
                    <ImageOff size={9} aria-hidden="true" />
                  ) : (
                    <Camera size={9} aria-hidden="true" />
                  )}
                  {product.referential ? 'Imagen referencial' : 'Foto del restaurante'}
                </span>
              )}
            </div>

            <div className="p-5 pt-14 sm:p-7 sm:pt-16 lg:p-8 lg:pt-16">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[8px] uppercase tracking-[0.2em] text-gold/85">
                <span>{category?.navLabel}</span>
                {product.weight && (
                  <>
                    <span className="h-px w-4 bg-gold/40" aria-hidden="true" />
                    <span>{product.weight}</span>
                  </>
                )}
                {product.meta && (
                  <>
                    <span className="h-px w-4 bg-gold/40" aria-hidden="true" />
                    <span>{product.meta}</span>
                  </>
                )}
              </div>

              <h2
                id="product-modal-title"
                className="mt-2 font-display text-[2.3rem] font-light leading-[1.04] tracking-[-0.015em] text-cream sm:text-[2.8rem]"
              >
                {product.name}
              </h2>

              {product.description ? (
                <p className="mt-3 text-[12px] leading-relaxed text-cream/75">
                  {product.description}
                </p>
              ) : (
                <p className="mt-3 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.12em] text-cream/50">
                  <ImageOff size={11} aria-hidden="true" /> Consulta la preparación en el local
                </p>
              )}

              {product.incompleteDescription && (
                <p className="mt-3 flex items-start gap-2 rounded-xl bg-gold/10 px-3 py-2.5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.06em] text-gold/90">
                  <AlertCircle size={11} className="mt-0.5 shrink-0" aria-hidden="true" />
                  La descripción de la carta original está incompleta. No añadimos ingredientes
                  que no estén confirmados.
                </p>
              )}

              {product.notes?.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  {product.notes.map((note) => (
                    <p
                      key={note}
                      className="flex items-start gap-1.5 font-mono text-[8px] uppercase leading-relaxed tracking-[0.06em] text-cream/55"
                    >
                      <AlertCircle size={9} className="mt-0.5 shrink-0" aria-hidden="true" />
                      {note}
                    </p>
                  ))}
                </div>
              )}

              {isBowl && (
                <div className="vf-glass-tint mt-5 rounded-[1.5rem] bg-forest p-4 text-cream sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-[7.5px] uppercase tracking-[0.24em] text-gold/80">
                        Configurador
                      </span>
                      <p className="mt-0.5 font-script text-2xl leading-none">
                        {product.configuratorTitle}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] tabular-nums text-cream/60">
                      {completedGroups}/{groups.length}
                    </span>
                  </div>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-cream/15">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-cream/55">
                    {product.configuratorText} Tu bowl incluye una proteína a elección.
                  </p>
                </div>
              )}

              <form
                id={`product-form-${product.id}`}
                onSubmit={handleSubmit}
                className="mt-5 space-y-3.5"
              >
                <VariantGroup
                  product={product}
                  config={config}
                  onChange={(variantId) => {
                    setError('')
                    setConfig((current) => ({ ...current, variantId }))
                  }}
                />

                <PriceOptionGroup
                  product={product}
                  config={config}
                  onChange={(priceOptionId) => {
                    setError('')
                    setConfig((current) => ({ ...current, priceOptionId }))
                  }}
                />

                {groups.map((group) => (
                  <OptionGroup
                    key={group.id}
                    group={group}
                    product={product}
                    config={config}
                    onToggle={toggleChoice}
                  />
                ))}

                {!groups.length && !product.priceOptions?.length && !product.variants?.length && (
                  <div className="vf-glass-ticket-menu flex items-center gap-2 rounded-2xl border border-cream/15 px-4 py-3 font-mono text-[8px] uppercase tracking-[0.1em] text-cream/60">
                    <Check size={11} className="text-gold" aria-hidden="true" />
                    Listo para añadir a tu pedido
                  </div>
                )}
              </form>

              {attempted && !complete && (
                <p className="mt-3 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-gold">
                  <AlertCircle size={10} aria-hidden="true" />
                  Falta elegir: {missing.join(', ')}
                </p>
              )}

              {summary.length > 0 && (
                <div className="vf-glass-ticket-menu mt-4 rounded-2xl border border-cream/15 px-4 py-3">
                  <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-cream/50">
                    Tu selección
                  </span>
                  <p className="mt-1 text-[10px] leading-relaxed text-cream/65">
                    {summary.join(' · ')}
                  </p>
                </div>
              )}

              {pending && (
                <p className="mt-3 flex items-start gap-1.5 font-mono text-[7.5px] uppercase leading-relaxed tracking-[0.06em] text-gold/85">
                  <AlertCircle size={10} className="mt-0.5 shrink-0" aria-hidden="true" />
                  Hay una opción con precio por confirmar. No añadimos cargos que la carta no
                  indique.
                </p>
              )}
            </div>
          </div>
        </div>

        {footer}
      </div>
    </div>,
    document.body,
  )
}
