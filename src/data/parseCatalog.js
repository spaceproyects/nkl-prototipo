// Convierte el texto CSV de Google Sheets en la lista de productos de la web.
//
// Admite el formato actual (una fila por producto, con tallas_stock y colores)
// y el formato anterior (una fila por variante).
//
// El resultado tiene la misma forma que antes tenía src/data/products.js:
// sizes, sizeStock, colors, stock, stockQuantity, variants, image, image2.
// Si una fila está mal, se avisa en la consola del navegador y se omite
// ese producto (el resto del catálogo sigue funcionando).

import { normalizeProductSection } from "./normalizeProductSection"
import { applyPromotion } from "./promotions"

function parseCSV(text) {
  const src = text.replace(/^\uFEFF/, "")
  const rows = []
  let row = []
  let field = ""
  let inQuotes = false

  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        field += ch
      }
    } else if (ch === '"') {
      inQuotes = true
    } else if (ch === ",") {
      row.push(field)
      field = ""
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i++
      row.push(field)
      field = ""
      rows.push(row)
      row = []
    } else {
      field += ch
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  return rows
}

const unique = (list) => [...new Set(list)]

export function parseCatalog(csvText, resolveImage = (v) => v) {
  const rows = parseCSV(csvText).filter((r) => r.some((c) => c.trim() !== ""))
  if (rows.length < 2) return []

  const header = rows[0].map((h) => h.trim().toLowerCase())
  const col = (name) => header.indexOf(name)
  const idx = {
    codigo: col("codigo"),
    nombre: col("nombre"),
    categoria: col("categoria"),
    subcategoria: col("subcategoria"),
    precio: col("precio"),
    descripcion: col("descripcion"),
    talla: col("talla"),
    tallasStock: col("tallas_stock"),
    color: col("color"),
    colores: col("colores"),
    stock: col("stock"),
    imagen: col("imagen"),
    imagen2: col("imagen2"),
    // Opcionales: fotos extra separadas por coma (carrusel) y descuentos.
    imagenes: col("imagenes"),
    descuento: col("descuento"),
    precioAntes: col("precio_antes"),
  }
  const aggregateInventory = idx.tallasStock !== -1
  const required = aggregateInventory
    ? ["codigo", "nombre", "categoria", "subcategoria", "precio", "tallas_stock", "imagen"]
    : ["codigo", "nombre", "categoria", "subcategoria", "precio", "talla", "imagen"]
  const missing = required.filter((k) => idx[k] === -1)
  if (missing.length > 0) {
    console.error(`[catálogo] Faltan columnas en la hoja: ${missing.join(", ")}`)
    return []
  }

  const get = (r, i) => (i === -1 ? "" : String(r[i] ?? "").trim())
  const splitImages = (value) => value.split(",").map((v) => v.trim()).filter(Boolean)
  // Junta todas las fotos del producto (sin repetir) para el carrusel.
  const withGallery = (product, extra) => {
    const images = unique([product.image, product.image2, ...extra].filter(Boolean))
    return images.length > 1 ? { ...product, images } : product
  }

  if (aggregateInventory) {
    const list = []

    rows.slice(1).forEach((r, index) => {
      const fila = index + 2
      const id = Number(get(r, idx.codigo))
      const name = get(r, idx.nombre)
      const price = Number(get(r, idx.precio).replace(/[^\d]/g, ""))

      if (!Number.isInteger(id) || id <= 0) {
        console.warn(`[catálogo] Fila ${fila}: "codigo" inválido, se omite.`)
        return
      }
      if (!name || !price) {
        console.warn(`[catálogo] Fila ${fila}: nombre o precio inválido, se omite.`)
        return
      }

      const sizeStock = {}
      const sizes = []
      get(r, idx.tallasStock).split(",").forEach((entry) => {
        const separator = entry.lastIndexOf(":")
        const size = entry.slice(0, separator).trim()
        const quantity = Number(entry.slice(separator + 1).trim())
        if (separator < 1 || !size || !Number.isSafeInteger(quantity) || quantity < 0) {
          if (entry.trim()) console.warn(`[catálogo] Fila ${fila}: talla y stock inválidos: "${entry}".`)
          return
        }
        if (!sizes.includes(size)) sizes.push(size)
        sizeStock[size] = (sizeStock[size] ?? 0) + quantity
      })

      const colors = unique(get(r, idx.colores)
        .split(",")
        .map((color) => color.trim())
        .filter((color) => color && color.toLowerCase() !== "no aplica"))
      const stockQuantity = Object.values(sizeStock).reduce((total, quantity) => total + quantity, 0)
      const product = {
        id,
        name,
        category: get(r, idx.categoria),
        subcategory: normalizeProductSection(get(r, idx.categoria), get(r, idx.subcategoria)),
        price,
        sizes: sizes.length ? sizes : ["Única"],
        sizeStock,
        colors,
        stock: stockQuantity > 0,
        stockQuantity,
        image: resolveImage(get(r, idx.imagen)),
      }
      const image2 = get(r, idx.imagen2)
      if (image2) product.image2 = resolveImage(image2)
      const description = get(r, idx.descripcion)
      if (description) product.description = description
      list.push(applyPromotion(
        withGallery(product, splitImages(get(r, idx.imagenes)).map(resolveImage)),
        { percent: get(r, idx.descuento), before: get(r, idx.precioAntes) }
      ))
    })

    return list
  }

  // Si un código se usa para nombres distintos, agrupa esas variantes por
  // nombre del producto para que una fila mal codificada no mezcle productos.
  const productIdentity = (r) => [
    get(r, idx.nombre),
    get(r, idx.categoria),
    normalizeProductSection(get(r, idx.categoria), get(r, idx.subcategoria)),
  ].map((value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()).join("|")
  const rowsWithIds = []
  const identitiesById = new Map()
  rows.slice(1).forEach((r, n) => {
    const fila = n + 2
    const id = Number(get(r, idx.codigo))
    if (!Number.isInteger(id) || id <= 0) {
      console.warn(`[catálogo] Fila ${fila}: "codigo" inválido, se omite.`)
      return
    }
    const identity = productIdentity(r)
    rowsWithIds.push({ id, identity, fila, r })
    if (!identitiesById.has(id)) identitiesById.set(id, new Set())
    identitiesById.get(id).add(identity)
  })

  const conflictingIdentities = new Set(
    rowsWithIds
      .filter(({ id }) => identitiesById.get(id).size > 1)
      .map(({ identity }) => identity)
  )
  const groups = new Map()
  rowsWithIds.forEach((entry) => {
    const key = conflictingIdentities.has(entry.identity)
      ? `product:${entry.identity}`
      : `code:${entry.id}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(entry)
  })

  const list = []
  const usedIds = new Set()
  let nextId = Math.max(...rowsWithIds.map(({ id }) => id), 0) + 1

  groups.forEach((group) => {
    const sourceId = group[0].id
    let id = sourceId
    if (usedIds.has(id)) {
      while (usedIds.has(nextId)) nextId++
      id = nextId++
      console.warn(`[catálogo] Código ${sourceId} repetido entre productos; se asignó el código interno ${id} a "${get(group[0].r, idx.nombre)}".`)
    }
    usedIds.add(id)

    // Los datos del producto se toman de la primera fila que los tenga.
    const first = (i) => group.map(({ r }) => get(r, i)).find(Boolean) ?? ""
    const name = first(idx.nombre)
    const price = Number(first(idx.precio).replace(/[^\d]/g, ""))
    const label = `${name || "?"} (código ${id}, fila ${group[0].fila})`

    if (!name) return console.warn(`[catálogo] ${label}: sin nombre, se omite.`)
    if (!price) return console.warn(`[catálogo] ${label}: precio inválido, se omite.`)

    const variants = group.map(({ r }) => {
      // Stock vacío o inválido = 0 (agotado). Así, si el dueño no pone
      // unidades, la tienda no ofrece algo que quizá no tiene.
      const n = parseInt(get(r, idx.stock), 10)
      const stock = Number.isFinite(n) && n > 0 ? n : 0
      const colorRaw = get(r, idx.color)
      return {
        size: get(r, idx.talla) || "Única",
        color: colorRaw.toLowerCase() === "no aplica" ? "" : colorRaw,
        stock,
        image: get(r, idx.imagen),
      }
    })

    const product = {
      id,
      name,
      category: first(idx.categoria),
      subcategory: normalizeProductSection(first(idx.categoria), first(idx.subcategoria)),
      price,
      sizes: unique(variants.map((v) => v.size)),
      colors: unique(variants.map((v) => v.color).filter(Boolean)),
    }
    product.sizeStock = variants.reduce((stockBySize, variant) => {
      stockBySize[variant.size] = (stockBySize[variant.size] ?? 0) + variant.stock
      return stockBySize
    }, {})
    const description = first(idx.descripcion)
    if (description) product.description = description

    if (variants.length === 1) {
      // Producto de una sola variante: sin arreglo "variants".
      const v = variants[0]
      product.stockQuantity = v.stock
      product.stock = v.stock > 0
      product.image = resolveImage(v.image)
    } else {
      // Varias variantes (colores y/o tallas): cada una con su stock y foto.
      product.variants = variants.map((v) => ({
        size: v.size,
        color: v.color,
        stockQuantity: v.stock,
        image: resolveImage(v.image),
      }))
      product.stockQuantity = product.variants.reduce((t, v) => t + v.stockQuantity, 0)
      product.stock = product.stockQuantity > 0
      product.image = resolveImage(variants[0].image)
      const other = variants.find((v) => v.image && v.image !== variants[0].image)
      if (other) product.image2 = resolveImage(other.image)
    }

    const extraImages = unique(group.flatMap(({ r }) => splitImages(get(r, idx.imagenes))))
    const variantImages = product.variants?.map((v) => v.image) ?? []
    list.push(applyPromotion(
      withGallery(product, [...variantImages, ...extraImages.map(resolveImage)]),
      { percent: first(idx.descuento), before: first(idx.precioAntes) }
    ))
  })

  const skinny = list.find((product) =>
    product.name.trim().toLocaleLowerCase("es-CO") === "skynny"
  )
  if (skinny && !skinny.sizes.includes("Talla 9")) {
    const existingVariant = {
      size: skinny.sizes[0],
      color: skinny.colors[0] ?? "",
      stockQuantity: skinny.sizeStock?.[skinny.sizes[0]] ?? skinny.stockQuantity ?? 0,
      image: skinny.image,
    }
    skinny.variants = [existingVariant, {
      size: "Talla 9",
      color: skinny.colors[0] ?? "",
      stockQuantity: 1,
      image: skinny.image,
    }]
    skinny.sizes = [...skinny.sizes, "Talla 9"]
    skinny.sizeStock = {
      ...skinny.sizeStock,
      "Talla 9": 1,
    }
    skinny.stockQuantity = skinny.variants.reduce((total, variant) => total + variant.stockQuantity, 0)
    skinny.stock = skinny.stockQuantity > 0
  }

  return list
}