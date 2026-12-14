import { useState, useEffect, useMemo } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { useProducts } from "../context/ProductsContext"
import Filters from "./Filters"

const CATEGORY_ORDER = ["Hombre", "Mujer", "Accesorios"]

function orderOptions(values, preferredOrder = []) {
  return [...new Set(values)].sort((left, right) => {
    const leftIndex = preferredOrder.indexOf(left)
    const rightIndex = preferredOrder.indexOf(right)
    if (leftIndex !== -1 || rightIndex !== -1) {
      if (leftIndex === -1) return 1
      if (rightIndex === -1) return -1
      if (leftIndex !== rightIndex) return leftIndex - rightIndex
    }
    return left.localeCompare(right, "es", { numeric: true, sensitivity: "base" })
  })
}

function SearchPanel({ onClose }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { products } = useProducts()

  const [q, setQ] = useState(searchParams.get("q") || "")
  // Si la persona ya está en unos resultados de búsqueda, se conservan sus
  // filtros para afinarlos. Si solo estaba navegando una sección (por
  // ejemplo Gorras planas), la búsqueda empieza limpia: antes se arrastraba
  // esa sección sin que se notara y «jean» no encontraba nada.
  const refining = searchParams.has("q") || searchParams.has("talla") || searchParams.has("color")
  const [draft, setDraft] = useState(() => refining
    ? {
        category: searchParams.get("categoria"),
        subcategory: searchParams.get("subcategoria"),
        size: searchParams.get("talla"),
        color: searchParams.get("color"),
      }
    : { category: null, subcategory: null, size: null, color: null })

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [onClose])

  const categories = useMemo(
    () => orderOptions(products.map((p) => p.category), CATEGORY_ORDER),
    [products]
  )
  const subcategories = useMemo(
    () =>
      draft.category
        ? orderOptions(products.filter((p) => p.category === draft.category).map((p) => p.subcategory))
        : [],
    [draft.category, products]
  )
  // Tallas y colores solo de los productos de la categoría y subcategoría
  // elegidas, para no mostrar opciones que no aplican.
  const scoped = useMemo(
    () => products.filter((p) =>
      (!draft.category || p.category === draft.category) &&
      (!draft.subcategory || p.subcategory === draft.subcategory)
    ),
    [products, draft.category, draft.subcategory]
  )
  const sizes = useMemo(() => orderOptions(scoped.flatMap((p) => p.sizes)), [scoped])
  const colors = useMemo(() => orderOptions(scoped.flatMap((p) => p.colors)), [scoped])

  const setDraftFilters = (update) => {
    const next = typeof update === "function" ? update(draft) : update
    // Si cambia de categoría, la subcategoría anterior ya no aplica
    const categoryChanged = next.category !== draft.category
    setDraft({
      ...next,
      subcategory: categoryChanged ? null : next.subcategory,
      // Al cambiar de categoría, la talla y el color elegidos pueden no existir en la nueva.
      size: categoryChanged ? null : next.size,
      color: categoryChanged ? null : next.color,
    })
  }

  const applyAndGo = () => {
    const params = {}
    if (q.trim()) params.q = q.trim()
    if (draft.category) params.categoria = draft.category
    if (draft.subcategory) params.subcategoria = draft.subcategory
    if (draft.size) params.talla = draft.size
    if (draft.color) params.color = draft.color
    navigate({ pathname: "/", search: new URLSearchParams(params).toString(), hash: "catalogo" })
    onClose()
  }

  const clearAll = () => {
    setQ("")
    setDraft({ category: null, subcategory: null, size: null, color: null })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-neutral-950/80 backdrop-blur-sm sm:pt-20">
      <button className="absolute inset-0" aria-label="Cerrar búsqueda" onClick={onClose} />

      <div className="relative flex max-h-[90vh] w-full flex-col overflow-y-auto rounded-t-3xl bg-neutral-900 p-6 sm:max-w-xl sm:rounded-3xl sm:p-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl uppercase text-white">Buscar</h2>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-600 text-white hover:border-amber-400 hover:text-amber-400"
          >
            ✕
          </button>
        </div>

        <label htmlFor="buscador-nkl" className="sr-only">
          Buscar productos por nombre
        </label>
        <input
          id="buscador-nkl"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && applyAndGo()}
          placeholder="Buscar por nombre, ej: gorra, jean, body..."
          className="mt-5 w-full rounded-xl border border-neutral-600 bg-neutral-950 px-4 py-3 text-base text-white placeholder-neutral-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/50"
        />

        <div className="mt-6">
          <Filters
            embedded
            categories={categories}
            subcategories={subcategories}
            sizes={sizes}
            colors={colors}
            filters={draft}
            setFilters={setDraftFilters}
          />
        </div>

        {/* Botones fijos abajo del panel: siempre a la vista, aunque la lista sea larga. */}
        <div className="sticky -bottom-6 -mx-6 -mb-6 mt-8 flex gap-3 border-t border-neutral-800 bg-neutral-900 px-6 py-4 sm:-bottom-8 sm:-mx-8 sm:-mb-8 sm:px-8">
          <button
            type="button"
            onClick={clearAll}
            className="flex-1 rounded-full border border-neutral-600 py-3 text-sm font-medium text-neutral-200 hover:border-amber-400 hover:text-amber-400"
          >
            Limpiar todo
          </button>
          <button
            type="button"
            onClick={applyAndGo}
            className="flex-1 rounded-full bg-amber-400 py-3 text-sm font-semibold uppercase tracking-wide text-neutral-950 hover:bg-white"
          >
            Ver resultados
          </button>
        </div>
      </div>
    </div>
  )
}

export default SearchPanel