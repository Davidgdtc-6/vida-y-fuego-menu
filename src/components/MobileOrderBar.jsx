import { ChevronRight, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatTotal } from '../lib/catalog'

export default function MobileOrderBar() {
  const cart = useCart()

  if (cart.isOpen || cart.count === 0) return null

  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[80] lg:hidden">
      <button
        type="button"
        onClick={() => cart.openCart('cart')}
        className="vf-glass-toast fade-in flex w-full items-center gap-3 rounded-full border px-3.5 py-2.5 text-cream transition active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        aria-label={`Ver pedido: ${cart.count} ${cart.count === 1 ? 'producto' : 'productos'}, subtotal ${formatTotal(cart.subtotal)}`}
        aria-haspopup="dialog"
      >
        <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-terracotta">
          <ShoppingBag size={16} strokeWidth={1.8} aria-hidden="true" />
          <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 font-mono text-[7px] font-semibold text-charcoal">
            {cart.count}
          </span>
        </span>
        <span className="min-w-0 flex-1 text-left">
          <span className="block font-mono text-[7px] uppercase tracking-[0.18em] text-cream/45">
            Tu pedido
          </span>
          <span className="mt-0.5 block font-mono text-[15px] leading-none text-cream">
            {formatTotal(cart.subtotal)}
          </span>
        </span>
        <span className="vf-glass-tint inline-flex h-9 items-center gap-1 rounded-full bg-cream px-4 font-sans text-[8px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          Ver pedido
          <ChevronRight size={11} aria-hidden="true" />
        </span>
      </button>
    </div>
  )
}
