import { AlertCircle, ArrowUpRight, Flame } from 'lucide-react'
import { PENDING_DATA } from '../../data/site'
import { describeCardPrice, groupBy } from '../../lib/catalog'
import ProductCard from './ProductCard'
import ProductImage from '../ui/ProductImage'
import AddToOrder from '../ui/AddToOrder'

function Reveal({ children, className = '' }) {
  return (
    <div data-reveal="item" className={className}>
      {children}
    </div>
  )
}

function CardGrid({ products, onOpen, onConfigure, variant = 'grid' }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
      {products.map((product) => (
        <Reveal key={product.id} className="h-full">
          <ProductCard
            product={product}
            onOpen={onOpen}
            onConfigure={onConfigure}
            variant={variant}
            className="h-full"
          />
        </Reveal>
      ))}
    </div>
  )
}

function MenuRow({ product, onOpen, onConfigure }) {
  return (
    <li
      data-reveal="item"
      className="group flex items-center gap-3 border-b border-charcoal/10 py-3"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="text-left font-sans text-[12px] font-semibold uppercase leading-snug tracking-[0.065em] text-charcoal transition-colors hover:text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {product.name}
          </button>
          {product.weight && (
            <span className="vf-glass-chip rounded-full px-2 py-0.5 font-mono text-[7px] uppercase tracking-[0.08em] text-charcoal/45">
              {product.weight}
            </span>
          )}
        </div>
        {product.meta && (
          <span className="mt-0.5 block font-mono text-[7px] uppercase tracking-[0.12em] text-charcoal/40">
            {product.meta}
          </span>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <span className="whitespace-nowrap font-mono text-[14px] font-semibold tracking-tight text-terracotta">
          {describeCardPrice(product)}
        </span>
        <AddToOrder product={product} onConfigure={onConfigure} compact className="shrink-0" />
      </div>
    </li>
  )
}

function FeatureImage({ slug, alt, children, className = '', sizes = '(min-width:1024px) 42vw, 100vw' }) {
  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] bg-charcoal/10 ${className}`}>
      <ProductImage
        slug={slug}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        sizes={sizes}
        large
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
      {children}
    </div>
  )
}

function SectionNote({ children, className = '' }) {
  return (
    <div
      className={`vf-glass-ticket flex items-start gap-2.5 rounded-2xl border border-charcoal/10 px-4 py-3 text-[10px] leading-relaxed text-charcoal/55 ${className}`}
    >
      <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  )
}

function GroupLabel({ children, count }) {
  return (
    <div className="mb-2 flex items-center gap-3 border-b border-charcoal/10 pb-1.5">
      <h3 className="font-mono text-[8px] uppercase tracking-[0.24em] text-charcoal/50">
        {children}
      </h3>
      <span className="h-px flex-1 bg-charcoal/10" aria-hidden="true" />
      {count != null && (
        <span className="font-mono text-[7.5px] tabular-nums text-charcoal/30">
          {String(count).padStart(2, '0')}
        </span>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Layouts                                                                    */
/* -------------------------------------------------------------------------- */

function EntradasLayout({ products, onOpen, onConfigure }) {
  return <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
}

function BowlLayout({ products, onOpen, onConfigure }) {
  return (
    <div className="space-y-5">
      <div
        data-reveal="item"
        className="vf-glass-ticket flex flex-col gap-3 rounded-2xl border border-charcoal/10 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-terracotta/10 text-terracotta">
            <Flame size={14} aria-hidden="true" />
          </span>
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
              Cinco decisiones, un bowl
            </p>
            <p className="mt-0.5 text-[10px] leading-relaxed text-charcoal/55">
              Base · 3 acompañantes · 1 salsa. Toca un bowl para armarlo.
            </p>
          </div>
        </div>
        <p className="flex items-start gap-1.5 font-mono text-[7px] uppercase leading-relaxed tracking-[0.08em] text-charcoal/40 sm:max-w-[16rem]">
          <AlertCircle size={9} className="mt-0.5 shrink-0" aria-hidden="true" />
          {PENDING_DATA.bowlExtraToppings.note}
        </p>
      </div>

      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
    </div>
  )
}

function CarnesLayout({ products, onOpen, onConfigure }) {
  const groups = groupBy(products, (product) => product.cutGroup ?? 'Cortes')
  return (
    <div className="space-y-6">
      <Reveal>
        <FeatureImage
          slug="hero-picana"
          alt="Picaña a la parrilla, corte de res de Vida & Fuego"
          className="h-[11rem] sm:h-[14rem]"
          sizes="100vw"
        >
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
            <div>
              <span className="font-mono text-[7.5px] uppercase tracking-[0.24em] text-gold/90">
                Del carbón a la mesa
              </span>
              <p className="mt-0.5 font-script text-3xl text-cream sm:text-4xl">Cortes a la parrilla</p>
            </div>
            <p className="max-w-[17rem] text-[9px] leading-relaxed text-cream/65">
              Cada corte abre su configurador para elegir hasta dos guarniciones. Confirmaremos su
              disponibilidad al recibir tu pedido.
            </p>
          </div>
        </FeatureImage>
      </Reveal>

      <div className="grid gap-x-10 gap-y-6 lg:grid-cols-2">
        {groups.map((group) => (
          <div key={group.key}>
            <GroupLabel count={group.values.length}>{group.key}</GroupLabel>
            <ul>
              {group.values.map((product) => (
                <MenuRow
                  key={product.id}
                  product={product}
                  onOpen={onOpen}
                  onConfigure={onConfigure}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SectionNote>{PENDING_DATA.cutGarnishes.note}</SectionNote>
    </div>
  )
}

function ExtrasLayout({ products, onOpen, onConfigure }) {
  return (
    <div className="space-y-4">
      <div
        data-reveal="item"
        className="vf-glass-ticket flex items-start gap-2.5 rounded-2xl border border-charcoal/10 px-4 py-3 text-[10px] leading-relaxed text-charcoal/55"
      >
        <AlertCircle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          Los extras tienen precio propio y se suman aparte. Las guarniciones incluidas se eligen
          dentro de la ficha de cada corte o plato para compartir.
        </p>
      </div>
      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
    </div>
  )
}

function BebidasLayout({ products, onOpen, onConfigure }) {
  const groups = groupBy(products, (product) => product.subgroup ?? 'Bebidas')
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.key}>
          <GroupLabel count={group.values.length}>{group.key}</GroupLabel>
          <CardGrid
            products={group.values}
            onOpen={onOpen}
            onConfigure={onConfigure}
          />
        </div>
      ))}
      <SectionNote>{PENDING_DATA.milkUpcharge.note}</SectionNote>
    </div>
  )
}

function PostresLayout({ products, onOpen, onConfigure }) {
  return <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
}

function BarLayout({ products, onOpen, onConfigure }) {
  return (
    <div className="space-y-5">
      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
      <div className="flex flex-col gap-3 border-t border-charcoal/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 font-mono text-[7.5px] uppercase tracking-[0.18em] text-charcoal/40">
          <Flame size={11} aria-hidden="true" /> Cócteles clásicos preparados al momento
        </p>
        <a
          href="#/carta/cocteles"
          className="inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-terracotta/75 transition hover:text-terracotta"
        >
          Ver cócteles de autor
          <ArrowUpRight size={11} aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}

function PriceListLayout({ products, onOpen, onConfigure, note }) {
  return (
    <div className="space-y-4">
      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
      {note && <SectionNote>{note}</SectionNote>}
    </div>
  )
}

function SangriasLayout(props) {
  return <PriceListLayout note={PENDING_DATA.sangriaPresentations.note} {...props} />
}

function VinosLayout({ products, onOpen, onConfigure }) {
  return (
    <div className="space-y-4">
      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
      <SectionNote>{PENDING_DATA.winePresentations.note}</SectionNote>
    </div>
  )
}

function CervezasLayout(props) {
  return <PriceListLayout {...props} />
}

function MicheladasLayout({ products, onOpen, onConfigure }) {
  return <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
}

function WhiskeysLayout({ products, onOpen, onConfigure }) {
  return (
    <div className="space-y-4">
      <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
      <SectionNote>{PENDING_DATA.whiskeyPresentations.note}</SectionNote>
    </div>
  )
}

function CompactoLayout({ products, onOpen, onConfigure }) {
  return <CardGrid products={products} onOpen={onOpen} onConfigure={onConfigure} />
}

const LAYOUTS = {
  entradas: EntradasLayout,
  duo: EntradasLayout,
  bowl: BowlLayout,
  compartir: EntradasLayout,
  carnes: CarnesLayout,
  extras: ExtrasLayout,
  bebidas: BebidasLayout,
  postres: PostresLayout,
  bar: BarLayout,
  autor: EntradasLayout,
  priceList: SangriasLayout,
  vinos: VinosLayout,
  cervezas: CervezasLayout,
  micheladas: MicheladasLayout,
  whiskeys: WhiskeysLayout,
  compacto: CompactoLayout,
}

export default function CategoryLayout({ category, products, onOpen, onConfigure }) {
  const Layout = LAYOUTS[category.layout] ?? EntradasLayout
  return (
    <Layout
      category={category}
      products={products}
      onOpen={onOpen}
      onConfigure={onConfigure}
    />
  )
}
