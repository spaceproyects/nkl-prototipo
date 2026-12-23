import { useState, useEffect, useCallback, useRef } from "react"
import { Link } from "react-router-dom"
import { slides } from "../data/heroSlides"

function Hero() {
  const [index, setIndex] = useState(0)
  const touchStart = useRef(null)
  const suppressSwipeClick = useRef(false)
  const total = slides.length

  // Mientras la persona toca el carrusel, no avanza solo.
  const [paused, setPaused] = useState(false)

  // Con "reducir movimiento" en el celular (muchos lo activan con el ahorro de
  // batería), la foto cambia sin desvanecerse, pero el carrusel sigue avanzando.
  const [reduceMotion] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )

  const goTo = useCallback((i) => setIndex((i + total) % total), [total])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  const handleTouchStart = (event) => {
    setPaused(true)
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event) => {
    setPaused(false)
    if (!touchStart.current) return

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStart.current.x
    const deltaY = touch.clientY - touchStart.current.y
    touchStart.current = null

    if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return

    if (deltaX < 0) next()
    else prev()

    suppressSwipeClick.current = true
    window.setTimeout(() => {
      suppressSwipeClick.current = false
    }, 400)
  }

  // Avanza sola cada 6 segundos, solo si hay más de una diapositiva.
  // El conteo vuelve a empezar cada vez que cambia la diapositiva (también al
  // deslizar con el dedo o tocar las flechas).
  useEffect(() => {
    if (total <= 1 || paused) return
    const id = setInterval(() => {
      // "Detener animaciones" del panel de accesibilidad lo deja quieto,
      // y no avanza mientras la página no está a la vista.
      if (document.documentElement.classList.contains("a11y-no-motion")) return
      if (document.visibilityState === "hidden") return
      next()
    }, 6000)
    return () => clearInterval(id)
  }, [next, total, paused])

  const slide = slides[index]

  return (
    <section
      className="relative flex h-[min(58svh,480px)] min-h-[360px] touch-pan-y items-end overflow-hidden bg-neutral-900 sm:h-[75vh] sm:min-h-[480px] sm:items-center"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => setPaused(false)}
      onClickCapture={(event) => {
        if (!suppressSwipeClick.current) return
        event.preventDefault()
        event.stopPropagation()
        suppressSwipeClick.current = false
      }}
    >
      {slides.map((s, i) => (
        <img
          key={s.image}
          src={s.image}
          alt=""
          className={`absolute inset-0 h-full w-full object-cover ${reduceMotion ? "" : "transition-opacity duration-700"} ${
            i === index ? "opacity-60" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

      <div className="relative z-10 max-w-3xl px-5 pb-16 sm:px-16 sm:pb-0">
        <span className="inline-block rounded-full bg-amber-400 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-neutral-950">
          {slide.badge}
        </span>
        <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] text-white sm:text-8xl">
          {slide.title}
          <br />
          <span className="text-amber-400">{slide.highlight}</span>
        </h1>
        <Link
          to={slide.href}
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-400 px-7 py-3 text-sm font-semibold uppercase tracking-wide text-neutral-950 transition-colors hover:bg-white sm:mt-8 sm:px-8 sm:py-4 sm:text-base"
        >
          {slide.cta}
        </Link>
      </div>

      {total > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Diapositiva anterior"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/60 text-2xl text-white transition-colors hover:bg-amber-400 hover:text-neutral-950 sm:left-6 sm:h-11 sm:w-11"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label="Siguiente diapositiva"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/60 text-2xl text-white transition-colors hover:bg-amber-400 hover:text-neutral-950 sm:right-6 sm:h-11 sm:w-11"
          >
            ›
          </button>

          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Ir a la diapositiva ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-amber-400" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default Hero