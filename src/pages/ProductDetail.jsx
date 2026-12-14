import { useParams, Link, useLocation } from "react-router-dom"
import { useEffect, useMemo, useRef, useState } from "react"
import { useProducts } from "../context/ProductsContext"
import { useCart } from "../context/CartContext"
import { useToast } from "../context/ToastContext"
import { useDocumentTitle } from "../hooks/useDocumentTitle"
import { getAvailableStock } from "../data/inventory"
import { formatSize } from "../data/formatSize"
import HeartButton from "../components/HeartButton"
import ProductCard from "../components/ProductCard"
import { useRecentlyViewed } from "../context/RecentlyViewedContext"
import FAQLink from "../components/FAQLink"
import PriceTag from "../components/PriceTag"
import ProductGallery from "../components/ProductGallery"
import { isOnSale } from "../data/promotions"

// Máximo de unidades por producto en una sola vez (se puede cambiar).
const MAX_QUANTITY = 10
const BODY_SIZE_GUIDE = {
  S: { bust: [84, 88], waist: [66, 70], hip: [92, 96] },
  M: { bust: [89, 94], waist: [71, 76], hip: [97, 102] },
  L: { bust: [95, 101], waist: [77, 83], hip: [103, 109] },
}

const JEAN_WAIST_GUIDE = { 30: 76, 32: 81, 34: 86, 36: 91 }

function getSizeGuide(product) {
  const normalize = (value) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-CO")
  const subcategory = normalize(product.subcategory)
  const category = normalize(product.category)

  if (subcategory === "lociones") return null
  if (subcategory.includes("gorra")) return "cap"
  if (subcategory.includes("jean") || subcategory.includes("pantalon") || subcategory.includes("falda")) {
    return "pants"
  }
  if (category === "hombre" || category === "mujer") return "apparel"
  return null
}

function formatMeasure(value, unit) {
  const convert = (centimeters) =>
    unit === "cm" ? centimeters : Math.round((centimeters / 2.54) * 10) / 10
  const suffix = unit === "cm" ? "cm" : "in"
  if (Array.isArray(value)) return `${convert(value[0])}–${convert(value[1])} ${suffix}`
  return `${convert(value)} ${suffix}`
}

function Option({ active, onClick, children, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={active}
      className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
        active
          ? "border-amber-400 bg-amber-400 text-neutral-950"
          : "border-neutral-600 text-neutral-200 hover:border-amber-400 hover:text-amber-400"
      }`}
    >
      {children}
    </button>
  )
}

function StepButton({ onClick, disabled, label, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="h-11 w-11 rounded-full border border-neutral-600 text-xl text-white transition-colors hover:border-amber-400 hover:text-amber-400 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-neutral-600 disabled:hover:text-white"
    >
      {children}
    </button>
  )
}

function BackButton({ product, returnTo, returnScrollY }) {
  const destination = returnTo ?? (product
    ? `/?categoria=${encodeURIComponent(product.category)}&subcategoria=${encodeURIComponent(product.subcategory)}#catalogo`
    : "/#catalogo")

  return (
    <div className="px-4 pt-4 sm:px-8 sm:pt-8 md:px-16">
      <Link
        to={destination}
        state={returnTo ? { restoreScrollY: returnScrollY } : undefined}
        className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-amber-400 hover:text-amber-400"
      >
        ← {product ? `Volver a ${product.subcategory}` : "Volver al catálogo"}
      </Link>
    </div>
  )
}

function Breadcrumbs({ product }) {
  return (
    <nav
      aria-label="Ruta de navegación"
      className="flex flex-wrap items-center gap-2 px-4 pt-4 text-sm text-neutral-400 sm:px-8 sm:pt-6 md:px-16"
    >
      <Link to="/#catalogo" className="hover:text-amber-400">
        Inicio
      </Link>
      <span aria-hidden="true">›</span>
      <Link
        to={`/?categoria=${encodeURIComponent(product.category)}#catalogo`}
        className="hover:text-amber-400"
      >
        {product.category}
      </Link>
      <span aria-hidden="true">›</span>
      <Link
        to={`/?categoria=${encodeURIComponent(product.category)}&subcategoria=${encodeURIComponent(product.subcategory)}#catalogo`}
        className="hover:text-amber-400"
      >
        {product.subcategory}
      </Link>
      <span aria-hidden="true">›</span>
      <span className="text-neutral-200">{product.name}</span>
    </nav>
  )
}

