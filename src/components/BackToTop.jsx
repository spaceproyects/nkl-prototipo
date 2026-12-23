import { useState, useEffect } from "react"

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Volver arriba"
      className="fixed bottom-[calc(7.5rem+var(--buybar,0px)+env(safe-area-inset-bottom))] right-3.5 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-xl text-neutral-950 shadow-lg transition-transform hover:scale-105 sm:bottom-[calc(9.5rem+var(--letrero,0px))] sm:right-7 sm:h-12 sm:w-12"
    >
      ↑
    </button>
  )
}

export default BackToTop