import { useFavorites } from "../context/FavoritesContext"

function HeartButton({ productId, className = "" }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(productId)

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Quitar de favoritos" : "Agregar a favoritos"}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(productId)
      }}
      className={`flex items-center justify-center rounded-full bg-neutral-950/70 backdrop-blur transition-colors hover:scale-110 hover:bg-neutral-950 ${className}`}
    >
      <svg
        width="55%"
        height="55%"
        viewBox="0 0 24 24"
        strokeWidth="2"
        className={active ? "fill-amber-400 stroke-amber-400" : "fill-none stroke-white"}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </button>
  )
}

export default HeartButton