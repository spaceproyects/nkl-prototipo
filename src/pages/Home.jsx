import { useMemo, useState } from "react"
import { useSearchParams, Link, useNavigate } from "react-router-dom"
import { useProducts } from "../context/ProductsContext"
import { normalizeProductSection } from "../data/normalizeProductSection"
import ProductCard from "../components/ProductCard"
import Hero from "../components/Hero"
import Reveal from "../components/Reveal"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { STORE } from "../data/config"
import { useCart } from "../context/CartContext"
import RecentlyViewed from "../components/RecentlyViewed"
import TrustBar from "../components/TrustBar"
import ProductRail from "../components/ProductRail"
import { isOnSale } from "../data/promotions"
import womenImage from "../assets/optimized-images/Mujeres/body-negro-espalda.jpg"
import menImage from "../assets/optimized-images/Hombres/pantaloneta-jean-amiri.jpg"
import accessoriesImage from "../assets/optimized-images/Accesorios/GORRA_PLANA1.jpeg"
import flatCapsImage from "../assets/optimized-images/Accesorios/GORRA_PLANA3.jpeg"
import curvedCapsImage from "../assets/optimized-images/Accesorios/GORRA_CURVA2.jpeg"
import trochaCapsImage from "../assets/optimized-images/Accesorios/GORRA_TROCHAPURA3.jpg"

const normalizeText = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()

const HOME_CATEGORIES = [
  { label: "Mujer", image: womenImage },
  { label: "Hombre", image: menImage },
  { label: "Accesorios", image: accessoriesImage, imagePosition: "center 100%" },
]
const SUBCATEGORY_ORDER = {
  Accesorios: ["Gorras planas", "Gorras curvas", "Gorras trocha pura", "Lociones"],
}
const SUBCATEGORY_LABELS = { "Gorras trocha pura": "Trocha pura" }
const SUBCATEGORY_IMAGES = {
  Accesorios: {
    "Gorras planas": flatCapsImage,
    "Gorras curvas": curvedCapsImage,
    "Gorras trocha pura": trochaCapsImage,
  },
}

