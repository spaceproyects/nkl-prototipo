import PriceTag from "../components/PriceTag"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useProducts } from "../context/ProductsContext"
import { useCart } from "../context/CartContext"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { getAvailableStock } from "../data/inventory"
import { formatSize } from "../data/formatSize"

const formatPrice = (n) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(n)

function Cart() {
  const { items, updateQuantity, removeItem, lastViewedProductPath } = useCart()
  const { products } = useProducts()
  const navigate = useNavigate()
  const { state } = useLocation()
  useDocumentTitle("Carrito")

  const continueShopping = () => {
    if (state?.returnTo) {
      navigate(state.returnTo, {
        state: { restoreScrollY: state.returnScrollY },
      })
      return
    }
    if (window.history.state?.idx > 0) {
      navigate(-1)
      return
    }
    navigate(lastViewedProductPath ?? "/#catalogo")
  }

  const detailed = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId)
      return product ? { ...item, product } : null
    })
    .filter(Boolean)

  const total = detailed.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  )

  // Lo que se ahorra el cliente con los descuentos activos.
  const savings = detailed.reduce(
    (sum, i) => sum + Math.max(0, (i.product.compareAtPrice ?? i.product.price) - i.product.price) * i.quantity,
    0
  )

  if (detailed.length === 0) {
    return (
      <div className="p-8 text-center sm:p-16">
        <h1 className="font-display text-4xl uppercase text-white">
          Tu carrito está vacío
        </h1>
        <Link
          to="/#catalogo"
          className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
        >
          Ver catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl p-3 sm:p-8">
      <h1 className="mb-6 font-display text-3xl uppercase text-white sm:mb-8 sm:text-5xl">
        Tu carrito
      </h1>

      <div className="flex flex-col gap-3 sm:divide-y sm:divide-neutral-800">
        {detailed.map(({ key, product, size, color, quantity }) => {
          const maxQuantity = getAvailableStock(product, detailed, key, size, color)
          const itemImage = product.variants?.find(
            (variant) => variant.size === size && variant.color === (color ?? "")
          )?.image ?? product.image
          return (
            <div key={key} className="flex gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-5 sm:gap-4">
            <img
              src={itemImage}
              alt={`${product.name}${color ? `, ${color}` : ""}`}
              loading="lazy"
              className="h-24 w-20 shrink-0 rounded-xl object-cover sm:h-28 sm:w-24"
            />

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
              <div>
                <p className="text-base font-semibold text-white">{product.name}</p>
                <p className="mt-1 text-sm text-neutral-300">
                  {product.subcategory === "Lociones" ? `Presentación ${size}` : `Talla ${formatSize(size)} · ${color}`}
                </p>
                {product.description && <p className="mt-1 text-sm text-neutral-400">{product.description}</p>}
                <div className="mt-2 sm:hidden">
                  <PriceTag product={product} quantity={quantity} />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-white">
                <button
                  onClick={() => updateQuantity(key, quantity - 1)}
                  className="h-9 w-9 rounded-full border border-neutral-600 hover:border-amber-400 hover:text-amber-400"
                  aria-label="Quitar uno"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{quantity}</span>
                <button
                  onClick={() => updateQuantity(key, quantity + 1)}
                  disabled={quantity >= maxQuantity}
                  className="h-9 w-9 rounded-full border border-neutral-600 hover:border-amber-400 hover:text-amber-400 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Agregar uno"
                  aria-describedby={Number.isFinite(maxQuantity) && quantity >= maxQuantity ? `limite-${key.replace(/[^a-zA-Z0-9-]/g, "_")}` : undefined}
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(key)}
                  className="ml-1 text-sm text-neutral-300 underline hover:text-amber-400"
                >
                  Quitar
                </button>
              </div>
              {Number.isFinite(maxQuantity) && quantity >= maxQuantity && (
                // Explica por qué el «+» está apagado.
                <p id={`limite-${key.replace(/[^a-zA-Z0-9-]/g, "_")}`} className="text-xs text-neutral-300">
                  {maxQuantity === 1
                    ? "Solo queda 1 unidad en esta talla."
                    : `Solo quedan ${maxQuantity} unidades en esta talla.`}
                </p>
              )}
            </div>

            <div className="hidden text-right sm:block">
              <PriceTag product={product} quantity={quantity} />
            </div>
            </div>
          )
        })}
      </div>

      {savings > 0 && (
        <p className="mt-8 flex items-center justify-between rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-300">
          <span>Ahorro con descuentos</span>
          <span className="text-base">−{formatPrice(savings)}</span>
        </p>
      )}
      <div className="mt-6 flex items-center justify-between border-t border-neutral-800 pt-6">
        <p className="font-display text-2xl uppercase text-white">Total</p>
        <p className="text-3xl font-extrabold text-amber-400 sm:text-4xl">{formatPrice(total)}</p>
      </div>
      <p className="mt-3 text-sm text-neutral-300">
        El subtotal no incluye envío. Te confirmaremos el costo y el total por WhatsApp antes del pago.
      </p>

      <Link
        to="/checkout"
        className="mt-6 block w-full rounded-full bg-amber-400 py-4 text-center text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
      >
        Continuar con el pedido
      </Link>
      <button
        type="button"
        onClick={continueShopping}
        className="mt-4 block w-full rounded-full border border-neutral-600 py-4 text-center text-base font-semibold uppercase tracking-wide text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400"
      >
        Seguir comprando
      </button>
    </div>
  )
}

export default Cart