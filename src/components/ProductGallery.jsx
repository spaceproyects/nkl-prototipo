import { useRef, useState } from "react"

// Galería de la página de producto:
//  - Carrusel de fotos (deslizar con el dedo, flechas o teclas ← →).
//  - Miniaturas debajo para saltar a cualquier foto.
//  - Lupa en computador: al pasar el mouse la foto se agranda 2x y sigue
//    al cursor, como en las tiendas grandes.
function ProductGallery({ images, alt, imageFit = "object-cover", imagePosition = "center", badge, overlay }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(null) // { x, y } en % o null
  const [failed, setFailed] = useState({}) // fotos que no cargaron
  const total = images.length

  const goTo = (i) => {
    const track = trackRef.current
    if (!track) return
    const next = (i + total) % total
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" })
    setIndex(next)
  }

  const onScroll = () => {
    const track = trackRef.current
    if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  const onMove = (e) => {
    if (!window.matchMedia("(hover: hover)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    setZoom({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div>
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label={`Fotos de ${alt}`}
        tabIndex={total > 1 ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(index + 1)
          if (e.key === "ArrowLeft") goTo(index - 1)
        }}
        className="group relative aspect-[6/7] overflow-hidden bg-neutral-900 sm:aspect-[4/5] sm:rounded-2xl sm:ring-1 sm:ring-neutral-800"
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {images.map((src, i) => (
            <div
              key={src}
              role="group"
              aria-roledescription="foto"
              aria-label={`${i + 1} de ${total}`}
              className="relative h-full w-full shrink-0 snap-center overflow-hidden md:cursor-zoom-in"
              onMouseMove={onMove}
              onMouseLeave={() => setZoom(null)}
            >
              <span className="img-placeholder absolute inset-0 flex items-center justify-center text-sm font-semibold uppercase tracking-wide text-neutral-500">
                {failed[src] ? "Foto no disponible" : ""}
              </span>
              <img
                src={src}
                alt={total > 1 ? `${alt}, foto ${i + 1} de ${total}` : alt}
                draggable="false"
                // En la página del producto todas las fotos se descargan de
                // una vez, para que el carrusel nunca muestre un hueco.
                loading="eager"
                onError={() => setFailed((f) => ({ ...f, [src]: true }))}
                className={`relative h-full w-full ${failed[src] ? "invisible" : ""} ${imageFit} transition-transform duration-200 ease-out`}
                style={{
                  objectPosition: imagePosition,
                  transformOrigin: zoom && i === index ? `${zoom.x}% ${zoom.y}%` : "center",
                  transform: zoom && i === index ? "scale(2)" : "scale(1)",
                }}
              />
            </div>
          ))}
        </div>

        {badge && <div className="pointer-events-none absolute top-3 left-3 hidden sm:block">{badge}</div>}
        {overlay}

        {total > 1 && (
          <>
            {[["‹", -1, "Foto anterior", "left-3"], ["›", 1, "Foto siguiente", "right-3"]].map(([arrow, step, label, side]) => (
              <button
                key={arrow}
                type="button"
                onClick={() => goTo(index + step)}
                aria-label={label}
                className={`absolute ${side} top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-3xl leading-none text-neutral-950 shadow-lg transition-all hover:scale-110 hover:bg-amber-400 max-sm:hidden md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100`}
              >
                {arrow}
              </button>
            ))}
            <span aria-live="polite" className="absolute right-3 bottom-3 rounded-full bg-neutral-950/70 px-3 py-1 text-sm font-semibold tabular-nums text-white">
              {index + 1}/{total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <div className="no-scrollbar mt-3 hidden gap-2 sm:flex overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-24 sm:w-20 ${
                i === index ? "border-amber-400" : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
