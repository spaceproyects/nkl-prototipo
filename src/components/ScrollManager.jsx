import { useEffect } from "react"
import { useLocation, useNavigationType } from "react-router-dom"

function ScrollManager() {
  const { pathname, hash, key, state } = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    // Al activar o quitar un filtro no se mueve la pantalla
    if (navType === "REPLACE") return

    if (Number.isFinite(state?.restoreScrollY)) {
      window.scrollTo(0, state.restoreScrollY)
      return
    }

    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" })
      }, 50)
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash, key, navType, state])

  return null
}

export default ScrollManager