import { useRef, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { getAvailableStock } from "../data/inventory"
import { isOnSale } from "../data/promotions"
import HeartButton from "./HeartButton"
import QuickAdd from "./QuickAdd"
import PriceTag from "./PriceTag"
import { formatCOP } from "../data/formatPrice"

function ProductCard({ product }) {
  const { items } = useCart()
  const location = useLocation()
  const navigate = useNavigate()
  const trackRef = useRef(null)
  const [slide, setSlide] = useState(0)
  const [warm, setWarm] = useState(false) // ¿ya descargar las demás fotos?
  const [failed, setFailed] = useState({}) // fotos que no cargaron
  const productPath = `/producto/${product.id}`
  const isOutOfStock = !product.stock || getAvailableStock(product, items) <= 0
  const imageFit = product.id === 63 ? "object-contain bg-stone-100" : "object-cover"
  const sale = isOnSale(product)
  // Fotos del carrusel: todas las del producto (hoja: imagen, imagen2,
  // imagenes y fotos de cada color). Con una sola foto no hay carrusel.
  const images = product.images ?? [product.image, product.image2].filter(Boolean)
  const hasCarousel = images.length > 1

  // Descripción completa que SOLO perciben los lectores de pantalla (y la
  // lectura en voz alta del panel de accesibilidad). Reúne en una frase lo
  // que una persona vidente capta de un vistazo en la tarjeta.
  const colors = product.colors?.length ? `Color: ${product.colors.join(", ")}. ` : ""
  const priceText = sale
    ? `En oferta, ${product.discountPercent} por ciento de descuento. Antes ${formatCOP(product.compareAtPrice)}, ahora ${formatCOP(product.price)}. `
    : `Precio: ${formatCOP(product.price)}. `
  const details =
    `${product.category}, ${product.subcategory}. ` +
    priceText + colors +
    `Tallas: ${product.sizes.join(", ")}. ` +
    (isOutOfStock ? "Producto agotado. " : "Disponible. ") +
    (hasCarousel ? `${images.length} fotos. ` : "") +
    "Abrir para ver detalles."
  const spokenDescription = `${product.name}. ${details}`

  const openProduct = (event) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) return

    event.preventDefault()
    navigate(productPath, {
      state: {
        returnTo: `${location.pathname}${location.search}${location.hash}`,
        returnScrollY: window.scrollY,
      },
    })
  }

  const goTo = (index) => {
    const track = trackRef.current
    if (!track) return
    const next = (index + images.length) % images.length
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
  }
  const onTrackScroll = () => {
    setWarm(true)
    const track = trackRef.current
    if (track) setSlide(Math.round(track.scrollLeft / track.clientWidth))
  }

  return (
    // Al pasar el cursor (o enfocar con teclado) TODA la tarjeta —foto,
    // nombre, precio y tallas— queda enmarcada en dorado con un halo
    // brillante alrededor, para que el producto resalte por completo.
    <article
      onPointerEnter={hasCarousel ? () => setWarm(true) : undefined}
      onTouchStart={hasCarousel ? () => setWarm(true) : undefined}
      onFocus={hasCarousel ? () => setWarm(true) : undefined}
      className="product-card group relative flex h-full flex-col rounded-2xl p-1.5 ring-1 ring-transparent transition-[transform,opacity,filter,box-shadow,background-color] duration-300 ease-out active:scale-[0.98] hover:bg-neutral-900/70 hover:ring-2 hover:ring-amber-400 hover:shadow-[0_0_0_5px_rgba(251,191,36,0.2),0_0_34px_4px_rgba(251,191,36,0.4),0_24px_45px_-18px_rgba(251,191,36,0.75)] focus-within:bg-neutral-900/70 focus-within:ring-2 focus-within:ring-amber-400 focus-within:shadow-[0_0_0_5px_rgba(251,191,36,0.2),0_0_34px_4px_rgba(251,191,36,0.4)] motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1 sm:p-2">
      <Link
        to={productPath}
        onClick={openProduct}
        data-speak={spokenDescription}
        className="flex flex-1 flex-col rounded-xl focus-visible:outline-none"
      >
        <div aria-hidden="true" className="relative aspect-[4/5] overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-neutral-800">
          {/* Carrusel: en celular se desliza con el dedo; en computador con
              las flechas que aparecen al pasar el mouse. */}
          <div
            ref={trackRef}
            onScroll={hasCarousel ? onTrackScroll : undefined}
            className="no-scrollbar flex h-full w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          >
            {images.map((src, i) => (
              <div key={src} className="relative h-full w-full shrink-0 snap-center overflow-hidden">
                {/* Fondo mientras carga la foto; si la foto falla, queda
                    visible con el aviso en vez de un recuadro vacío. */}
                <span className="img-placeholder absolute inset-0 flex items-center justify-center text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {failed[src] ? "Foto no disponible" : ""}
                </span>
                {/* Zoom: al pasar el mouse la foto se acerca un 15 %. */}
                <img
                  src={src}
                  alt=""
                  // La 1.ª foto carga al acercarse a la pantalla; las demás
                  // se descargan apenas el usuario se interesa en la tarjeta
                  // (mouse encima, toque o foco), antes de pasar de foto.
                  loading={i > 0 && warm ? "eager" : "lazy"}
                  draggable="false"
                  onError={() => setFailed((f) => ({ ...f, [src]: true }))}
                  className={`relative h-full w-full ${failed[src] ? "invisible" : ""} ${imageFit} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.15] motion-safe:group-focus-within:scale-[1.15] ${isOutOfStock ? "grayscale" : ""}`}
                />
              </div>
            ))}
          </div>


          {hasCarousel && (
            <span className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center gap-1.5 transition-opacity duration-300">
              {images.map((src, i) => (
                <span
                  key={src}
                  className={`h-1.5 rounded-full shadow transition-all ${i === slide ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                />
              ))}
            </span>
          )}

          <div className="absolute top-2 left-2 flex flex-col items-start gap-1.5 sm:top-3 sm:left-3">
            {sale && !isOutOfStock && (
              <span className="rounded-md bg-rose-500 px-2.5 py-1 text-sm font-extrabold tracking-wide text-white shadow-lg sm:text-base">
                -{product.discountPercent}%
              </span>
            )}
            {isOutOfStock && (
              // Borde punteado: el estado "agotado" no depende solo del color
              // (útil para daltonismo y baja visión).
              <span className="rounded-md border-2 border-dashed border-neutral-950 bg-white px-3 py-1 text-xs font-semibold text-neutral-950 sm:text-sm">
                ⊘ Agotado
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex min-w-0 flex-col gap-1.5 px-1 pb-1">
          <p aria-hidden="true" className="text-xs font-semibold uppercase tracking-wide text-neutral-400">
            {product.subcategory}
          </p>
          <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug text-neutral-100 transition-colors duration-300 group-hover:text-amber-400 group-focus-within:text-amber-400 sm:min-h-12 sm:text-base">
            {product.name}
          </h3>
          <div aria-hidden="true">
            <PriceTag product={product} />
          </div>
          <p aria-hidden="true" className="text-xs text-neutral-300 sm:text-sm">{product.sizes.join(" · ")}</p>
          <span className="sr-only">{details}</span>
        </div>
      </Link>

      {/* Flechas del carrusel. Van fuera del enlace (un botón no puede ir
          dentro de un enlace) y encima de la foto. Solo con mouse; el
          lector de pantalla ya recibe todo en la descripción. */}
      {hasCarousel && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-1.5 top-1.5 hidden aspect-[4/5] items-center justify-between px-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inset-x-2 sm:top-2 [@media(hover:hover)]:flex">
          {[["‹", -1], ["›", 1]].map(([arrow, step]) => (
            <button
              key={arrow}
              type="button"
              tabIndex={-1}
              onClick={() => goTo(slide + step)}
              className="pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-2xl leading-none text-neutral-950 shadow-lg transition-transform hover:scale-110 hover:bg-amber-400"
            >
              {arrow}
            </button>
          ))}
        </div>
      )}

      <HeartButton
        productId={product.id}
        className="absolute top-2.5 right-2.5 z-10 h-9 w-9 sm:top-3.5 sm:right-3.5 sm:h-10 sm:w-10"
      />
      {!isOutOfStock && <QuickAdd product={product} />}
    </article>
  )
}

export default ProductCard
