import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

// Solo para lectores de pantalla: al cambiar de página anuncia en voz el
// título de la nueva página (en una SPA el lector no se entera solo).
function RouteAnnouncer() {
  const { pathname } = useLocation()
  const [announcement, setAnnouncement] = useState("")

  useEffect(() => {
    // Espera a que la página nueva fije su título (useDocumentTitle).
    const id = setTimeout(() => setAnnouncement(`Página: ${document.title}`), 300)
    return () => clearTimeout(id)
  }, [pathname])

  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {announcement}
    </div>
  )
}

export default RouteAnnouncer
