import { useState, useCallback, useRef } from "react"
import { ToastContext } from "./ToastContext"

function ToastProvider({ children }) {
  const [message, setMessage] = useState(null)
  const [flash, setFlash] = useState(0)
  const timeoutRef = useRef(null)

  const showToast = useCallback((text, duration = 2200) => {
    // "Avisos visuales" (panel de accesibilidad): para personas sordas o con
    // baja audición la confirmación se ve en toda la pantalla (destello del
    // borde), vibra el celular y el mensaje dura más tiempo.
    const visualAlerts = document.documentElement.classList.contains("a11y-visual-alerts")
    if (visualAlerts) {
      setFlash((n) => n + 1)
      navigator.vibrate?.([150, 80, 150])
    }
    setMessage(text)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => setMessage(null), visualAlerts ? duration * 2.5 : duration)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {flash > 0 && <div key={flash} aria-hidden="true" className="a11y-flash" />}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-0 bottom-[calc(4.5rem+var(--buybar,0px)+env(safe-area-inset-bottom))] z-[100] sm:bottom-6 flex justify-center px-4 transition-all duration-300 ${
          message ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {message && (
          <div className="toast-message flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-lg">
            <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-neutral-950 text-xs text-amber-400">✓</span>
            {message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  )
}

export default ToastProvider
