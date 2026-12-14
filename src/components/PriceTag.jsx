import { isOnSale } from "../data/promotions"
import { formatCOP } from "../data/formatPrice"


// Precio grande y fácil de ver. Si hay descuento muestra el precio anterior
// tachado y cuánto se ahorra. size: "card" (catálogo) o "detail" (producto).
function PriceTag({ product, size = "card", quantity = 1 }) {
  const sale = isOnSale(product)
  const price = product.price * quantity
  const before = (product.compareAtPrice ?? 0) * quantity

  const big = size === "detail"
    ? "text-4xl sm:text-5xl"
    : "text-xl sm:text-2xl"

  return (
    <div className="flex flex-col gap-0.5">
      <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className={`${big} font-extrabold leading-none tracking-tight tabular-nums ${sale ? "text-rose-400" : "text-amber-400"}`}>
          <span className="sr-only">{sale ? "Precio con descuento: " : "Precio: "}</span>
          {formatCOP(price)}
        </span>
        {sale && (
          <s className={`${size === "detail" ? "text-xl" : "text-sm sm:text-base"} font-medium tabular-nums text-neutral-400`}>
            <span className="sr-only">Antes: </span>
            {formatCOP(before)}
          </s>
        )}
      </p>
      {sale && (
        <p className={`${size === "detail" ? "mt-2 text-base" : "text-xs sm:text-sm"} font-semibold text-emerald-400`}>
          Ahorras {formatCOP(before - price)}
          {size === "detail" && ` (${product.discountPercent} %)`}
        </p>
      )}
    </div>
  )
}

export default PriceTag
