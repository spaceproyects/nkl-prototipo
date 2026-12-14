import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import XLSX from 'xlsx'
import { normalizeProductSection } from '../src/data/normalizeProductSection.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const imagesDir = path.join(rootDir, 'src', 'assets', 'images')
const outputFile = path.join(rootDir, 'src', 'data', 'products.js')
const defaultInputFile = path.join(rootDir, 'plantilla-productos-nkl.xlsx')

const toNumber = (value) => {
  if (value === null || value === undefined || value === '') return 0
  const n = Number(String(value).replace(/[^0-9.-]/g, ''))
  return Number.isFinite(n) ? n : 0
}

const toArray = (value) => {
  if (Array.isArray(value)) return value.map(String)
  if (value === null || value === undefined || value === '') return []
  return String(value)
    .split(/[,;/]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

const toBoolean = (value) => {
  if (typeof value === 'boolean') return value
  if (value === null || value === undefined || value === '') return false
  const s = String(value).trim().toLowerCase()
  if (['true', '1', 'si', 'sí', 'yes', 'y'].includes(s)) return true
  return false
}

const toOptionalQuantity = (value) => {
  if (value === null || value === undefined || String(value).trim() === '') {
    return { quantity: null, invalid: false }
  }
  const normalized = String(value).trim().replace(/[^0-9.-]/g, '')
  if (!normalized) return { quantity: null, invalid: true }
  const quantity = Number(normalized)
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    return { quantity: null, invalid: true }
  }
  return { quantity, invalid: false }
}

const normalizeName = (value) => String(value ?? '').trim()

const loadImageMap = () => {
  const files = fs.existsSync(imagesDir) ? fs.readdirSync(imagesDir) : []
  return files.reduce((acc, file) => {
    const lower = file.toLowerCase()
    if (!lower.match(/\.(jpg|jpeg|png|webp|gif|avif|svg)$/i)) return acc
    acc[file] = file
    acc[file.toLowerCase()] = file
    return acc
  }, {})
}

const getCellValue = (row, keys) => {
  for (const key of keys) {
    if (row[key] !== undefined && row[key] !== null && row[key] !== '') return row[key]
    const lowerKey = key.toLowerCase()
    if (row[lowerKey] !== undefined && row[lowerKey] !== null && row[lowerKey] !== '') return row[lowerKey]
  }
  return ''
}

const parseRow = (row, index, imageMap) => {
  const name = normalizeName(getCellValue(row, ['name', 'nombre']))
  const category = normalizeName(getCellValue(row, ['category', 'categoria', 'categoría']))
  const subcategory = normalizeName(getCellValue(row, ['subcategory', 'subcategoria', 'subcategoría']))
  const price = toNumber(getCellValue(row, ['price', 'precio']))
  const sizes = toArray(getCellValue(row, ['sizes', 'tallas']))
  const colors = toArray(getCellValue(row, ['colors', 'colores']))
  const stock = toBoolean(getCellValue(row, ['stock', 'disponible', 'hay_stock']))
  const stockQuantityResult = toOptionalQuantity(
    getCellValue(row, ['stockquantity', 'stock_quantity', 'existencias', 'unidades_disponibles', 'cantidad_stock'])
  )
  const imageFile = normalizeName(getCellValue(row, ['image', 'imagen', 'foto', 'archivo_imagen']))

  const warnings = []

  if (!name) warnings.push(`Fila ${index + 2}: nombre vacío`)
  if (!category) warnings.push(`Fila ${index + 2}: categoría vacía`)
  if (!subcategory) warnings.push(`Fila ${index + 2}: subcategoría vacía`)
  if (!price || price <= 0) warnings.push(`Fila ${index + 2}: precio vacío o inválido`)
  if (stockQuantityResult.invalid) {
    warnings.push(`Fila ${index + 2}: existencias debe ser un entero igual o mayor que cero`)
  }

  const resolvedImage = imageFile || `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'producto'}.jpg`
  const exists = Boolean(resolvedImage && imageMap[resolvedImage]) || Boolean(resolvedImage && imageMap[resolvedImage.toLowerCase()])

  if (!exists) warnings.push(`Fila ${index + 2}: imagen no encontrada: ${resolvedImage}`)

  return {
    id: toNumber(getCellValue(row, ['id'])),
    name,
    category,
    subcategory: normalizeProductSection(category, subcategory),
    price,
    sizes,
    colors,
    stock,
    stockQuantity: stockQuantityResult.quantity,
    image: resolvedImage,
    warnings,
  }
}

const readWorkbook = (inputPath) => {
  const buffer = fs.readFileSync(inputPath)
  const workbook = XLSX.read(buffer, { type: 'buffer' })

  const sheet = workbook.SheetNames
    .map((name) => ({ name, sheet: workbook.Sheets[name] }))
    .find(({ sheet }) => {
      const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, blankrows: false, defval: '' })
      return rows.some((row) =>
        row.some((cell) => {
          const value = String(cell ?? '').trim().toLowerCase()
          return ['nombre', 'categoria', 'subcategoria', 'precio'].includes(value)
        })
      )
    })

  if (!sheet) {
    throw new Error('No encontré una hoja con columnas de producto en el Excel.')
  }

  const rows = XLSX.utils.sheet_to_json(sheet.sheet, { header: 1, blankrows: false, defval: '' })
  const headerIndex = rows.findIndex((row) =>
    row.some((cell) => String(cell ?? '').trim().toLowerCase() === 'nombre')
  )

  if (headerIndex === -1) {
    throw new Error('No encontré la fila de cabeceras en la hoja de productos.')
  }

  const realRows = rows.slice(headerIndex + 1)
    .filter((row) => row.some((cell) => String(cell ?? '').trim() !== ''))
    .map((row) => {
      const data = {}
      rows[headerIndex].forEach((header, index) => {
        data[String(header ?? '').trim().toLowerCase()] = row[index] ?? ''
      })
      return data
    })

  return realRows
}

