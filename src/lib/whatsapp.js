import { SITE } from '../data/site.js'
import { formatTotal } from './catalog.js'
import { FULFILLMENT } from './order.js'

export const WHATSAPP_NUMBER = SITE.whatsapp

/**
 * Compact, readable WhatsApp order summary. WhatsApp renders *bold* and
 * _italic_, so the message stays detailed without becoming a wall of text
 * separated by empty lines.
 */
export function buildOrderMessage({
  lines,
  subtotal,
  customer,
  fulfillment = FULFILLMENT.pickup,
  deliveryFee = 0,
  total,
}) {
  const isDelivery = fulfillment === FULFILLMENT.delivery
  const orderTotal = total ?? Number(subtotal) + Number(deliveryFee)

  const itemBlocks = lines.map((line) => {
    const rows = [
      `• ${line.qty} × ${line.product.name} — ${formatTotal(line.unitPrice)} c/u`,
    ]

    for (const detail of line.summary ?? []) {
      rows.push(`   ↳ ${detail}`)
    }

    if (line.pendingPrice) {
      rows.push('   ↳ Precio por confirmar')
    }

    rows.push(`   ↳ Subtotal: ${formatTotal(line.lineTotal)}`)
    return rows.join('\n')
  })

  const intro = isDelivery
    ? '¡Hola, Vida & Fuego! 🔥\nQuiero hacer este pedido con *delivery*.'
    : '¡Hola, Vida & Fuego! 🔥\nQuiero hacer este pedido para *retiro en el restaurante*.'

  const blocks = [
    intro,
    `*Cliente:* ${customer.name?.trim() ?? ''}\n*Contacto:* ${customer.phone?.trim() ?? ''}`,
  ]

  if (isDelivery) {
    blocks.push(`*Dirección:* ${customer.address?.trim() || 'Por confirmar'}`)
  }

  blocks.push(`*Pedido*\n${itemBlocks.join('\n\n')}`)

  const totals = [`*Subtotal:* ${formatTotal(subtotal)}`]
  if (isDelivery) {
    totals.push(`*Delivery:* +${formatTotal(deliveryFee)}`)
  }
  totals.push(`*Total:* ${formatTotal(orderTotal)}`)
  blocks.push(totals.join('\n'))

  blocks.push(
    `*Observaciones:* ${customer.notes?.trim() || 'Sin observaciones.'}`,
    '_Precios con IVA. No incluye 10% de servicio._\n¡Gracias!',
  )

  return blocks.join('\n\n')
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function isPhoneValid(phone) {
  const digits = phone.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15
}
