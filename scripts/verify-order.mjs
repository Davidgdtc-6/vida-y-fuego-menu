import assert from 'node:assert/strict'
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  isPhoneValid,
  WHATSAPP_NUMBER,
} from '../src/lib/whatsapp.js'
import { DELIVERY_FEE, getOrderTotals } from '../src/lib/order.js'

const lines = [
  {
    qty: 2,
    product: { name: 'Churros (unidad)' },
    unitPrice: 1,
    lineTotal: 2,
    summary: ['Elige tu relleno: Nutella'],
    pendingPrice: false,
  },
]

const pickup = getOrderTotals(2, 'pickup')
assert.equal(DELIVERY_FEE, 1.5)
assert.deepEqual(pickup, { deliveryFee: 0, total: 2 })

const pickupMessage = buildOrderMessage({
  lines,
  subtotal: 2,
  customer: {
    name: 'David QA',
    phone: '0991234567',
    notes: 'Prueba de checkout',
  },
  fulfillment: 'pickup',
  deliveryFee: pickup.deliveryFee,
  total: pickup.total,
})

assert.equal(WHATSAPP_NUMBER, '593985108719')
assert.match(pickupMessage, /Quiero hacer este pedido para \*retiro en el restaurante\*/)
assert.match(pickupMessage, /2 × Churros \(unidad\) — \$1\.00 c\/u/)
assert.match(pickupMessage, /↳ Elige tu relleno: Nutella/)
assert.match(pickupMessage, /\*Subtotal:\* \$2\.00/)
assert.match(pickupMessage, /\*Total:\* \$2\.00/)
assert.match(pickupMessage, /David QA/)
assert.match(pickupMessage, /0991234567/)
assert.match(pickupMessage, /Prueba de checkout/)
assert.doesNotMatch(pickupMessage, /HORA DESEADA DE RETIRO/)
assert.doesNotMatch(pickupMessage, /DIRECCIÓN/)
assert.doesNotMatch(pickupMessage, /\*Delivery:\*/)
assert.match(pickupMessage, /Precios con IVA/)

const delivery = getOrderTotals(2, 'delivery')
assert.deepEqual(delivery, { deliveryFee: 1.5, total: 3.5 })

const deliveryMessage = buildOrderMessage({
  lines,
  subtotal: 2,
  customer: {
    name: 'David QA',
    phone: '0991234567',
    address: 'Av. Siempre Viva 123, Quito',
    notes: 'Entregar en portería',
  },
  fulfillment: 'delivery',
  deliveryFee: delivery.deliveryFee,
  total: delivery.total,
})

assert.match(deliveryMessage, /pedido con \*delivery\*/)
assert.match(deliveryMessage, /\*Dirección:\* Av\. Siempre Viva 123, Quito/)
assert.match(deliveryMessage, /\*Delivery:\* \+\$1\.50/)
assert.match(deliveryMessage, /\*Total:\* \$3\.50/)
assert.doesNotMatch(deliveryMessage, /HORA DESEADA DE RETIRO/)

const url = buildWhatsAppUrl(pickupMessage)
assert.ok(url.startsWith('https://wa.me/593985108719?text='))
assert.equal(decodeURIComponent(url.split('?text=')[1]), pickupMessage)

assert.equal(isPhoneValid('0991234567'), true)
assert.equal(isPhoneValid('09 9123 4567'), true)
assert.equal(isPhoneValid('123'), false)
assert.equal(isPhoneValid(''), false)

console.log('Order message and WhatsApp link verified, including delivery totals.')
