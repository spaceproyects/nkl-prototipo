import { useState, useEffect, useMemo } from "react"
import { CartContext } from "./CartContext"
import { useProducts } from "./ProductsContext"
import { getAvailableStock } from "../data/inventory"

function normalizeCart(items, products) {
  return items.reduce((normalized, item) => {
    const productId = item.productId
    const product = products.find((entry) => entry.id === productId)
    if (!product || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
      return normalized
    }

    const available = getAvailableStock(product, normalized, null, item.size, item.color)
    const quantity = Math.min(item.quantity, available)
    if (quantity > 0) {
      normalized.push({
        ...item,
        key: `${productId}-${item.size}-${item.color}`,
        productId,
        quantity,
      })
    }
    return normalized
  }, [])
}

function readStoredItems() {
  try {
    const saved = localStorage.getItem("nkl-cart")
    const parsed = saved ? JSON.parse(saved) : []
    if (!Array.isArray(parsed)) {
      console.warn("[carrito] Los datos guardados no tienen el formato esperado.")
      return []
    }
    return parsed
  } catch (error) {
    console.warn("[carrito] No se pudo recuperar el carrito guardado:", error)
    return []
  }
}

function CartProvider({ children }) {
  const { products } = useProducts()
  const [lastViewedProductPath, setLastViewedProductPath] = useState(null)
  const [storedItems, setStoredItems] = useState(() => {
    return readStoredItems()
  })
  const items = useMemo(
    () => products.length > 0 ? normalizeCart(storedItems, products) : storedItems,
    [products, storedItems]
  )

  useEffect(() => {
    if (products.length === 0) return
    try {
      localStorage.setItem("nkl-cart", JSON.stringify(items))
    } catch (error) {
      console.error("[carrito] No se pudo guardar el carrito:", error)
    }
  }, [items, products.length])

  const addItem = (productId, size, color, quantity = 1) => {
    const product = products.find((entry) => entry.id === productId)
    if (!product || !Number.isSafeInteger(quantity) || quantity < 1) return

    const key = `${productId}-${size}-${color}`
    setStoredItems((prev) => {
      const current = normalizeCart(prev, products)
      const allowedQuantity = Math.min(quantity, getAvailableStock(product, current, null, size, color))
      if (allowedQuantity < 1) return prev

      const existing = current.find((i) => i.key === key)
      if (existing) {
        return current.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + allowedQuantity } : i
        )
      }
      return [...current, { key, productId, size, color, quantity: allowedQuantity }]
    })
  }

  const updateQuantity = (key, quantity) => {
    if (quantity < 1) {
      setStoredItems((prev) => normalizeCart(prev, products).filter((i) => i.key !== key))
      return
    }
    setStoredItems((prev) => {
      const current = normalizeCart(prev, products)
      return current.flatMap((item) => {
        if (item.key !== key) return [item]
        const product = products.find((entry) => entry.id === item.productId)
        if (!product) return []
        const allowedQuantity = Math.min(
          quantity,
          getAvailableStock(product, current, key, item.size, item.color)
        )
        return allowedQuantity > 0 ? [{ ...item, quantity: allowedQuantity }] : []
      })
    })
  }

  const removeItem = (key) =>
    setStoredItems((prev) => normalizeCart(prev, products).filter((i) => i.key !== key))

  const clearCart = () => setStoredItems([])

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalItems,
        lastViewedProductPath,
        setLastViewedProductPath,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider