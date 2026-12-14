export const SITE = {
  name: 'Vida & Fuego',
  nameUpper: 'VIDA & FUEGO',
  tagline: 'Un lugar para encender el alma',
  phoneDisplay: '098 510 8719',
  whatsapp: '593985108719',
  instagram: '@VIDAYFUEGO_RESTOBAR',
  instagramSecondary: '@VIDAACAI_BAR',
  instagramUrl: 'https://instagram.com/VIDAYFUEGO_RESTOBAR',
  instagramSecondaryUrl: 'https://instagram.com/VIDAACAI_BAR',
  priceNotice: 'Todos nuestros precios incluyen IVA. No incluyen 10% de servicio.',
  claim: 'El fuego reúne. El sabor permanece.',
}

export const NAV_LINKS = [
  { id: 'menu', label: 'La carta', href: '#/carta' },
]

/* Enlaces secundarios que viven en el pie de página. */
export const FOOTER_LINKS = [
  { id: 'menu', label: 'La carta', href: '#/carta' },
  { id: 'nosotros', label: 'Nosotros', href: '#/nosotros' },
  { id: 'como-pedir', label: 'Cómo pedir', href: '#/como-pedir' },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Descubre',
    text: 'Explora nuestras categorías y encuentra tus platos favoritos',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Personaliza',
    text: 'Selecciona tus opciones, cantidades y acompañamientos disponibles',
    icon: 'sliders',
  },
  {
    number: '03',
    title: 'Confirma',
    text: 'Revisa tu pedido y envíalo directamente por WhatsApp',
    icon: 'message',
  },
]

export const PENDING_DATA = {
  milkUpcharge: {
    value: null,
    note: 'El menú no especifica el recargo de las leches de almendras y coco. Se muestran sin recargo hasta confirmación del restaurante.',
  },
  bowlExtraToppings: {
    value: null,
    note: 'El menú no asigna precios a ingredientes adicionales del bowl. El configurador no calcula recargos.',
  },
  sangriaPresentations: {
    value: null,
    note: 'El menú no especifica qué presentación corresponde a cada importe.',
  },
  winePresentations: {
    value: null,
    note: 'El menú no especifica qué presentación corresponde a cada importe.',
  },
  whiskeyPresentations: {
    value: null,
    note: 'El menú no especifica qué presentación corresponde a cada importe.',
  },
  arrozMenestraDescription: {
    value: null,
    complete: false,
    note: 'La descripción original del menú está incompleta. No se ha completado.',
  },
  cutGarnishes: {
    confirmed: false,
    note: 'Las guarniciones se eligen sin restricciones inventadas. El restaurante confirmará su disponibilidad al recibir el pedido.',
  },
}
