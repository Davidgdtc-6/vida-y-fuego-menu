import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { Check, Flame, Info, Trash2, X } from 'lucide-react'

const ToastContext = createContext(null)

const ICONS = {
  success: Check,
  info: Info,
  flame: Flame,
  remove: Trash2,
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    const timer = timers.current.get(id)
    if (timer) window.clearTimeout(timer)
    timers.current.delete(id)
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const pushToast = useCallback(
    (message, { tone = 'success', duration = 3200 } = {}) => {
      if (!message) return
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
      setToasts((current) => [...current.slice(-2), { id, message, tone }])
      const timer = window.setTimeout(() => dismiss(id), duration)
      timers.current.set(id, timer)
    },
    [dismiss],
  )

  useEffect(
    () => () => {
      for (const timer of timers.current.values()) window.clearTimeout(timer)
      timers.current.clear()
    },
    [],
  )

  return (
    <ToastContext.Provider value={{ pushToast, dismiss }}>
      {children}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-[120] flex flex-col items-center gap-2 px-4 lg:bottom-6 lg:items-end lg:px-6"
        aria-live="polite"
        aria-atomic="false"
      >
        {toasts.map((toast) => {
          const Icon = ICONS[toast.tone] ?? ICONS.success
          return (
            <div
              key={toast.id}
              className="vf-glass-toast toast-in pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-full border px-4 py-3 text-cream"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <p className="flex-1 text-[12px] font-medium leading-snug tracking-wide">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="grid h-6 w-6 place-items-center rounded-full text-cream/50 transition hover:bg-cream/10 hover:text-cream"
                aria-label="Cerrar notificación"
              >
                <X size={13} aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used inside ToastProvider')
  return context
}