function ProductDetail() {
  const { id } = useParams()
  const { state } = useLocation()
  const { products } = useProducts()
  const product = products.find((p) => p.id === Number(id))
  const relatedProducts = useMemo(() => {
    if (!product) return []

    return products
      .filter((candidate) =>
        candidate.id !== product.id && candidate.category === product.category
      )
      .sort((a, b) => {
        const sameSubcategoryA = a.subcategory === product.subcategory
        const sameSubcategoryB = b.subcategory === product.subcategory
        if (sameSubcategoryA !== sameSubcategoryB) return Number(sameSubcategoryB) - Number(sameSubcategoryA)
        if (a.stock !== b.stock) return Number(b.stock) - Number(a.stock)
        return 0
      })
      .slice(0, 4)
  }, [product, products])
  const { items, addItem, setLastViewedProductPath } = useCart()
  const { recordProduct } = useRecentlyViewed()
  const { showToast } = useToast()
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedDesignKey, setSelectedDesignKey] = useState(null)
  useEffect(() => {
    if (!product) return
    setLastViewedProductPath(`/producto/${product.id}`)
    recordProduct(product.id)
  }, [product, recordProduct, setLastViewedProductPath])

  const isFragrance = product?.subcategory === "Lociones"
  const designGroups = product?.variants
    ? product.variants.reduce((groups, variant) => {
        const key = `${variant.color ?? ""}\u0000${variant.image ?? ""}`
        const group = groups.find((entry) => entry.key === key)
        if (group) {
          if (!group.sizes.includes(variant.size)) group.sizes.push(variant.size)
        } else {
          groups.push({
            key,
            color: variant.color ?? "",
            image: variant.image,
            sizes: [variant.size],
          })
        }
        return groups
      }, [])
    : []
  const hasVariantCarousel = designGroups.length > 0
  const selectedDesign = hasVariantCarousel
    ? designGroups.find((design) => design.key === selectedDesignKey) ?? designGroups[0]
    : null
  const hasDesignCarousel = designGroups.length > 1
  const color = product
    ? hasVariantCarousel
      ? selectedDesign.color || null
      : product.colors.includes(selectedColor)
      ? selectedColor
      : product.colors.length === 1
      ? product.colors[0]
      : null
    : null
  const designSizes = hasVariantCarousel ? selectedDesign.sizes : product?.sizes ?? []
  const size = product
    ? hasVariantCarousel
      ? designSizes.includes(selectedSize)
      ? selectedSize
      : designSizes.length === 1
      ? designSizes[0]
      : null
      : designSizes.includes(selectedSize)
      ? selectedSize
      : designSizes.length === 1
      ? designSizes[0]
      : null
    : null
  const availableStock = product ? getAvailableStock(product, items, null, size, color) : 0
  const sizeGuide = product ? getSizeGuide(product) : null
  const sizeGuideRef = useRef(null)

  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [sizeUnit, setSizeUnit] = useState("cm")

  useEffect(() => {
    const dialog = sizeGuideRef.current
    if (!dialog) return
    if (sizeGuideOpen && !dialog.open) dialog.showModal()
    if (!sizeGuideOpen && dialog.open) dialog.close()
  }, [sizeGuideOpen])

  useDocumentTitle(product ? product.name : "Producto no encontrado")

  if (!product) {
    return (
      <>
        <BackButton />
        <div className="p-16 text-center">
          <p className="text-neutral-300">Producto no encontrado.</p>
        </div>
      </>
    )
  }

  const maxQuantity = Math.min(MAX_QUANTITY, availableStock)
  const imageFit = product.id === 63 ? "object-contain bg-stone-100" : "object-cover"
  const imagePosition = product.name.trim().toLocaleLowerCase("es-CO") === "camisa rolling caballero"
    ? "36% center"
    : "center"
  const displayedImage = selectedDesign?.image ?? product.variants?.find(
    (variant) => variant.color === (color ?? "") && (!size || variant.size === size)
  )?.image ?? product.image
  const validVariant = !product.variants || product.variants.some(
    (variant) => variant.size === size && variant.color === (color ?? "")
  )
  const canAdd = product.stock && validVariant && size && (product.colors.length === 0 || color) && quantity <= maxQuantity && maxQuantity > 0
  const selectDesign = (design) => {
    setSelectedDesignKey(design.key)
    setSelectedColor(design.color || null)
    setSelectedSize(design.sizes.length === 1 ? design.sizes[0] : null)
    setQuantity(1)
  }
  const selectColor = (nextColor) => {
    if (hasVariantCarousel) {
      const design = designGroups.find((entry) => entry.color === nextColor)
      if (design) {
        selectDesign(design)
        return
      }
    }
    setSelectedColor(nextColor)
    setSelectedSize(null)
    setQuantity(1)
  }
  const moveDesign = (step) => {
    const currentIndex = designGroups.findIndex((design) => design.key === selectedDesign.key)
    const nextIndex = (currentIndex + step + designGroups.length) % designGroups.length
    selectDesign(designGroups[nextIndex])
  }

  const handleAdd = () => {
    addItem(product.id, size, color, quantity)
    showToast(
      quantity > 1 ? `${quantity} unidades agregadas al carrito` : "Producto agregado al carrito"
    )
    setQuantity(1)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const formatPrice = (n) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(n)

  // Unidades de esta talla y color que la persona ya tiene en el carrito.
  // Si se llevó la última, se le dice eso en vez de «Agotado», que parecía
  // un error justo después de agregar.
  const selectionChosen = Boolean(size) && (product.colors.length === 0 || Boolean(color))
  const inCartQuantity = selectionChosen
    ? items
        .filter((item) => item.productId === product.id && item.size === size && (item.color ?? "") === (color ?? ""))
        .reduce((total, item) => total + item.quantity, 0)
    : 0
  const allInCart = product.stock && selectionChosen && availableStock <= 0 && inCartQuantity > 0

  const buttonLabel = allInCart
    ? "Ya está en tu carrito"
    : !product.stock
    ? "Agotado"
    : availableStock <= 0
    ? (selectionChosen ? "Agotado en esta talla" : "Agotado")
    : added
    ? "Agregado ✓"
    : quantity > 1
    ? `Agregar ${quantity} al carrito`
    : "Agregar al carrito"

  return (
    <>
      <BackButton
        product={product}
        returnTo={state?.returnTo}
        returnScrollY={state?.returnScrollY}
      />
      <Breadcrumbs product={product} />

      <div className="grid grid-cols-1 gap-6 p-3 pb-8 sm:grid-cols-none sm:gap-8 sm:p-8 md:grid-cols-2 md:gap-10 md:p-16">
        <div>
          {!hasDesignCarousel ? (
            // Galería con carrusel, miniaturas y lupa. La foto del color
            // elegido va primero (la "key" reinicia el carrusel al cambiarlo).
            <ProductGallery
              key={displayedImage}
              images={[...new Set([displayedImage, ...(product.images ?? [])].filter(Boolean))]}
              alt={product.name}
              imageFit={imageFit}
              imagePosition={imagePosition}
              badge={isOnSale(product) && (
                <span className="rounded-md bg-rose-500 px-3 py-1.5 text-lg font-extrabold text-white shadow-lg">
                  -{product.discountPercent}%
                </span>
              )}
            />
          ) : (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-900">
          <img
            src={displayedImage}
            alt={product.name}
            className={`h-full w-full ${imageFit}`}
            style={{ objectPosition: imagePosition }}
          />
            {hasDesignCarousel && (
              <>
                <button
                  type="button"
                  onClick={() => moveDesign(-1)}
                  aria-label="Ver diseño anterior"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/80 text-2xl text-white transition-colors hover:bg-amber-400 hover:text-neutral-950"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => moveDesign(1)}
                  aria-label="Ver diseño siguiente"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/80 text-2xl text-white transition-colors hover:bg-amber-400 hover:text-neutral-950"
                >
                  ›
                </button>
                <span className="absolute bottom-3 right-3 rounded-full bg-neutral-950/80 px-3 py-1 text-xs font-semibold text-white">
                  {designGroups.indexOf(selectedDesign) + 1} / {designGroups.length}
                </span>
              </>
            )}
          </div>
          )}
          {hasDesignCarousel && (
            <div className="mt-4">
              <p className="mb-3 text-sm text-neutral-300" aria-live="polite">
                Diseño: <span className="font-semibold text-white">
                  {color || `Diseño ${designGroups.indexOf(selectedDesign) + 1}`}
                  {designSizes.length > 1
                    ? ` · Tallas ${designSizes.map(formatSize).join(", ")}`
                    : ` · Talla ${formatSize(designSizes[0])}`}
                </span>
              </p>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {designGroups.map((design, index) => {
                  const active = selectedDesign.key === design.key
                  return (
                    <button
                      key={design.key}
                      type="button"
                      onClick={() => selectDesign(design)}
                      aria-pressed={active}
                      aria-label={`Ver diseño ${design.color || index + 1}, tallas ${design.sizes.join(", ")}`}
                      className={`w-24 shrink-0 rounded-lg border p-1 text-left transition-colors ${
                        active ? "border-amber-400" : "border-neutral-700 hover:border-neutral-400"
                      }`}
                    >
                      {design.image && (
                        <img
                          src={design.image}
                          alt=""
                          className="aspect-square w-full rounded-md object-cover"
                        />
                      )}
                      <span className="mt-1 block line-clamp-2 px-1 text-xs text-neutral-200">
                        {design.color || `Diseño ${index + 1}`}
                        {" · "}{design.sizes.join(", ")}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <p className="text-sm uppercase tracking-wide text-neutral-300">
              {product.category} · {product.subcategory}
            </p>
            <div className="mt-2 flex items-start justify-between gap-4">
              <h1 className="font-display text-3xl uppercase leading-none text-white sm:text-5xl">
                {product.name}
              </h1>
              <HeartButton
                productId={product.id}
                className="h-11 w-11 shrink-0 border border-neutral-700 sm:h-12 sm:w-12"
              />
            </div>
            {product.description && (
              <p className="mt-3 text-base text-neutral-300">{product.description}</p>
            )}
            <div className="mt-5">
              <PriceTag product={product} size="detail" />
            </div>
          </div>

          <div>
            <p className="mb-3 font-display text-xl uppercase tracking-wide text-white">
              {isFragrance ? "Presentación" : "Talla"}
            </p>
            <div className="flex flex-wrap gap-2">
              {designSizes.map((s) => (
                <Option
                  key={s}
                  active={size === s}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </Option>
              ))}
            </div>
            {sizeGuide && (
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="mt-3 text-sm text-neutral-300 underline decoration-neutral-500 underline-offset-4 hover:text-amber-400"
              >
                Guía de tallas
              </button>
            )}
          </div>

          {product.colors.length > 0 && <div>
            <p className="mb-3 font-display text-xl uppercase tracking-wide text-white">
              Color
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <Option
                  key={c}
                  active={color === c}
                  disabled={Boolean(product.variants && !product.variants.some((variant) => variant.color === c))}
                  onClick={() => selectColor(c)}
                >
                  {c}
                </Option>
              ))}
            </div>
          </div>}

          <div>
            <p className="mb-3 font-display text-xl uppercase tracking-wide text-white">
              Cantidad
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <StepButton
                label="Quitar una unidad"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </StepButton>
              <span className="w-8 text-center text-xl font-semibold text-white">
                {quantity}
              </span>
              <StepButton
                label="Agregar una unidad"
                disabled={quantity >= maxQuantity}
                onClick={() => setQuantity((q) => Math.min(maxQuantity, q + 1))}
              >
                +
              </StepButton>
              {quantity > 1 && (
                <span className="ml-2 text-sm text-neutral-300">
                  Subtotal: {formatPrice(product.price * quantity)}
                </span>
              )}
            </div>
            {Number.isFinite(availableStock) && availableStock > 0 && availableStock <= 3 ? (
              // Pocas unidades: se avisa con más fuerza (dato real del stock).
              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-rose-400/50 bg-rose-500/10 px-3 py-1 text-sm font-semibold text-rose-300">
                <span aria-hidden="true">●</span>
                {availableStock === 1 ? "¡Última unidad disponible!" : `¡Solo quedan ${availableStock} unidades!`}
              </p>
            ) : allInCart ? (
              <p className="mt-3 text-sm text-neutral-200">
                {inCartQuantity === 1
                  ? "Ya tienes la última unidad de esta talla en tu carrito."
                  : `Ya tienes las últimas ${inCartQuantity} unidades de esta talla en tu carrito.`}{" "}
                <Link to="/carrito" className="font-semibold text-amber-400 underline underline-offset-2">
                  Ver carrito
                </Link>
              </p>
            ) : Number.isFinite(availableStock) && availableStock > 0 && (
              <p className="mt-3 text-sm text-neutral-300">
                {availableStock} {availableStock === 1 ? "unidad" : "unidades"}{" "}
                {selectionChosen ? "disponibles en esta talla" : "en total para este producto"}
              </p>
            )}
            <div className="mt-6">
              <button
                onClick={handleAdd}
                disabled={!canAdd}
                className="w-full rounded-full bg-amber-400 py-4 text-base font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-amber-400"
              >
                {buttonLabel}
              </button>
              {product.stock && availableStock > 0 && !canAdd && (
                <p className="mt-3 text-sm text-neutral-300">
                  {isFragrance ? "Selecciona una presentación para continuar" : "Selecciona talla y color para continuar"}
                </p>
              )}
            </div>
          </div>

          {/* Sellos de confianza junto al botón de compra */}
          <ul className="grid grid-cols-3 gap-2 text-center text-xs text-neutral-300 sm:text-sm">
            {[
              ["🚚", "Envíos a toda Colombia"],
              ["🔒", "Pago con Nequi, Bre-B o Davivienda"],
              ["↺", "Cambios hasta 5 días hábiles"],
            ].map(([icon, text]) => (
              <li key={text} className="flex flex-col items-center gap-1 rounded-xl border border-neutral-800 bg-neutral-900/60 px-2 py-3">
                <span aria-hidden="true" className="text-xl">{icon}</span>
                {text}
              </li>
            ))}
          </ul>

          <aside className="rounded-xl border border-neutral-800 bg-neutral-900/70 p-4 text-sm text-neutral-300">
            <p className="font-semibold text-white">Envíos locales y a todo Colombia</p>
            <p className="mt-1 leading-relaxed">
              Enviamos por Coordinadora o Servientrega. El costo y el tiempo de
              entrega dependen de tu destino; te los confirmamos por WhatsApp
              antes de que realices el pago.
            </p>
            <FAQLink className="mt-2 inline-block text-amber-400 underline underline-offset-2">
              Ver preguntas frecuentes
            </FAQLink>
          </aside>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-products-title"
          className="px-4 pb-12 sm:px-8 md:px-16"
        >
          <h2
            id="related-products-title"
            className="mb-6 font-display text-3xl uppercase text-white sm:text-4xl"
          >
            También te puede gustar
          </h2>
          <div className="product-grid grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </section>
      )}

      <dialog
        ref={sizeGuideRef}
        onClose={() => setSizeGuideOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSizeGuideOpen(false)
        }}
        aria-labelledby="size-guide-title"
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-neutral-700 bg-neutral-900 p-0 text-neutral-100 shadow-2xl backdrop:bg-neutral-950/80 backdrop:backdrop-blur-sm"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-neutral-800 bg-neutral-900 px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase text-amber-400">{product.name}</p>
            <h2 id="size-guide-title" className="mt-1 font-display text-2xl uppercase text-white">
              Guía de tallas
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(false)}
            aria-label="Cerrar guía de tallas"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-700 text-white hover:border-amber-400 hover:text-amber-400"
          >
            ×
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-sm text-neutral-300">
              {sizeGuide === "cap" ? "Referencia de ajuste" : "Medidas orientativas"}
            </p>
            <div className="inline-flex rounded-full border border-neutral-700 p-1" aria-label="Unidad de medida">
              {["cm", "in"].map((unit) => (
                <button
                  key={unit}
                  type="button"
                  aria-pressed={sizeUnit === unit}
                  onClick={() => setSizeUnit(unit)}
                  className={`min-w-11 rounded-full px-3 py-1 text-sm font-semibold uppercase ${
                    sizeUnit === unit ? "bg-amber-400 text-neutral-950" : "text-neutral-300"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>

          {sizeGuide === "pants" && (
            <div className="overflow-hidden rounded-lg border border-neutral-800">
              <table className="w-full table-fixed text-left text-sm">
                <thead className="bg-neutral-800 text-xs uppercase text-neutral-300">
                  <tr>
                    <th scope="col" className="px-3 py-3">Talla</th>
                    <th scope="col" className="px-3 py-3">Cintura de referencia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {product.sizes.map((productSize) => (
                    <tr key={productSize} className={size === productSize ? "bg-neutral-800/70" : ""}>
                      <td className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedSize(productSize)
                            setSizeGuideOpen(false)
                          }}
                          className="font-semibold text-amber-400 underline underline-offset-4"
                        >
                          {productSize}
                        </button>
                      </td>
                      <td className="px-3 py-3 text-neutral-200">
                        {JEAN_WAIST_GUIDE[productSize]
                          ? formatMeasure(JEAN_WAIST_GUIDE[productSize], sizeUnit)
                          : "No disponible"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {sizeGuide === "apparel" && (
            <div className="overflow-hidden rounded-lg border border-neutral-800">
              <table className="w-full table-fixed text-left text-xs sm:text-sm">
                <thead className="bg-neutral-800 text-xs uppercase text-neutral-300">
                  <tr>
                    <th scope="col" className="px-2 py-3">Talla</th>
                    <th scope="col" className="px-2 py-3">Pecho</th>
                    <th scope="col" className="px-2 py-3">Cintura</th>
                    <th scope="col" className="px-2 py-3">Cadera</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800">
                  {product.sizes.map((productSize) => {
                    const measurements = BODY_SIZE_GUIDE[productSize]
                    return (
                      <tr key={productSize} className={size === productSize ? "bg-neutral-800/70" : ""}>
                        <th scope="row" className="px-2 py-3">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSize(productSize)
                              setSizeGuideOpen(false)
                            }}
                            className="font-semibold text-amber-400 underline underline-offset-4"
                          >
                            {productSize}
                          </button>
                        </th>
                        <td className="px-2 py-3 text-neutral-200">
                          {measurements ? formatMeasure(measurements.bust, sizeUnit) : "No disponible"}
                        </td>
                        <td className="px-2 py-3 text-neutral-200">
                          {measurements ? formatMeasure(measurements.waist, sizeUnit) : "No disponible"}
                        </td>
                        <td className="px-2 py-3 text-neutral-200">
                          {measurements ? formatMeasure(measurements.hip, sizeUnit) : "No disponible"}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {sizeGuide === "cap" && (
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-4">
              <p className="font-semibold text-white">Talla única ajustable</p>
              <p className="mt-2 text-sm text-neutral-300">
                Como referencia general, suele adaptarse a contornos de cabeza de {formatMeasure([56, 60], sizeUnit)}.
              </p>
            </div>
          )}

          <p className="mt-4 text-xs leading-relaxed text-neutral-400">
            {sizeGuide === "pants"
              ? "Selecciona una talla para aplicarla al producto. Las medidas disponibles son orientativas y el ajuste puede variar según el corte y el fabricante."
              : sizeGuide === "apparel"
              ? "Selecciona una talla para aplicarla al producto. Las medidas son orientativas y corresponden al cuerpo, no a la prenda. Si una medida aparece como no disponible, consúltanos para confirmar el ajuste."
              : "La talla única es ajustable; el contorno indicado es una referencia general."}
          </p>
        </div>
      </dialog>
    </>
  )
}

export default ProductDetail