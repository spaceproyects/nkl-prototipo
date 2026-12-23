import { useState } from "react"
import { Link } from "react-router-dom"

const STORAGE_KEY = "nkl-cookie-consent"

function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    try {
      return !localStorage.getItem(STORAGE_KEY)
    } catch {
      return true
    }
  })

  const respond = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, date: new Date().toISOString() }))
    } catch {
      // Si el navegador bloquea el almacenamiento local, igual cerramos el
      // aviso; simplemente volverá a aparecer en la próxima visita.
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div id="aviso-cookies" className="fixed inset-x-0 bottom-0 z-[90] border-t border-neutral-800 bg-neutral-950/97 px-4 pt-4 pb-[calc(4.25rem+var(--letrero,0px)+env(safe-area-inset-bottom))] backdrop-blur sm:px-8 sm:pb-[calc(1rem+var(--letrero,0px))]">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-neutral-200">
          Usamos únicamente almacenamiento necesario para que tu carrito de
          compras funcione. No usamos cookies de publicidad ni de análisis.{" "}
          <Link to="/politica-de-cookies" className="text-amber-400 underline">
            Ver política de cookies
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => respond("necessary-only")}
            className="rounded-full border border-neutral-600 px-5 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieConsent