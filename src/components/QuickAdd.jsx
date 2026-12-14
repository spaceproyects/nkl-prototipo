import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { useToast } from "../context/ToastContext"
import { getAvailableStock } from "../data/inventory"
import { formatSize } from "../data/formatSize"
import PriceTag from "./PriceTag"

// Opciones (talla + color) que se pueden comprar ahora mismo, con las mismas
// reglas de stock que la página del producto.
function buyableOptions(product, items) {
  const combos = product.variants
    ? product.variants.map((v) => ({ size: v.size, color: v.color || null }))
    : product.sizes.flatMap((size) =>
        (product.colors.length ? product.colors : [null]).map((color) => ({ size, color }))
      )
  const seen = new Set()
  return combos.filter(({ size, color }) => {
    const key = `${size}|${color}`
    if (seen.has(key)) return false
    seen.add(key)
    return getAvailableStock(product, items, null, size, color) > 0
  })
}

function CartPlusIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.4 11.2a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.7-1.3L21 8H6.2" />
      <path d="M13.5 6.5v-5M11 4h5" />
    </svg>
  )
}

// Botón "Agregar" debajo de cada producto: compra sin entrar al detalle.
//  - Una sola opción disponible -> se agrega al instante.
//  - Varias tallas/colores -> se abre una ventana grande para elegir.
function QuickAdd({ product }) {
  const { items, addItem } = useCart()
  const { showToast } = useToast()
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState(null)
  const dialogRef = useRef(null)
  const options = buyableOptions(product, items)
  const isFragrance = product.subcategory === "Lociones"
  const showColor = new Set(options.map((o) => o.color)).size > 1

  // La ventana usa <dialog> del navegador: bloquea el fondo, mantiene el
  // foco adentro y se cierra con Escape (accesible por teclado).
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && dialog && !dialog.open) dialog.showModal()
  }, [open])

  if (options.length === 0) return null

  const close = () => {
    if (dialogRef.current?.open) dialogRef.current.close()
    setOpen(false)
    setChoice(null)
  }

  const add = ({ size, color }) => {
    addItem(product.id, size, color, 1)
    showToast(`${product.name} agregado al carrito`)
    close()
  }

  const sizeLabel = (size) => (isFragrance ? size : `Talla ${formatSize(size)}`)
  const sameChoice = (o) => choice && choice.size === o.size && choice.color === o.color

  return (
    <>
      <button
        type="button"
        onClick={() => (options.length === 1 ? add(options[0]) : setOpen(true))}
        aria-label={options.length === 1
          ? `Agregar ${product.name} al carrito`
          : `Agregar ${product.name} al carrito: elegir ${isFragrance ? "presentación" : "talla"}`}
        aria-haspopup={options.length > 1 ? "dialog" : undefined}
        className="mx-1 mt-3 mb-1 flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-3 text-sm font-bold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white active:scale-[0.98] sm:text-base"
      >
        <CartPlusIcon />
        Agregar
      </button>

      {open && createPortal(
        <dialog
          ref={dialogRef}
          aria-labelledby={`quick-add-${product.id}`}
          onClose={close}
          onClick={(e) => { if (e.target === e.currentTarget) close() }}
          className="quick-add-dialog m-auto max-h-[calc(100dvh-1.5rem)] w-[min(32rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border-2 border-amber-400 bg-neutral-950 p-0 text-neutral-100 shadow-2xl"
        >
          <div className="p-5 sm:p-7">
            <div className="flex gap-4">
              <img
                src={product.image}
                alt=""
                className="h-28 w-24 shrink-0 rounded-xl object-cover sm:h-36 sm:w-28"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{product.subcategory}</p>
                <h2 id={`quick-add-${product.id}`} className="mt-1 font-display text-2xl uppercase leading-tight text-white sm:text-3xl">
                  {product.name}
                </h2>
                <div className="mt-2">
                  <PriceTag product={product} />
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Cerrar"
                className="-mt-2 -mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-3xl leading-none text-neutral-300 hover:bg-neutral-800 hover:text-white"
              >
                ×
              </button>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-3 font-display text-xl uppercase tracking-wide text-white">
                Elige {isFragrance ? "presentación" : "talla"}
                <span className="ml-2 font-sans text-sm normal-case tracking-normal text-neutral-400">
                  ({options.length} disponibles)
                </span>
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {options.map((o) => {
                  const active = sameChoice(o)
                  return (
                    <button
                      key={`${o.size}|${o.color}`}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setChoice(o)}
                      className={`flex min-h-16 flex-col items-center justify-center rounded-2xl border-2 px-3 py-2 text-center transition-colors ${
                        active
                          ? "border-amber-400 bg-amber-400 text-neutral-950"
                          : "border-neutral-600 text-white hover:border-amber-400"
                      }`}
                    >
                      <span className="text-lg font-bold leading-tight">{sizeLabel(o.size)}</span>
                      {showColor && o.color && (
                        <span className={`mt-0.5 text-sm leading-tight ${active ? "text-neutral-800" : "text-neutral-300"}`}>
                          {o.color}
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <button
              type="button"
              disabled={!choice}
              onClick={() => add(choice)}
              className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-amber-400 text-base font-bold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-amber-400"
            >
              <CartPlusIcon />
              {choice ? "Agregar al carrito" : `Selecciona una ${isFragrance ? "presentación" : "talla"}`}
            </button>
            <Link
              to={`/producto/${product.id}`}
              onClick={close}
              className="mt-4 block text-center text-sm text-neutral-300 underline underline-offset-4 hover:text-amber-400"
            >
              Ver todos los detalles del producto
            </Link>
          </div>
        </dialog>,
        document.body
      )}
    </>
  )
}

export default QuickAdd
