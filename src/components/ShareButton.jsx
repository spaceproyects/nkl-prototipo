import { useToast } from "../context/ToastContext"

// Botón para compartir el enlace de un producto.
// En el celular abre el menú de compartir del teléfono (WhatsApp, Instagram,
// mensajes…). En el computador copia el enlace para pegarlo donde se quiera.
function ShareButton({ product, className = "" }) {
  const { showToast } = useToast()

  const share = async () => {
    const url = `${window.location.origin}/producto/${product.id}`
    const text = `Mira ${product.name} en NKL`

    if (navigator.share) {
      try {
        await navigator.share({ title: `${product.name} · NKL`, text, url })
        return
      } catch (error) {
        // La persona cerró el menú de compartir: no hay que hacer nada más.
        if (error?.name === "AbortError") return
      }
    }

    try {
      await navigator.clipboard.writeText(url)
      showToast("Enlace copiado. Pégalo donde quieras compartirlo.")
    } catch {
      // Sin permiso para copiar: se muestra el enlace para copiarlo a mano.
      window.prompt("Copia este enlace para compartir el producto:", url)
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      aria-label={`Compartir ${product.name}`}
      title="Compartir"
      className={`flex items-center justify-center rounded-full bg-neutral-950/70 text-white transition-colors hover:bg-neutral-950 hover:text-amber-400 ${className}`}
    >
      <svg width="50%" height="50%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
      </svg>
    </button>
  )
}

export default ShareButton
