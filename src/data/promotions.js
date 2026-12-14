// DESCUENTOS
// ---------------------------------------------------------------------------
// Hay dos formas de poner un producto en oferta:
//
// 1) En la hoja de Google Sheets (recomendado), con columnas opcionales:
//      descuento    -> porcentaje, por ejemplo 20  (=20 % menos)
//      precio_antes -> precio anterior, por ejemplo 150000
//    En "precio" siempre va el precio que paga el cliente SIN descuento
//    si usas "descuento", o el precio final si usas "precio_antes".
//
// 2) Aquí abajo, por código de producto: { código: porcentaje }.
//    Lo que diga la hoja tiene prioridad sobre esta lista.
//
// OJO: los de abajo son DESCUENTOS DE PRUEBA para ver cómo se ve la página.
// Confírmalos con Nicolás o bórralos antes de publicar.
export const PROMOTIONS = {
  9: 20, // Leggins Control
  42: 15, // Perfume Explosión X
  51: 10, // Pantaloneta Track
  55: 15, // Jean Hugo Boss
  21: 10, // Gorra Curva
}

const toNumber = (value) => {
  const n = Number(String(value ?? "").replace(/[^\d.]/g, ""))
  return Number.isFinite(n) && n > 0 ? n : 0
}

// Redondea a los 100 pesos más cercanos para que el precio se vea limpio.
const roundCOP = (n) => Math.round(n / 100) * 100

// Deja en cada producto:
//   price          -> lo que se cobra (ya con descuento)
//   compareAtPrice -> precio anterior tachado (solo si hay descuento)
//   discountPercent-> porcentaje para la etiqueta "-20 %"
export function applyPromotion(product, { percent, before } = {}) {
  const sheetPercent = toNumber(percent)
  const sheetBefore = toNumber(before)
  const localPercent = toNumber(PROMOTIONS[product.id])

  if (sheetBefore && sheetBefore > product.price) {
    return {
      ...product,
      compareAtPrice: sheetBefore,
      discountPercent: Math.round((1 - product.price / sheetBefore) * 100),
    }
  }

  const pct = sheetPercent || localPercent
  if (pct > 0 && pct < 100) {
    return {
      ...product,
      price: roundCOP(product.price * (1 - pct / 100)),
      compareAtPrice: product.price,
      discountPercent: Math.round(pct),
    }
  }
  return product
}

export const isOnSale = (product) => Boolean(product.compareAtPrice > product.price)
