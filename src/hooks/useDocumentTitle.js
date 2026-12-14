import { useEffect } from "react"

// Cambia el título de la pestaña del navegador mientras se ve esta página.
// Ejemplo: useDocumentTitle("Mujer") deja la pestaña como "Mujer · NKL".
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · NKL` : "NKL — Tu regla, tu estilo"
  }, [title])
}