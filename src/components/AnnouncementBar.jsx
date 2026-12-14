import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { useProducts } from "../context/ProductsContext"
import { isOnSale } from "../data/promotions"

// Franja delgada encima del menú con los beneficios de la tienda. Rota
// cada 4 segundos (se detiene con "reducir movimiento" o al pasar el mouse).
function AnnouncementBar() {
  const { products } = useProducts()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const messages = useMemo(() => {
    const maxDiscount = Math.max(0, ...products.filter(isOnSale).map((p) => p.discountPercent))
    return [
      maxDiscount > 0 && { text: `🔥 Ofertas hasta -${maxDiscount}% en productos seleccionados`, to: "/?oferta=1#catalogo" },
      { text: "🚚 Envíos a toda Colombia por Coordinadora o Servientrega" },
      { text: "💳 Paga con Nequi, Bre-B o Davivienda" },
      { text: "💬 ¿Dudas con tu talla? Escríbenos por WhatsApp" },
    ].filter(Boolean)
  }, [products])

  useEffect(() => {
    if (paused || messages.length < 2) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => {
      if (!document.documentElement.classList.contains("a11y-no-motion")) {
        setIndex((i) => (i + 1) % messages.length)
      }
    }, 4000)
    return () => clearInterval(id)
  }, [paused, messages.length])

  const current = messages[index % messages.length]

  return (
    <div
      className="bg-amber-400 text-neutral-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex min-h-9 max-w-6xl items-center justify-center px-4 py-1.5 text-center text-xs font-semibold sm:text-sm">
        {/* Lectores de pantalla: todos los mensajes juntos, sin rotar */}
        <p className="sr-only">{messages.map((m) => m.text).join(". ")}</p>
        <p key={index} aria-hidden="true" className="announcement-in">
          {current.to ? (
            <Link to={current.to} tabIndex={-1} className="underline-offset-2 hover:underline">
              {current.text} →
            </Link>
          ) : current.text}
        </p>
      </div>
    </div>
  )
}

export default AnnouncementBar
