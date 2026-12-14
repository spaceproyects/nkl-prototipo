import { useCallback, useEffect, useState } from "react"
import { RecentlyViewedContext } from "./RecentlyViewedContext"

const STORAGE_KEY = "nkl-recently-viewed"
const MAX_RECENT_PRODUCTS = 8

function readRecentlyViewed() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []

    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed)) {
      console.warn("[productos vistos] El historial guardado no es válido.")
      return []
    }

    return parsed
      .filter(Number.isSafeInteger)
      .slice(0, MAX_RECENT_PRODUCTS)
  } catch (error) {
    console.warn("[productos vistos] No se pudo leer el historial:", error)
    return []
  }
}

function RecentlyViewedProvider({ children }) {
  const [productIds, setProductIds] = useState(readRecentlyViewed)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(productIds))
    } catch (error) {
      console.warn("[productos vistos] No se pudo guardar el historial:", error)
    }
  }, [productIds])

  const recordProduct = useCallback((productId) => {
    if (!Number.isSafeInteger(productId)) return
    setProductIds((current) => [
      productId,
      ...current.filter((id) => id !== productId),
    ].slice(0, MAX_RECENT_PRODUCTS))
  }, [])

  return (
    <RecentlyViewedContext.Provider value={{ productIds, recordProduct }}>
      {children}
    </RecentlyViewedContext.Provider>
  )
}

export default RecentlyViewedProvider
