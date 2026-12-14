export function roundMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100
}

export function formatPrice(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '—'
  const number = Number(value)
  const fixed = number.toFixed(2)
  return `$${fixed.endsWith('.00') ? fixed.slice(0, -3) : fixed}`
}

export function formatTotal(value) {
  return `$${roundMoney(value).toFixed(2)}`
}

export function normalizeText(value = '') {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function getPriceOptions(product) {
  if (product.priceOptions?.length) return product.priceOptions
  if (product.variants?.length) {
    return product.variants.map((variant) => ({
      id: variant.id,
      label: variant.label,
      price: variant.price,
    }))
  }
  return []
}

export function getProductBasePrice(product, config = {}) {
  if (product.variants?.length) {
    const variant = product.variants.find((item) => item.id === config.variantId) ?? product.variants[0]
    return variant?.price ?? product.price
  }
  if (product.priceOptions?.length) {
    const option =
      product.priceOptions.find((item) => item.id === config.priceOptionId) ??
      product.priceOptions[0]
    return option?.price ?? product.price
  }
  return product.price ?? 0
}

export function getSelectedChoices(product, config = {}) {
  const selections = config.selections ?? {}
  const selected = []
  for (const group of product.options ?? []) {
    const ids = selections[group.id] ?? []
    for (const id of ids) {
      const choice = group.choices.find((item) => item.id === id)
      if (choice) selected.push({ group, choice })
    }
  }
  return selected
}

export function getProductUnitPrice(product, config = {}) {
  const base = getProductBasePrice(product, config)
  const optionsTotal = getSelectedChoices(product, config).reduce(
    (total, { choice }) => total + (Number(choice.price) || 0),
    0,
  )
  return roundMoney(base + optionsTotal)
}

export function getSelectionSummary(product, config = {}) {
  const selections = config.selections ?? {}
  const parts = []
  if (config.variantId && product.variants?.length) {
    const variant = product.variants.find((item) => item.id === config.variantId)
    if (variant) parts.push(`Presentación: ${variant.label}`)
  }
  if (config.priceOptionId && product.priceOptions?.length) {
    const option = product.priceOptions.find((item) => item.id === config.priceOptionId)
    if (option) {
      parts.push(
        product.pendingPresentation
          ? `Importe seleccionado: ${option.label} (presentación por confirmar)`
          : `Opción: ${option.label}`,
      )
    }
  }
  for (const group of product.options ?? []) {
    const ids = selections[group.id] ?? []
    if (!ids.length) continue
    const names = ids
      .map((id) => group.choices.find((choice) => choice.id === id))
      .filter(Boolean)
      .map((choice) =>
        choice.pendingPrice ? `${choice.name} (recargo por confirmar)` : choice.name,
      )
    if (names.length) parts.push(`${group.label}: ${names.join(', ')}`)
  }
  return parts
}

export function getMissingRequirements(product, config = {}) {
  const selections = config.selections ?? {}
  const missing = []
  for (const group of product.options ?? []) {
    const count = (selections[group.id] ?? []).length
    if (group.required && count < (group.min ?? 1)) {
      missing.push(group.label)
    }
  }
  if (product.variants?.length > 1 && !config.variantId) {
    missing.push('Presentación')
  }
  if (product.priceOptions?.length > 1 && !config.priceOptionId) {
    missing.push('Importe')
  }
  return missing
}

export function isConfigComplete(product, config = {}) {
  return getMissingRequirements(product, config).length === 0
}

export function hasPendingPrice(product, config = {}) {
  if (product.pendingPresentation) return true
  return getSelectedChoices(product, config).some(({ choice }) => choice.pendingPrice)
}

export function makeLineKey(productId, config = {}) {
  const selections = config.selections ?? {}
  const normalized = Object.keys(selections)
    .sort()
    .map((groupId) => `${groupId}:${[...(selections[groupId] ?? [])].sort().join(',')}`)
    .join('|')
  return [productId, config.variantId ?? '', config.priceOptionId ?? '', normalized].join('::')
}

export function describeCardPrice(product) {
  if (product.priceOptions?.length > 1) {
    return `${product.priceOptions[0].label} / ${product.priceOptions[product.priceOptions.length - 1].label}`
  }
  if (product.variants?.length > 1) {
    return `${formatPrice(product.variants[0].price)} / ${formatPrice(
      product.variants[product.variants.length - 1].price,
    )}`
  }
  if (product.infoOnly) return 'Sin precio individual'
  return formatPrice(product.price)
}

export function groupBy(items, getKey) {
  const map = new Map()
  for (const item of items) {
    const key = getKey(item)
    if (!map.has(key)) map.set(key, [])
    map.get(key).push(item)
  }
  return [...map.entries()].map(([key, values]) => ({ key, values }))
}
