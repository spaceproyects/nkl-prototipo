import { useRef } from "react"
import { Link } from "react-router-dom"
import ProductCard from "./ProductCard"

// Fila horizontal de productos (estilo "Ofertas de la semana"): se desliza
// con el dedo en celular y con flechas en computador.
function ProductRail({ id, eyebrow, title, products, seeAllTo, accent = "amber" }) {
  const trackRef = useRef(null)
  if (!products.length) return null

  const scroll = (dir) => {
    const track = trackRef.current
    if (track) track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section aria-labelledby={id} className="px-3 py-8 sm:px-8 sm:py-12">
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
        <div>
          <p className={`text-xs font-bold uppercase tracking-[0.2em] ${accent === "rose" ? "text-rose-400" : "text-amber-400"}`}>
            {eyebrow}
          </p>
          <h2 id={id} className="mt-1 font-display text-3xl uppercase text-white sm:text-5xl">
            {title}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {seeAllTo && (
            <Link
              to={seeAllTo}
              className="mr-1 text-sm font-semibold text-neutral-200 underline-offset-4 hover:text-amber-400 hover:underline"
            >
              Ver todo
            </Link>
          )}
          {[["‹", -1, "Anteriores"], ["›", 1, "Siguientes"]].map(([arrow, dir, label]) => (
            <button
              key={arrow}
              type="button"
              onClick={() => scroll(dir)}
              aria-label={`${label} productos de ${title}`}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-2xl text-white transition-colors hover:border-amber-400 hover:bg-amber-400 hover:text-neutral-950 sm:flex"
            >
              {arrow}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={trackRef}
        className="product-grid no-scrollbar -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 py-3 sm:-mx-2 sm:gap-5 sm:px-2"
      >
        {products.map((product) => (
          <div key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%] xl:w-[19%]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductRail
