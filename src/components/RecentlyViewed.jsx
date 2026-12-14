import { useMemo } from "react"
import { useProducts } from "../context/ProductsContext"
import { useRecentlyViewed } from "../context/RecentlyViewedContext"
import ProductCard from "./ProductCard"

function RecentlyViewed() {
  const { products } = useProducts()
  const { productIds } = useRecentlyViewed()
  const recentProducts = useMemo(
    () => productIds
      .map((id) => products.find((product) => product.id === id))
      .filter(Boolean)
      .slice(0, 4),
    [productIds, products]
  )

  if (recentProducts.length === 0) return null

  return (
    <section
      aria-labelledby="recently-viewed-title"
      className="px-4 py-8 sm:px-8 md:px-16"
    >
      <h2
        id="recently-viewed-title"
        className="mb-6 font-display text-2xl uppercase text-white sm:text-3xl"
      >
        Vistos recientemente
      </h2>
      <div className="product-grid grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
        {recentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed
