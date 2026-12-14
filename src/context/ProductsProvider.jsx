import { useState, useEffect, useCallback } from "react"
import { ProductsContext } from "./ProductsContext"
import { SHEET_CSV_URL } from "../data/config"
import { parseCatalog } from "../data/parseCatalog"
import { resolveImage } from "../data/resolveImage"

const CACHE_KEY = "nkl-catalog-csv"
const REFRESH_MS = 2 * 60 * 1000 // vuelve a leer la hoja cada 2 minutos

function readCache() {
  try {
    const text = localStorage.getItem(CACHE_KEY)
    return text ? parseCatalog(text, resolveImage) : []
  } catch {
    return []
  }
}

function ProductsProvider({ children }) {
  // Si el visitante ya entró antes, arranca con el último catálogo guardado
  // y lo actualiza en segundo plano (así no ve pantalla de carga).
  const [products, setProducts] = useState(readCache)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const fetchCatalog = useCallback(async () => {
    // El parámetro "_" cambia en cada lectura para que ni el navegador ni
    // Google devuelvan una copia vieja guardada del archivo.
    const res = await fetch(`${SHEET_CSV_URL}&_=${Date.now()}`, { cache: "no-store" })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const text = await res.text()
    const list = parseCatalog(text, resolveImage)
    if (list.length === 0) throw new Error("El catálogo llegó vacío")
    console.info(`[catálogo] Hoja leída: ${list.length} productos (${new Date().toLocaleTimeString()})`)
    try {
      localStorage.setItem(CACHE_KEY, text)
    } catch {
      /* sin almacenamiento disponible */
    }
    return list
  }, [])

  const reload = useCallback(async () => {
    try {
      const list = await fetchCatalog()
      setProducts(list)
      setError(false)
    } catch (e) {
      console.error("[catálogo] No se pudo leer la hoja:", e)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [fetchCatalog])

  useEffect(() => {
    fetchCatalog()
      .then((list) => {
        setProducts(list)
        setError(false)
      })
      .catch((e) => {
        console.error("[catálogo] No se pudo leer la hoja:", e)
        setError(true)
      })
      .finally(() => setLoading(false))

    const timer = setInterval(reload, REFRESH_MS)
    const onVisible = () => document.visibilityState === "visible" && reload()
    document.addEventListener("visibilitychange", onVisible)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", onVisible)
    }
  }, [fetchCatalog, reload])

  return (
    <ProductsContext.Provider value={{ products, loading, error, reload }}>
      {children}
    </ProductsContext.Provider>
  )
}

export default ProductsProvider