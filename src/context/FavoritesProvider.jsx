import { useState, useEffect } from "react"
import { FavoritesContext } from "./FavoritesContext"

function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(() => {
    try {
      const saved = localStorage.getItem("nkl-favorites")
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem("nkl-favorites", JSON.stringify(favoriteIds))
    } catch {
      /* sin almacenamiento disponible */
    }
  }, [favoriteIds])

  const isFavorite = (id) => favoriteIds.includes(id)

  const toggleFavorite = (id) =>
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, isFavorite, toggleFavorite, totalFavorites: favoriteIds.length }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoritesProvider