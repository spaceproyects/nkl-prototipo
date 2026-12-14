import { Link } from "react-router-dom"
import { useProducts } from "../context/ProductsContext"
import { useFavorites } from "../context/FavoritesContext"
import ProductCard from "../components/ProductCard"
import { useDocumentTitle } from "../hooks/useDocumentTitle"

function FavoritesPage() {
  useDocumentTitle("Mis favoritos")
  const { favoriteIds } = useFavorites()
  const { products } = useProducts()
  const list = products.filter((p) => favoriteIds.includes(p.id))

  return (
    <div className="p-4 sm:p-8">
      <h1 className="mb-6 font-display text-4xl uppercase text-white sm:text-5xl">
        Mis <span className="text-amber-400">favoritos</span>
      </h1>

      {list.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-base text-neutral-300">
            Aún no has guardado nada. Toca el corazón en cualquier producto para guardarlo aquí.
          </p>
          <Link
            to="/#catalogo"
            className="mt-6 inline-block rounded-full bg-amber-400 px-8 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
          >
            Ver catálogo
          </Link>
        </div>
      ) : (
        <div className="product-grid grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <div key={p.id} className="flex flex-col">
              <ProductCard product={p} />
              <Link
                to="/carrito"
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-3 py-2.5 text-xs font-bold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 sm:text-sm"
              >
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                Continuar con la compra
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FavoritesPage