function Home() {
  const { products } = useProducts()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [priceOrder, setPriceOrder] = useState("none")

  const openCart = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    navigate("/carrito", {
      state: {
        returnTo: `${window.location.pathname}${window.location.search}${window.location.hash}`,
        returnScrollY: window.scrollY,
      },
    })
  }

  const filters = {
    category: searchParams.get("categoria"),
    subcategory: normalizeProductSection(
      searchParams.get("categoria"),
      searchParams.get("subcategoria")
    ),
    size: searchParams.get("talla"),
    color: searchParams.get("color"),
    q: searchParams.get("q"),
    sale: searchParams.get("oferta"),
  }

  const categorySubcategories = useMemo(
    () => {
      const subcategories = [...new Set(
        products
          .filter((product) => product.category === filters.category)
          .map((product) => product.subcategory)
      )]
      const preferredOrder = SUBCATEGORY_ORDER[filters.category] || []

      return subcategories.sort((left, right) => {
        const leftIndex = preferredOrder.indexOf(left)
        const rightIndex = preferredOrder.indexOf(right)
        if (leftIndex !== -1 || rightIndex !== -1) {
          if (leftIndex === -1) return 1
          if (rightIndex === -1) return -1
          if (leftIndex !== rightIndex) return leftIndex - rightIndex
        }
        return left.localeCompare(right, "es", { sensitivity: "base" })
      })
    },
    [products, filters.category]
  )
  const subcategoryTiles = useMemo(
    () => categorySubcategories.map((subcategory) => ({
      subcategory,
      image: SUBCATEGORY_IMAGES[filters.category]?.[subcategory] ?? products.find(
        (product) => product.category === filters.category && product.subcategory === subcategory
      )?.image,
    })),
    [categorySubcategories, products, filters.category]
  )

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false
      if (filters.subcategory === "Gorras") {
        if (!p.subcategory.startsWith("Gorras ")) return false
      } else if (filters.subcategory && p.subcategory !== filters.subcategory) {
        return false
      }
      if (filters.size && !((p.sizeStock?.[filters.size] ?? 0) > 0)) return false
      if (filters.color && !p.colors.includes(filters.color)) return false
      if (filters.sale && !isOnSale(p)) return false
      const queryTerms = normalizeText(filters.q).split(/\s+/).filter(Boolean)
      const searchableText = normalizeText(
        [p.name, p.category, p.subcategory, ...p.sizes, ...p.colors].join(" ")
      )
      if (queryTerms.some((term) => !searchableText.includes(term))) return false
      return true
    })
  }, [products, filters.category, filters.subcategory, filters.size, filters.color, filters.q, filters.sale])

  // Filas de la portada: productos en oferta (mayor descuento primero) y
  // lo más nuevo (códigos más altos = agregados más recientemente).
  const saleProducts = useMemo(
    () => products.filter((p) => isOnSale(p) && p.stock).sort((a, b) => b.discountPercent - a.discountPercent),
    [products]
  )
  const newProducts = useMemo(
    () => products.filter((p) => p.stock).sort((a, b) => b.id - a.id).slice(0, 12),
    [products]
  )

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (priceOrder === "low-to-high") return a.price - b.price
      if (priceOrder === "high-to-low") return b.price - a.price
      return 0
    })
  }, [filteredProducts, priceOrder])

  const productGroups = useMemo(() => {
    const groups = new Map()
    sortedProducts.forEach((product) => {
      const subcategory = filters.category && !filters.subcategory ? product.subcategory : ""
      if (!groups.has(subcategory)) groups.set(subcategory, [])
      groups.get(subcategory).push(product)
    })

    return [...groups.entries()]
      .sort(([left], [right]) => left.localeCompare(right, "es", { sensitivity: "base" }))
      .map(([subcategory, groupProducts]) => ({ subcategory, products: groupProducts }))
  }, [sortedProducts, filters.category, filters.subcategory])

  const hasFilters = Object.values(filters).some(Boolean)
  const showCategoryLanding = !hasFilters
  const showSubcategoryLanding = Boolean(
    filters.category &&
    !filters.subcategory &&
    !filters.size &&
    !filters.color &&
    !filters.q &&
    subcategoryTiles.length > 0
  )

  const title = filters.q
    ? `Resultados para "${filters.q}"`
    : filters.sale
    ? "Ofertas"
    : [filters.category, filters.subcategory].filter(Boolean).join(" · ") || "Catálogo"

  useDocumentTitle(title === "Catálogo" ? null : title)

  return (
    <>
      {showCategoryLanding && <Hero />}
      {showCategoryLanding && <TrustBar />}
      {totalItems > 0 && (
        <aside className="mx-4 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-neutral-900 px-4 py-3 sm:mx-8">
          <p className="text-sm text-neutral-200">
            Tu carrito tiene {totalItems} {totalItems === 1 ? "producto" : "productos"} guardado{totalItems === 1 ? "" : "s"}.
          </p>
          <Link
            to="/carrito"
            onClick={openCart}
            className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-neutral-950 transition-colors hover:bg-white"
          >
            Retomar mi carrito
          </Link>
        </aside>
      )}
      {showCategoryLanding ? (
        <>
        <section id="catalogo" aria-label="Explorar por categoría" className="scroll-mt-24 p-3 sm:p-8">
          <h1 className="sr-only">NKL: ropa, gorras y accesorios</h1>
          <div className="mb-4 mt-4 sm:mb-6 sm:mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">Explora</p>
            <h2 className="mt-1 font-display text-3xl uppercase text-white sm:text-5xl">Compra por categoría</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
            {HOME_CATEGORIES.map(({ label, image, imagePosition }, index) => (
              <Link
                key={label}
                to={`/?categoria=${encodeURIComponent(label)}#catalogo`}
                aria-label={`Ver productos de ${label}`}
                className={`group relative block overflow-hidden rounded-2xl bg-neutral-800 shadow-lg ${
                  index === 2
                    ? "col-span-2 aspect-square w-[calc((100%-0.75rem)/2)] justify-self-center sm:col-span-1 sm:w-full sm:aspect-[3/4]"
                    : "aspect-square sm:aspect-[3/4]"
                }`}
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: imagePosition || "center" }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-colors group-hover:from-black/80" />
                <span className="absolute inset-x-3 bottom-3 flex flex-col items-start gap-1 text-left sm:inset-x-4 sm:bottom-5 sm:items-center sm:text-center">
                  <span className="font-display text-2xl uppercase text-white sm:text-4xl">{label}</span>
                  <span aria-hidden="true" className="rounded-full border border-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white transition-colors group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-neutral-950 sm:text-xs">
                    Ver colección →
                  </span>
                </span>
              </Link>
            ))}
          </div>
          </section>
          <ProductRail
            id="ofertas-titulo"
            eyebrow="Por tiempo limitado"
            title="Ofertas de la semana"
            accent="rose"
            products={saleProducts}
            seeAllTo="/?oferta=1#catalogo"
          />
          <ProductRail
            id="nuevos-titulo"
            eyebrow="Recién llegados"
            title="Lo más nuevo"
            products={newProducts}
          />
          <section aria-label="Reseñas" className="px-3 pb-8 sm:px-8">
          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-5 sm:p-7">
            <h2 className="font-display text-2xl uppercase text-white sm:text-3xl">
              ¿Ya compraste en NKL?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-300">
              Cuéntanos cómo fue tu experiencia. Si compartes una foto, dinos
              si autorizas que la publiquemos.
            </p>
            <a
              href={`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Hola NKL, quiero compartir mi experiencia de compra. Producto: ___. Mi reseña: ___.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-neutral-950 transition-colors hover:bg-white"
            >
              Dejar mi reseña por WhatsApp
            </a>
          </div>
        </section>
        </>
      ) : (
      showSubcategoryLanding ? (
        <section id="catalogo" aria-label={`Subcategorías de ${filters.category}`} className="scroll-mt-24 p-4 sm:p-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 sm:mb-14">
            <h1 className="font-display text-4xl uppercase text-white sm:text-5xl">
              {filters.category}
            </h1>
            <Link
              to="/#catalogo"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              <span aria-hidden="true">←</span>
              Volver al inicio
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-4">
            {subcategoryTiles.map(({ subcategory, image }) => (
              <Link
                key={subcategory}
                to={`/?categoria=${encodeURIComponent(filters.category)}&subcategoria=${encodeURIComponent(subcategory)}#catalogo`}
                aria-label={`Ver ${subcategory} de ${filters.category}`}
                className="group flex min-w-0 flex-col items-center gap-3 text-center"
              >
                {image && (
                  <span className="flex aspect-square w-full max-w-56 items-center justify-center overflow-hidden rounded-full bg-neutral-100">
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-contain object-center"
                      style={subcategory === "Gorras trocha pura"
                        ? { objectFit: "cover", objectPosition: "center 70%" }
                        : undefined}
                    />
                  </span>
                )}
                <span className="text-base text-white transition-colors group-hover:text-amber-400 sm:text-xl">
                  {SUBCATEGORY_LABELS[subcategory] || subcategory}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : (
      <div id="catalogo" className="scroll-mt-24 p-4 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl uppercase text-white sm:text-4xl">
            {title}
          </h2>
          {filters.category ? (
            <Link
              to={filters.subcategory
                ? `/?categoria=${encodeURIComponent(filters.category)}#catalogo`
                : "/#catalogo"}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-200 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              <span aria-hidden="true">←</span>
              {filters.subcategory ? "Volver a subcategorías" : "Volver al catálogo"}
            </Link>
          ) : hasFilters ? (
            <Link
              to="/#catalogo"
              className="text-sm text-neutral-300 underline hover:text-amber-400"
            >
              Quitar filtros
            </Link>
          ) : null}
        </div>

        {!filters.category && (
          <nav aria-label="Explorar categorías" className="mb-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {["Todo", "Hombre", "Mujer", "Accesorios"].map((category) => {
              const active = category === "Todo" ? !filters.category : filters.category === category
              const href = category === "Todo"
                ? "/#catalogo"
                : `/?categoria=${encodeURIComponent(category)}#catalogo`

              return (
                <Link
                  key={category}
                  to={href}
                  aria-current={active ? "page" : undefined}
                  className={`min-h-10 min-w-0 rounded-full border px-2 py-2 text-center text-xs font-semibold uppercase transition-colors sm:shrink-0 sm:px-4 sm:text-sm ${
                    active
                      ? "border-amber-400 bg-amber-400 text-neutral-950"
                      : "border-neutral-700 text-neutral-300 hover:border-amber-400 hover:text-amber-400"
                  }`}
                >
                  {category}
                </Link>
              )
            })}
          </nav>
        )}

        {filteredProducts.length === 0 ? (
            <p className="text-base text-neutral-300">
              No hay productos con esos filtros.
            </p>
          ) : (
            <>
              <div className="mb-5">
                <p className="mb-2 text-sm text-neutral-300">Ordenar por</p>
                <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                  {[
                    ["none", "Orden recomendado"],
                    ["low-to-high", "Menor a mayor"],
                    ["high-to-low", "Mayor a menor"],
                  ].map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={priceOrder === value}
                      onClick={() => setPriceOrder(value)}
                      className={`min-h-12 rounded-xl border px-2 py-2 text-xs font-semibold leading-tight transition-colors sm:min-h-11 sm:rounded-full sm:px-4 sm:text-sm sm:flex-1 ${
                        priceOrder === value
                          ? "border-amber-400 bg-amber-400 text-neutral-950"
                          : "border-neutral-700 text-neutral-300 hover:border-amber-400 hover:text-amber-400"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-10">
                {productGroups.map(({ subcategory, products: groupProducts }) => (
                  <section key={subcategory || "productos"}>
                    {subcategory && (
                      <h3 className="mb-4 font-display text-2xl uppercase text-white sm:text-3xl">
                        {subcategory}
                      </h3>
                    )}
                    <div className="product-grid grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
                      {groupProducts.map((product, i) => (
                        <Reveal key={product.id} delay={(i % 8) * 60}>
                          <ProductCard product={product} />
                        </Reveal>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </>
        )}
      </div>
      )
      )}
      <RecentlyViewed />
    </>
  )
}

export default Home