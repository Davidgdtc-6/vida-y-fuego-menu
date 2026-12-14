import { roundMoney } from './catalog.js'

/** Costo base de delivery indicado por el restaurante. */
export const DELIVERY_FEE = 1.5

export const FULFILLMENT = {
  pickup: 'pickup',
  delivery: 'delivery',
}

export function getOrderTotals(subtotal, fulfillment = FULFILLMENT.pickup) {
  const deliveryFee = fulfillment === FULFILLMENT.delivery ? DELIVERY_FEE : 0
  return {
    deliveryFee,
    total: roundMoney(Number(subtotal) + deliveryFee),
  }
}
