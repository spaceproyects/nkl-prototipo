import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import { formatCOP } from "../data/formatPrice"
import { formatSize } from "../data/formatSize"

// Ventana que aparece al agregar un producto: deja elegir entre ir al
// carrito o seguir comprando. En el celular sale desde abajo; en el
// computador, en el centro.
function AddedToCartDialog({ open, onClose, product, image, size, color, quantity }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  const details = [size && formatSize(size), color, quantity > 1 && `${quantity} unidades`]
    .filter(Boolean)
    .join(" · ")

  return (
    <dialog
      ref={ref}
      aria-labelledby="agregado-titulo"
      onClose={onClose}
      onClick={(event) => {
        // Tocar fuera de la ventana la cierra.
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-0 mt-auto w-full max-w-none rounded-t-3xl border-t border-neutral-700 bg-neutral-950 p-0 text-white backdrop:bg-black/70 sm:m-auto sm:max-w-md sm:rounded-3xl sm:border"
    >
      {open && (
        <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
          <p id="agregado-titulo" className="flex items-center gap-2 font-display text-2xl uppercase text-white">
            <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-base text-neutral-950">✓</span>
            Agregado al carrito
          </p>

          <div className="mt-4 flex items-center gap-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-3">
            {image && (
              <img src={image} alt="" className="h-20 w-16 shrink-0 rounded-lg object-cover" />
            )}
            <div className="min-w-0">
              <p className="truncate font-semibold text-white">{product.name}</p>
              {details && <p className="mt-0.5 text-sm text-neutral-300">{details}</p>}
              <p className="mt-1 font-bold text-amber-400">{formatCOP(product.price * quantity)}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              to="/carrito"
              autoFocus
              className="flex min-h-13 items-center justify-center rounded-full bg-amber-400 px-6 py-3.5 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
            >
              Ir al carrito
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="flex min-h-13 items-center justify-center rounded-full border border-neutral-600 px-6 py-3.5 text-base font-semibold uppercase tracking-wide text-white transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              Seguir comprando
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default AddedToCartDialog
