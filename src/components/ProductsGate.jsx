import { useProducts } from "../context/ProductsContext"

// Solo actúa la PRIMERA vez que alguien entra (sin catálogo guardado):
// muestra "Cargando" o un mensaje si no se pudo leer la hoja.
function ProductsGate({ children }) {
  const { products, loading, error, reload } = useProducts()

  if (products.length === 0) {
    if (loading) {
      return (
        <div role="status" className="p-16 text-center text-base text-neutral-300">
          Cargando catálogo…
        </div>
      )
    }
    if (error) {
      return (
        <div role="alert" className="p-16 text-center">
          <p className="text-base text-neutral-200">
            No pudimos cargar el catálogo. Revisa tu conexión e inténtalo de nuevo.
          </p>
          <button
            onClick={reload}
            className="mt-6 rounded-full bg-amber-400 px-8 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white"
          >
            Reintentar
          </button>
        </div>
      )
    }
  }

  return children
}

export default ProductsGate