const inputArgs = process.argv.slice(2)
const inputPath = inputArgs[0] || defaultInputFile
const absoluteInputPath = path.resolve(rootDir, inputPath)

if (!fs.existsSync(absoluteInputPath)) {
  console.error(`No se encontró el archivo: ${absoluteInputPath}`)
  console.error('Colócalo en la raíz del proyecto con el nombre plantilla-productos-nkl.xlsx o pasa la ruta como argumento.')
  process.exit(1)
}

const rows = absoluteInputPath.toLowerCase().endsWith('.json')
  ? JSON.parse(fs.readFileSync(absoluteInputPath, 'utf8'))
  : readWorkbook(absoluteInputPath)

const imageMap = loadImageMap()
const warnings = []

const products = rows
  .map((row, index) => {
    const item = parseRow(row, index, imageMap)
    warnings.push(...item.warnings)
    return item
  })
  .filter((item) => item.name && item.category && item.subcategory)
  .map((item) => {
    const imageName = item.image && imageMap[item.image]
      ? item.image
      : item.image && imageMap[item.image.toLowerCase()]
        ? item.image.toLowerCase()
        : item.image

    return {
      ...item,
      image: imageName || '',
      sizes: item.sizes.length ? item.sizes : ['Única'],
      colors: item.colors.length ? item.colors : ['Sin color'],
      stock: item.stockQuantity === null ? Boolean(item.stock) : item.stockQuantity > 0,
      stockQuantity: item.stockQuantity,
      warnings: undefined,
    }
  })

const output = `export const products = ${JSON.stringify(products, null, 2)}\n`
fs.writeFileSync(outputFile, output, 'utf8')

console.log(`Se generaron ${products.length} productos en ${outputFile}`)
console.log('Imágenes disponibles:', Object.keys(imageMap).length)

if (warnings.length > 0) {
  console.warn('\n⚠️  Advertencias detectadas (no bloquean la generación):')
  warnings.slice(0, 150).forEach((warning) => console.warn(`- ${warning}`))
  if (warnings.length > 150) console.warn(`... y ${warnings.length - 150} más.`)
} else {
  console.log('Sin advertencias.')
}
