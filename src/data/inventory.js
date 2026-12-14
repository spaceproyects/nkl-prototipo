export function getStockLimit(product, size = null, color = null) {
  const isCap = product?.subcategory?.startsWith("Gorras ")
  if (Array.isArray(product?.variants)) {
    const stockLimit = product.variants
      .filter((variant) =>
        (!size || variant.size === size) && (!color || variant.color === color)
      )
      .reduce((total, variant) => total + variant.stockQuantity, 0)
    return isCap ? Math.min(stockLimit, 1) : stockLimit
  }
  if (product?.sizeStock && size) {
    const stockLimit = product.sizeStock[size] ?? 0
    return isCap ? Math.min(stockLimit, 1) : stockLimit
  }
  if (Number.isSafeInteger(product?.stockQuantity) && product.stockQuantity >= 0) {
    return isCap ? Math.min(product.stockQuantity, 1) : product.stockQuantity
  }
  return product?.stock ? (isCap ? 1 : Infinity) : 0
}

export function getAvailableStock(product, items, exceptKey = null, size = null, color = null) {
  const stockLimit = getStockLimit(product, size, color)
  if (!Number.isFinite(stockLimit)) return Infinity

  const reserved = items
    .filter((item) =>
      item.productId === product.id &&
      item.key !== exceptKey &&
      (Array.isArray(product?.variants)
        ? (!size || item.size === size) && (!color || item.color === color)
        : product?.sizeStock && size
        ? item.size === size
        : (!size || item.size === size) && (!color || item.color === color))
    )
    .reduce((total, item) => total + item.quantity, 0)

  return Math.max(0, stockLimit - reserved)
}