import { forwardRef } from 'react'

const VARIANTS = {
  primary: {
    base: 'border border-terracotta bg-terracotta text-cream',
    wash: 'bg-ivory',
    label: 'group-hover:text-terracotta',
  },
  dark: {
    base: 'border border-charcoal bg-charcoal text-cream',
    wash: 'bg-gold',
    label: 'group-hover:text-charcoal',
  },
  cream: {
    base: 'border border-ivory bg-ivory text-terracotta',
    wash: 'bg-terracotta',
    label: 'group-hover:text-ivory',
  },
  outline: {
    base: 'border border-charcoal/25 bg-transparent text-charcoal',
    wash: 'bg-terracotta',
    label: 'group-hover:text-cream',
  },
  outlineLight: {
    base: 'border border-cream/30 bg-transparent text-cream',
    wash: 'bg-cream',
    label: 'group-hover:text-charcoal',
  },
  gold: {
    base: 'border border-gold bg-gold text-charcoal',
    wash: 'bg-ivory',
    label: 'group-hover:text-terracotta',
  },
  ghost: {
    base: 'border border-transparent bg-transparent text-current',
    wash: 'bg-current/10',
    label: '',
  },
}

const SIZES = {
  sm: 'h-9 px-4 text-[9px] tracking-[0.22em]',
  md: 'h-11 px-6 text-[10px] tracking-[0.22em]',
  lg: 'h-14 px-8 text-[11px] tracking-[0.24em]',
}

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    href,
    type = 'button',
    disabled = false,
    ...rest
  },
  ref,
) {
  const style = VARIANTS[variant] ?? VARIANTS.primary
  const classes = `group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-sans font-semibold uppercase transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold active:scale-[0.99] disabled:pointer-events-none disabled:opacity-40 ${style.base} ${SIZES[size] ?? SIZES.md} ${className}`

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[102%] transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:translate-y-0 ${style.wash}`}
      />
      <span
        className={`relative z-10 flex items-center justify-center gap-2.5 transition-colors duration-300 ${style.label}`}
      >
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button ref={ref} type={type} disabled={disabled} className={classes} {...rest}>
      {content}
    </button>
  )
})

export default Button
